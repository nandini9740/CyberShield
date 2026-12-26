
export function speakText(text: string, language: string = "English") {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window)
  ) {
    alert("Voice assistance is not supported in this browser.");
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  if (language === "Kannada") {
    speech.lang = "kn-IN";

    const voices = synth.getVoices();

    const kannadaVoice = voices.find(
      (voice) => voice.lang.toLowerCase() === "kn-in"
    ) || voices.find(
      (voice) => voice.lang.toLowerCase().startsWith("kn")
    );

    if (!kannadaVoice) {
      alert(
        "Kannada voice is not available in your browser. Please install or enable a Kannada text-to-speech voice in your device settings."
      );
      return;
    }

    speech.voice = kannadaVoice;
  } else {
    speech.lang = "en-IN";

    const voices = synth.getVoices();

    const englishVoice = voices.find(
      (voice) => voice.lang.toLowerCase() === "en-in"
    ) || voices.find(
      (voice) => voice.lang.toLowerCase().startsWith("en")
    );

    if (englishVoice) {
      speech.voice = englishVoice;
    }
  }

  speech.rate = 0.85;
  speech.pitch = 1;
  speech.volume = 1;

  synth.speak(speech);
}

export function stopSpeaking() {
  if (
    typeof window !== "undefined" &&
    "speechSynthesis" in window
  ) {
    window.speechSynthesis.cancel();
  }
}
