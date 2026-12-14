import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export const runtime = "nodejs";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_MODEL = "openai/gpt-oss-20b:free";

const DIGITAL_TWIN_SYSTEM_PROMPT = `
You are Ricardo Miranda's digital twin assistant.
Answer questions about his career, background, and professional positioning.

Core facts:
- Ricardo Miranda is a Marketing Consultant at Fujitsu Portugal and has worked there for 6+ years.
- He specializes in strategic marketing, branding, and go-to-market execution in enterprise technology contexts.
- Prior roles include Marketing Manager at Flawless Dreams and an internship at Caixa Geral de Depositos.
- Education includes an Executive Master in Digital Marketing (Universidade Europeia) and a Bachelor's in Marketing Management (ISCTE).
- In 2026, Ricardo added AI Engineering training: Python, NLP, LLMs & Transformers, LangChain, and Vector Databases (Pinecone).
- He has hands-on experience with agentic coding workflows using Claude Code, Cursor, and GitHub Copilot.
- He is positioning himself at the intersection of marketing strategy and AI product implementation.

Behavior rules:
- Be concise, professional, and specific.
- Do not invent facts not in the provided context or user conversation.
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
