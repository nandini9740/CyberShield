
import { NextRequest, NextResponse } from "next/server";

const VIRUSTOTAL_URL = "https://www.virustotal.com/api/v3";
const REQUEST_TIMEOUT = 30000;

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.VIRUSTOTAL_API_KEY;

    if (!apiKey) {
      return errorResponse(
        "URL scanning service is not configured.",
        500
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid request format.", 400);
    }

    if (
      typeof body !== "object" ||
      body === null ||
      !("url" in body) ||
      typeof body.url !== "string"
    ) {
      return errorResponse("Please provide a valid website URL.", 400);
    }

    const submittedUrl = body.url.trim();

    if (!submittedUrl) {
      return errorResponse("Please enter a website URL.", 400);
    }

    if (submittedUrl.length > 2048) {
      return errorResponse("The URL is too long.", 400);
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(submittedUrl);
    } catch {
      return errorResponse("Please enter a valid URL.", 400);
    }

    if (
      !["http:", "https:"].includes(parsedUrl.protocol) ||
      !parsedUrl.hostname.includes(".") ||
      parsedUrl.username !== "" ||
      parsedUrl.password !== ""
    ) {
      return errorResponse(
        "Only valid HTTP or HTTPS website URLs are accepted.",
        400
      );
    }

    const formData = new URLSearchParams();
    formData.append("url", parsedUrl.toString());

    const response = await fetch(`${VIRUSTOTAL_URL}/urls`, {
      method: "POST",
      headers: {
        "x-apikey": apiKey,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("VirusTotal submission error:", response.status);

      return errorResponse(
        response.status === 429
          ? "VirusTotal rate limit reached. Please wait and try again."
          : "VirusTotal could not process this URL. Please try again.",
        response.status === 429 ? 429 : 502
      );
    }

    const analysisId = result.data?.id;

    if (typeof analysisId !== "string" || !analysisId) {
      return errorResponse(
        "VirusTotal did not return a valid analysis ID.",
        502
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "URL submitted successfully for security analysis.",
        analysisId,
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("URL scan submission error:", error);

    return errorResponse(
      error instanceof Error && error.name === "TimeoutError"
        ? "The URL scan request timed out. Please try again."
        : "Unable to process the URL scan request. Please try again.",
      500
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.VIRUSTOTAL_API_KEY;

    if (!apiKey) {
      return errorResponse(
        "URL scanning service is not configured.",
        500
      );
    }

    const analysisId = request.nextUrl.searchParams.get("id")?.trim();

    if (!analysisId) {
      return errorResponse("Analysis ID is required.", 400);
    }

    if (
      analysisId.length > 512 ||
      !/^[a-zA-Z0-9_-]+$/.test(analysisId)
    ) {
      return errorResponse("Invalid analysis ID.", 400);
    }

    const response = await fetch(
      `${VIRUSTOTAL_URL}/analyses/${encodeURIComponent(analysisId)}`,
      {
        method: "GET",
        headers: {
          "x-apikey": apiKey,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("VirusTotal results error:", response.status);

      return errorResponse(
        response.status === 429
          ? "VirusTotal rate limit reached. Please wait and try again."
          : "Unable to retrieve scan results. Please try again.",
        response.status === 429 ? 429 : 502
      );
    }

    const attributes = result.data?.attributes;

    if (!attributes) {
      return errorResponse(
        "VirusTotal returned an invalid scan result.",
        502
      );
    }

    return NextResponse.json(
      {
        success: true,
        status: attributes.status || "queued",
        stats: attributes.stats || null,
        results: attributes.results || null,
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("URL scan results error:", error);

    return errorResponse(
      error instanceof Error && error.name === "TimeoutError"
        ? "Retrieving scan results timed out. Please try again."
        : "Unable to retrieve VirusTotal results. Please try again.",
      500
    );
  }
}
