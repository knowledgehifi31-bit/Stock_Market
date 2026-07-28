import { useState } from "react";
import { askAI } from "../services/api";

const AI = () => {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const data = await askAI(prompt);

      console.log("AI Response:", data);

      if (data.success) {
        setAnswer(data.content);
      } else {
        setAnswer(data.error || "No response from AI.");
      }
    } catch (error: any) {
      console.error(error);

      setAnswer(
        error.response?.data?.error ||
          "Something went wrong while contacting AI."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold mb-6">
        🤖 Pulse Market AI Assistant
      </h1>

      <p className="text-gray-600 mb-6">
        Ask questions about stocks, investing, market concepts,
        technical indicators, or financial terms.
      </p>

      <textarea
        rows={6}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={`Example:
Should I invest in Apple?
Explain PE Ratio.
What is RSI?
What is Market Capitalization?`}
        className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="mt-4 bg-gray-100 rounded-lg p-4">

        <h3 className="font-semibold text-lg mb-2">
          💡 Try asking:
        </h3>

        <ul className="list-disc ml-6 text-gray-700 space-y-1">
          <li>What is PE Ratio?</li>
          <li>Explain RSI.</li>
          <li>Should I invest in Apple?</li>
          <li>What is Market Cap?</li>
          <li>Difference between Stocks and ETFs.</li>
          <li>What is Dividend Yield?</li>
        </ul>

      </div>

      <button
        onClick={handleAsk}
        disabled={loading}
        className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg transition"
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {answer && (
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border">

          <h2 className="text-2xl font-bold mb-4">
            🤖 AI Response
          </h2>

          <div className="whitespace-pre-wrap leading-8 text-gray-700">
            {answer}
          </div>

        </div>
      )}

    </div>
  );
};

export default AI;