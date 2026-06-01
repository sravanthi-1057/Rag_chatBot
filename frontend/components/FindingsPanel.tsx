"use client";

import { useChatStore } from "@/store/chatStore";

export default function FindingsPanel() {

  const { answer } =
    useChatStore();

  return (

    <section
      className="
      bg-white
      rounded-3xl
      p-6
      border
      border-gray-200
      shadow-sm
      "
    >

      <h2
        className="
        text-2xl
        font-bold
        mb-4
        text-black
        "
      >
        🧠 AI Findings
      </h2>

      <div className="whitespace-pre-wrap">

        {answer ? (

          <div
            className="
            text-black
            leading-8
            "
          >
            {answer}
          </div>

        ) : (

          <div
            className="
            text-gray-500
            "
          >
            Ask a question to see findings.
          </div>

        )}

      </div>

    </section>

  );
}