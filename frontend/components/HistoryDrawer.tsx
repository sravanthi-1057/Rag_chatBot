"use client";

import { useChatStore } from "@/store/chatStore";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function HistoryDrawer({
  open,
  onClose,
}: Props) {

  const {
    history,
    clearHistory
  } = useChatStore();

  if (!open) return null;

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/20
      z-50
      "
      onClick={onClose}
    >

      <div
        className="
        absolute
        right-0
        top-0
        h-full
        w-[400px]
        bg-white
        border-l
        border-gray-200
        p-6
        overflow-y-auto
        "
        onClick={(e) =>
          e.stopPropagation()
        }
      >

        <div
          className="
          flex
          items-center
          justify-between
          mb-6
          "
        >

          <h2
            className="
            text-2xl
            font-bold
            "
          >
            History
          </h2>

          <div className="flex gap-2">

            <button
              onClick={clearHistory}
              className="
              px-3
              py-2
              rounded-lg
              border
              border-red-300
              text-red-600
              hover:bg-red-50
              transition
              "
            >
              Clear
            </button>

            <button
              onClick={onClose}
              className="
              px-3
              py-2
              rounded-lg
              border
              border-gray-300
              hover:bg-gray-100
              transition
              "
            >
              ← Back
            </button>

          </div>

        </div>

        {history.length === 0 ? (

          <div className="text-gray-500">
            No chats yet.
          </div>

        ) : (

          <div className="space-y-4">

            {history.map(
              (item, index) => (

                <div
                  key={index}
                  className="
                  border
                  border-gray-200
                  rounded-xl
                  p-4
                  "
                >

                  <div
                    className="
                    font-semibold
                    text-black
                    mb-2
                    "
                  >
                    {item.question}
                  </div>

                  <div
                    className="
                    text-gray-600
                    text-sm
                    whitespace-pre-wrap
                    "
                  >
                    {item.answer}
                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>

  );
}