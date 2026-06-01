"use client";

import { useDropzone } from "react-dropzone";
import { uploadPDF } from "@/lib/api";
import { useDocumentStore } from "@/store/documentStore";

export default function UploadZone() {

  const { refresh } = useDocumentStore();

  const onDrop = async (acceptedFiles: File[]) => {

    const file = acceptedFiles[0];

    if (!file) return;

    try {

      await uploadPDF(file);

      refresh();

      alert(
        "PDF Uploaded & Indexed!"
      );

    } catch {

      alert(
        "Upload Failed"
      );

    }
  };

  const {
    getRootProps,
    getInputProps,
    isDragActive
  } = useDropzone({

    onDrop,

    accept: {
      "application/pdf": [".pdf"]
    },

    multiple: false

  });

  return (

    <div
      {...getRootProps()}
      className={`
        border-2
        border-dashed
        rounded-3xl
        p-12
        text-center
        cursor-pointer
        transition-all
        duration-300

        ${
          isDragActive
          ? "border-cyan-400 bg-cyan-500/10 scale-105"
          : "border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/5"
        }
      `}
    >

      <input {...getInputProps()} />

      <div className="text-6xl mb-4">
        📄
      </div>

      <h3 className="text-2xl font-bold mb-2">
        Document Vault
      </h3>

      <p className="text-gray-500a">

        {isDragActive
          ? "Drop PDF here..."
          : "Drag & Drop PDF or Click to Upload"}

      </p>

    </div>
  );
}