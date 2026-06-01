import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Source {
  file: string;
  page: number;
  preview: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface HistoryItem {
  question: string;
  answer: string;
}

interface ChatStore {

  answer: string;

  messages: Message[];

  sources: Source[];

  history: HistoryItem[];

  setAnswer: (
    answer: string
  ) => void;

  addMessage: (
    message: Message
  ) => void;

  addHistory: (
    question: string,
    answer: string
  ) => void;

  clearHistory: () => void;

  setSources: (
    sources: Source[]
  ) => void;
}

export const useChatStore =
create<ChatStore>()(
  persist(
    (set) => ({

      answer: "",

      messages: [],

      sources: [],

      history: [],

      setAnswer: (answer) =>
        set({
          answer
        }),

      addMessage: (message) =>
        set((state) => ({
          messages: [
            ...state.messages,
            message
          ]
        })),

      addHistory: (
        question,
        answer
      ) =>
        set((state) => ({
          history: [
            {
              question,
              answer
            },
            ...state.history
          ]
        })),

      clearHistory: () =>
        set({
          history: []
        }),

      setSources: (sources) =>
        set({
          sources
        }),

    }),
    {
      name: "documind-chat",
    }
  )
);