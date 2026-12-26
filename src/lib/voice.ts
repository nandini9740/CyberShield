
let worker: Worker | null = null;
let initialization: Promise<void> | null = null;
let audioContext: AudioContext | null = null;
let currentSource: AudioBufferSourceNode | null = null;

let requestId = 0;
let speechSession = 0;

type ActiveRequest = {
  id: number;
  chunks: Float32Array[];
  resolve: (samples: Float32Array) => void;
  reject: (error: Error) => void;
  timeout: number;
};

let activeRequest: ActiveRequest | null = null;

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/```[a-z]*\n?/gi, "")
    .replace(/```/g, "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*#{1,6}\s*/gm, "")
    .replace(/^\s*[-+*]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_~`]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getAudioContext(): AudioContext {
  if (!audioContext || audioContext.state === "closed") {
    audioContext = new AudioContext({ sampleRate: 24000 });
  }

  return audioContext;
}

function initializeMithi(): Promise<void> {
  if (initialization) return initialization;

  initialization = new Promise<void>((resolve, reject) => {
    try {
      worker = new Worker("/mithi/worker.mjs", {
        type: "module",
      });

      const currentWorker = worker;

      const timeout = window.setTimeout(() => {
        if (worker === currentWorker) {
          initialization = null;
          currentWorker.terminate();
          worker = null;
        }

        reject(new Error("Mithi initialization timed out."));
      }, 180000);

      currentWorker.onmessage = (event: MessageEvent) => {
        const message = event.data;

        if (message.type === "ready") {
          window.clearTimeout(timeout);
          console.log("Mithi is ready.");
          resolve();
          return;
        }

        if (message.type === "error" && !message.id) {
          window.clearTimeout(timeout);

          if (worker === currentWorker) {
            initialization = null;
            worker = null;
          }

          reject(new Error(message.message || "Mithi initialization failed."));
        }
      };

      currentWorker.onerror = (event) => {
        window.clearTimeout(timeout);
        console.error("Mithi worker error:", event);

        if (worker === currentWorker) {
          initialization = null;
          worker = null;
        }

        reject(new Error("Unable to load the Mithi speech engine."));
      };

      currentWorker.postMessage({
        type: "init",
        base: `${window.location.origin}/mithi/models/`,
        threads: 1,
        frontend: true,
      });
    } catch (error) {
      initialization = null;
      reject(error instanceof Error ? error : new Error(String(error)));
    }
  });

  return initialization;
}

function setupWorkerMessages(): void {
  if (!worker) return;

  worker.onmessage = (event: MessageEvent) => {
    const message = event.data;
    const request = activeRequest;

    if (!request || message.id !== request.id) return;

    if (message.type === "plan") {
      console.log(
        "Mithi speech plan:",
        message.pieces,
        "pieces",
        "| estimated seconds:",
        message.seconds
      );
    }

    if (message.type === "chunk") {
      const chunk = new Float32Array(message.audio);
      request.chunks.push(chunk);

      console.log(
        `Mithi audio progress: piece ${message.piece + 1}, ` +
        `${chunk.length} samples, final: ${message.final}`
      );
    }

    if (message.type === "done") {
      console.log("Mithi speech generation completed.", message.stats);

      window.clearTimeout(request.timeout);
      activeRequest = null;

      const totalLength = request.chunks.reduce(
        (total, chunk) => total + chunk.length,
        0
      );

      const combined = new Float32Array(totalLength);
      let offset = 0;

      for (const chunk of request.chunks) {
        combined.set(chunk, offset);
        offset += chunk.length;
      }

      request.resolve(combined);
    }

    if (message.type === "error") {
      console.error("Mithi worker reported an error:", message.message);

      window.clearTimeout(request.timeout);
      activeRequest = null;

      request.reject(
        new Error(message.message || "Speech generation failed.")
      );
    }
  };
}

async function speakWithMithi(
  text: string,
  language: string,
  session: number,
  context: AudioContext,
  playbackReady: Promise<void>
): Promise<void> {
  await initializeMithi();

  if (session !== speechSession) return;

  if (!worker) {
    throw new Error("Mithi speech engine is unavailable.");
  }

  setupWorkerMessages();

  const id = ++requestId;

  console.log("Starting Mithi speech generation:", language);
  console.log("Speech text length:", text.length, "characters");

  const samplesPromise = new Promise<Float32Array>((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      if (activeRequest?.id !== id) return;

      console.error("Mithi speech generation timed out.");

      activeRequest = null;
      reject(new Error("Speech generation took too long."));
    }, 300000);

    activeRequest = {
      id,
      chunks: [],
      resolve,
      reject,
      timeout,
    };

    worker!.postMessage({
      type: "synth",
      id,
      text,
      lang: language,
      voice: "charvi",
      opts: {
        speed: 1,
        writer_temp: 0.7,
        pitch_shift: 0.6,
        seed: 0,
      },
    });
  });

  const samples = await samplesPromise;

  if (session !== speechSession) return;

  if (samples.length === 0) {
    throw new Error("Mithi generated empty audio.");
  }

  await playbackReady;

  if (session !== speechSession) return;

  if (context.state !== "running") {
    await context.resume();
  }

  if (context.state !== "running") {
    throw new Error("Browser audio playback is not running.");
  }

  const audioBuffer = context.createBuffer(1, samples.length, 24000);
  audioBuffer.getChannelData(0).set(samples);

  const source = context.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(context.destination);

  currentSource = source;

  source.onended = () => {
    if (currentSource === source) {
      currentSource = null;
    }
  };

  source.start();

  console.log("Mithi audio playback started.");
}

export async function speakText(
  text: string,
  language: string = "English"
): Promise<void> {
  if (typeof window === "undefined") return;

  if (!text || !text.trim()) {
    alert("There is no answer available to read.");
    return;
  }

  stopSpeaking();

  const session = speechSession;
  const cleanText = cleanTextForSpeech(text);

  const selectedLanguage = language.toLowerCase().includes("kannada")
    ? "kn"
    : "en";

  try {
    const context = getAudioContext();

    const playbackReady =
      context.state === "suspended"
        ? context.resume()
        : Promise.resolve();

    await speakWithMithi(
      cleanText,
      selectedLanguage,
      session,
      context,
      playbackReady
    );
  } catch (error) {
    if (session !== speechSession) return;

    console.error("Mithi speech error:", error);

    alert("Unable to play the voice right now. Please try again.");
  }
}

export function stopSpeaking(): void {
  if (typeof window === "undefined") return;

  speechSession++;

  if (worker) {
    worker.postMessage({ type: "stop" });
  }

  if (currentSource) {
    try {
      currentSource.stop();
    } catch {
      // Audio may already have stopped.
    }

    currentSource.disconnect();
    currentSource = null;
  }

  if (activeRequest) {
    const request = activeRequest;
    activeRequest = null;

    window.clearTimeout(request.timeout);
    request.resolve(new Float32Array(0));
  }

  if (audioContext && audioContext.state === "running") {
    audioContext.suspend().catch(() => {});
  }
}
