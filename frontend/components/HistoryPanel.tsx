"use client";

import { useState } from "react";

import { useChatStore }
from "@/store/chatStore";

export default function HistoryPanel() {

  const { history } =
    useChatStore();

  const [selectedIndex,
  setSelectedIndex] =
    useState<number | null>(
      null
    );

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
        🕘 History
      </h2>

      {history.length === 0 ? (

        <div className="text-gray-500">
          No chats yet.
        </div>

      ) : (

        <div className="space-y-3">

          {history.map(
            (item, index) => (

              <button
                key={index}
                onClick={() =>
                  setSelectedIndex(
                    index
                  )
                }
                className="
                w-full
                text-left
                p-3
                rounded-xl
                border
                border-gray-200
                hover:bg-gray-50
                "
              >
                {item.question}
              </button>

            )
          )}

        </div>

      )}

      {selectedIndex !== null && (

        <div
          className="
          mt-6
          pt-6
          border-t
          border-gray-200
          "
        >

          <h3
            className="
            font-bold
            text-black
            mb-2
            "
          >
            Question
          </h3>

          <p className="mb-4">
            {
              history[
                selectedIndex
              ].question
            }
          </p>

          <h3
            className="
            font-bold
            text-black
            mb-2
            "
          >
            Answer
          </h3>

          <p>
            {
              history[
                selectedIndex
              ].answer
            }
          </p>

        </div>

      )}

    </section>

  );
}