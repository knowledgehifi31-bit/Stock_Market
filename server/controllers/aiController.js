import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export const askAI = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: "Prompt is required",
      });
    }

    console.log("Prompt:", prompt);

    const completion = await client.chat.completions.create({
      model: "inclusionai/ling-3.0-flash:free",

      messages: [
        {
          role: "system",
          content:
            "You are Pulse Market AI. Explain stock market concepts clearly. Never give guaranteed financial advice.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return res.status(200).json({
      success: true,
      content: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("OpenRouter Error:");

    console.error(error);

    return res.status(500).json({
      success: false,
      error:
        error?.response?.data?.error?.message ||
        error.message ||
        "AI Request Failed",
    });
  }
};