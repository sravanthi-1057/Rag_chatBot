"use client";
import { motion } from "framer-motion";
import { useChatStore }
from "@/store/chatStore";

export default function EvidencePanel() {

  const { sources } =
  useChatStore();

  return (
    <section className="bg-white rounded-3xl p-6 border border-gray-200">

      <h2 className="text-2xl font-bold mb-4">
        🔍 Evidence
      </h2>

      <div className="space-y-3">

        {sources.length === 0 && (
          <p className="text-gray-500">
            Ask a question to view sources.
          </p>
        )}

        {sources.map(
          (source, index) => (

            <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
              <div className="font-medium">
                📄 {source.file}
              </div>

              <div className="text-sm text-gray-500">
                Page {source.page}
              </div>
            
            <div className="text-sm text-gray-500 mt-2">
                {source.preview}
            </div>
            </motion.div>

          )
        )}

      </div>

    </section>
  );
}