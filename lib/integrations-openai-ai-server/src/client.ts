import OpenAI from "openai";

const directKey = process.env.OPENAI_API_KEY;
const proxyKey = process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
const proxyBase = process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;

if (!directKey && (!proxyKey || !proxyBase)) {
  throw new Error(
    "OPENAI_API_KEY (or AI_INTEGRATIONS_OPENAI_API_KEY + AI_INTEGRATIONS_OPENAI_BASE_URL) must be set.",
  );
}

export const openai = directKey
  ? new OpenAI({ apiKey: directKey })
  : new OpenAI({ apiKey: proxyKey!, baseURL: proxyBase! });
