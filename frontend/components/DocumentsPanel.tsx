"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import UploadZone from "./UploadZone";

import {
  getDocuments,
  deleteDocument
} from "@/lib/api";

import {
  useDocumentStore
} from "@/store/documentStore";

export default function DocumentsPanel() {

  const [documents, setDocuments] =
    useState<string[]>([]);

  const { refreshKey } =
    useDocumentStore();

  const loadDocuments = async () => {

    try {

      const response =
        await getDocuments();

      setDocuments(
        response.data.documents
      );

    } catch (error) {

      console.error(error);

    }
  };

  const handleDelete = async (
    filename: string
  ) => {

    const confirmDelete =
      window.confirm(
        `Delete ${filename}?`
      );

    if (!confirmDelete) return;

    try {

      await deleteDocument(
        filename
      );

      await loadDocuments();

      alert(
        "PDF Deleted Successfully"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Failed To Delete PDF"
      );

    }
  };

  useEffect(() => {

    loadDocuments();

  }, [refreshKey]);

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

      <h2
        className="
        text-2xl
        font-bold
        mb-4
        "
      >
        📚 Document Vault
      </h2>

      <UploadZone />

      {documents.length === 0 ? (

        <div
          className="
          text-gray-500
          mt-6
          "
        >
          No documents uploaded yet.
        </div>

      ) : (

        <div
          className="
          grid
          md:grid-cols-4
          gap-4
          mt-6
          "
        >

          {documents.map((doc) => (

            <motion.div
              key={doc}
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.98
              }}
              className="
              bg-gradient-to-br
              from-white
              to-white
              rounded-2xl
              p-5
              border
              border-gray-200
              hover:border-cyan-500/50
              transition
              "
            >

              <div
                className="
                flex
                justify-between
                items-start
                "
              >

                <div>

                  <div
                    className="
                    text-4xl
                    mb-3
                    "
                  >
                    📄
                  </div>

                  <div
                    className="
                    font-medium
                    break-all
                    "
                  >
                    {doc}
                  </div>

                </div>

                <button
                  onClick={() =>
                    handleDelete(doc)
                  }
                  className="
                  text-red-400
                  hover:text-red-300
                  text-xl
                  "
                >
                  🗑
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      )}

    </section>

  );
}