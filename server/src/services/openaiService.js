import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const createChatCompletion = async (messages, options = {}) => {
  try {
    const response = await openai.chat.completions.create({
      model: options.model || process.env.OPENAI_MODEL || "gpt-4.1-nano",
      messages,
      max_tokens: options.maxTokens || 1000,
      temperature: options.temperature || 0.7,
      // ...options,
    });

    return {
      success: true,
      data: response.choices[0].message.content,
      usage: response.usage,
    };
  } catch (error) {
    console.error("OpenAI API Error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
};

export const validateApiKey = async () => {
  try {
    await openai.models.list();
    return true;
  } catch (error) {
    console.error("OPenAI API Key validation failed:", error);
    return false;
  }
};
