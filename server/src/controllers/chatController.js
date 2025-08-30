import { createChatCompletion } from "../services/openaiService.js";

export const sendMessage = async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Message is required and must be a non-empty string.",
      });
    }

    const messages = [
      {
        role: "system",
        content:
          "you are a helpful AI assistant, please answer the user's question as accurately as possible.",
      },
      ...conversationHistory,
      {
        role: "user",
        content: message,
      },
    ];

    const result = await createChatCompletion(messages, {
      model: process.env.OPENAI_MODEL || "gpt-4.1-nano",
      //   maxTokens: 1000,
      //   temperature: 0.7,
    });

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: "AI assistant is currently unavailable. Please try again later.",
      });
    }

    res.json({
      success: true,
      data: {
        messgage: result.data,
        usage: result.usage,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error in sendMessage:", error);
    res.status(500).json({
      success: false,
      error: "An unexpected error occurred while processing your request.",
    });
  }
};

export const getConversationHistory = async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        conversations: [],
        total: 0,
      },
    });
  } catch (error) {
    console.error("Error in getConversationHistory:", error);
    res.status(500).json({
      success: false,
      error:
        "An unexpected error occurred while fetching conversation history.",
    });
  }
};
