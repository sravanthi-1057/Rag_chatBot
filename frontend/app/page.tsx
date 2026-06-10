
"use client";

import { useState } from "react";

import Header from "@/components/Header";
import DocumentsPanel from "@/components/DocumentsPanel";
import FindingsPanel from "@/components/FindingsPanel";
import EvidencePanel from "@/components/EvidencePanel";
import PromptBar from "@/components/PromptBar";
import HistoryDrawer from "@/components/HistoryDrawer";
import LoadingDots from "@/components/LoadingDots";

export default function Home() {

  const [started, setStarted] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [historyOpen, setHistoryOpen] =
    useState(false);

  const handleStart = () => {

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      setStarted(true);

    }, 1500);

  };

  if (!started) {

    return (

      <main
        className="
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        bg-white
        text-black
        "
      >

        <h1
          className="
          text-6xl
          font-bold
          mb-4
          "
        >
          DocuMind
        </h1>

        <p
          className="
          text-gray-500
          text-xl
          mb-10
          "
        >
          AI-powered document intelligence
        </p>

        <button
          onClick={handleStart}
          disabled={loading}
          className="
          px-8
          py-4
          rounded-2xl
          border
          border-gray-300
          bg-white
          hover:bg-gray-100
          "
        >

          {loading
            ? <LoadingDots />
            : "Start Now"}

        </button>

      </main>

    );
  }

 return (

  <main className="min-h-screen bg-white text-black">

    <Header
      onHistoryClick={() =>
        setHistoryOpen(true)
      }
    />

    <div
      className="
      max-w-7xl
      mx-auto
      p-6
      space-y-6
      "
    >

      <DocumentsPanel />

      <FindingsPanel />

      <EvidencePanel />

    </div>

    <PromptBar />

    <HistoryDrawer
      open={historyOpen}
      onClose={() =>
        setHistoryOpen(false)
      }
    />

  </main>

);
}