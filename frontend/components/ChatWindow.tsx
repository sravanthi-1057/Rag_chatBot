"use client";

import { useChatStore }
from "@/store/chatStore";

export default function ChatWindow() {

  const { messages } =
    useChatStore();

  return (
    <section
      className="
      bg-white
      rounded-3xl
      p-6
      border
      border-gray-200
      "
    >

      <h2 className="text-2xl font-bold mb-4">
        💬 Conversation
      </h2>

      <div className="space-y-4">

        {messages.length === 0 && (

          <p className="text-gray-500">
            Start a conversation.
          </p>

        )}

        {messages.map(
          (message, index) => (

            <div
              key={index}
              className={
                message.role === "user"

                ? `
                ml-auto
                max-w-[80%]
                bg-cyan-500
                text-black
                p-4
                rounded-2xl
                `
                :
                `
                max-w-[80%]
                bg-white/5
                p-4
                rounded-2xl
                `
              }
            >

              {message.content}

            </div>

          )
        )}

      </div>

    </section>
  );
}