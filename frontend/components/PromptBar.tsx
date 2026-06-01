"use client";

import { useState } from "react";

import { askQuestion } from "@/lib/api";

import { useChatStore } from "@/store/chatStore";

import LoadingDots from "./LoadingDots";

export default function PromptBar() {

  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const {
    addMessage,
    addHistory,
    setAnswer,
    setSources
  } = useChatStore();

  const handleAsk = async () => {

    if (!question.trim()) return;

    setLoading(true);

    try {

      const response =
        await askQuestion(question);

      addHistory(
        question,
        response.data.answer
      );

      addMessage({
        role: "user",
        content: question
      });

      addMessage({
        role: "assistant",
        content: response.data.answer
      });

      setAnswer(
        response.data.answer
      );

      setSources(
        response.data.sources
      );

      setQuestion("");

    } catch (error) {

      console.error(
        "Error asking question:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div
      className="
      sticky
      bottom-0
      bg-white
      border-t
      border-gray-200
      "
    >

      <div
        className="
        max-w-7xl
        mx-auto
        p-6
        flex
        gap-3
        "
      >

        <input
          value={question}
          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }
          placeholder="Ask anything about your documents..."
          className="
          flex-1
          p-4
          rounded-2xl
          border
          border-gray-300
          bg-white
          text-black
          outline-none
          focus:border-gray-500
          "
          onKeyDown={(e) => {

            if (e.key === "Enter") {

              handleAsk();

            }

          }}
        />

        <button
          onClick={handleAsk}
          disabled={loading}
          className="
          px-6
          rounded-2xl
          bg-white
          text-black
          border
          border-gray-300
          min-w-[120px]
          flex
          items-center
          justify-center
          hover:bg-gray-100
          transition-all
          duration-200
          disabled:opacity-60
          "
        >

          {loading
            ? <LoadingDots />
            : "Ask"}

        </button>

      </div>

    </div>

  );
}