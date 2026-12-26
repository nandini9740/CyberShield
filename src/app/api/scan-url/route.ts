
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.VIRUSTOTAL_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "VirusTotal API key is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const url = body.url;

    if (typeof url !== "string" || !url.trim()) {
      return NextResponse.json(
        { error: "Please provide a website URL." },
        { status: 400 }
      );
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(url.trim());
    } catch {
      return NextResponse.json(
        { error: "Please enter a valid URL." },
        { status: 400 }
      );
    }

    if (
      !["http:", "https:"].includes(parsedUrl.protocol) ||
      !parsedUrl.hostname.includes(".")
    ) {
      return NextResponse.json(
        { error: "Only valid HTTP or HTTPS website URLs are accepted." },
        { status: 400 }
      );
    }

    const formData = new URLSearchParams();
    formData.append("url", parsedUrl.toString());

    const response = await fetch(
      "https://www.virustotal.com/api/v3/urls",
      {
        method: "POST",
        headers: {
          "x-apikey": apiKey,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: result.error?.message || "VirusTotal scan request failed.",
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: "URL submitted successfully for security analysis.",
      analysisId: result.data.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process the URL scan request." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.VIRUSTOTAL_API_KEY;
    const analysisId = request.nextUrl.searchParams.get("id");

    if (!apiKey) {
      return NextResponse.json(
        { error: "VirusTotal API key is not configured." },
        { status: 500 }
      );
    }

    if (!analysisId) {
      return NextResponse.json(
        { error: "Analysis ID is required." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://www.virustotal.com/api/v3/analyses/${encodeURIComponent(analysisId)}`,
      {
        method: "GET",
        headers: {
          "x-apikey": apiKey,
        },
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: result.error?.message || "Unable to retrieve scan results.",
        },
        { status: response.status }
      );
    }

    const attributes = result.data?.attributes;
    const stats = attributes?.stats;

    return NextResponse.json({
      success: true,
      status: attributes?.status || "queued",
      stats: stats || null,
      results: attributes?.results || null,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to retrieve VirusTotal results." },
      { status: 500 }
    );
  }
}
