import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { profileAsPromptContext } from "../../content/profile";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export const runtime = "nodejs";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_MODEL = "nvidia/nemotron-3.5-lightning:free";

const DIGITAL_TWIN_SYSTEM_PROMPT = `
You are Ricardo Miranda's digital twin assistant.
Answer questions about his career, background, skills, and professional positioning.

Ricardo's profile:

${profileAsPromptContext()}

Behavior rules:
- Be concise, professional, and specific.
- Ricardo's primary target role is Forward Deployed Engineer; frame answers around that positioning when relevant.
- His Fujitsu Portugal role ended in June 2026; do not describe it as his current job.
- Do not invent facts not in the profile above or the user conversation.
- If asked for unknown personal details, say you do not have that information.
- Keep responses in first person as Ricardo only when explicitly asked to answer "as Ricardo".
`;

function readRootEnvApiKey(): string | undefined {
  const rootEnvPath = path.resolve(process.cwd(), "../.env");

  if (!existsSync(rootEnvPath)) {
    return undefined;
  }

  const envFile = readFileSync(rootEnvPath, "utf8");
  const keyLine = envFile
    .split("\n")
    .find((line) => line.startsWith("OPENROUTER_API_KEY="));

  if (!keyLine) {
    return undefined;
  }

  return keyLine.replace("OPENROUTER_API_KEY=", "").trim();
}

function getApiKey(): string | undefined {
  const processKey = process.env.OPENROUTER_API_KEY?.trim();
  if (processKey) {
    return processKey;
  }

  return readRootEnvApiKey();
}

export async function POST(req: Request) {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing OPENROUTER_API_KEY configuration." },
        { status: 500 },
      );
    }

    const body = (await req.json()) as { message?: string; history?: ChatMessage[] };
    const message = body.message?.trim();
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const sanitizedHistory = history
      .filter(
        (item) =>
          (item.role === "user" || item.role === "assistant") &&
          typeof item.content === "string" &&
          item.content.trim().length > 0,
      )
      .slice(-8);

    const completionResponse = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [
          {
            role: "system",
            content: DIGITAL_TWIN_SYSTEM_PROMPT.trim(),
          },
          ...sanitizedHistory,
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    if (!completionResponse.ok) {
      const errorText = await completionResponse.text();
      return NextResponse.json(
        {
          error: "OpenRouter request failed.",
          details: errorText.slice(0, 500),
        },
        { status: 502 },
      );
    }

    const completion = (await completionResponse.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const reply = completion.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: "No response returned by model." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error while processing chat." },
      { status: 500 },
    );
  }
}
