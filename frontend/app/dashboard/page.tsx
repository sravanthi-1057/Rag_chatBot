"use client";

import { useState } from "react";

import Header from "@/components/Header";
import DocumentsPanel from "@/components/DocumentsPanel";
import FindingsPanel from "@/components/FindingsPanel";
import EvidencePanel from "@/components/EvidencePanel";
import PromptBar from "@/components/PromptBar";
import HistoryDrawer from "@/components/HistoryDrawer";

export default function Dashboard() {

  const [historyOpen, setHistoryOpen] =
    useState(false);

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
        "
      >

        <div
          className="
          grid
          grid-cols-2
          gap-6
          "
        >

          <div className="h-[350px] overflow-auto">
            <DocumentsPanel />
          </div>

          <div className="h-[350px] overflow-auto">
            <FindingsPanel />
          </div>

          <div className="h-[300px] overflow-auto">
            <EvidencePanel />
          </div>

          <div
            className="
            h-[300px]
            bg-white
            border
            border-gray-200
            rounded-3xl
            p-6
            flex
            items-center
            justify-center
            text-gray-500
            "
          >
            Click History →
          </div>

        </div>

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