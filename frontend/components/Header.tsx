"use client";

interface HeaderProps {
  onHistoryClick?: () => void;
}

export default function Header({
  onHistoryClick,
}: HeaderProps) {

  return (

    <header
      className="
      flex
      items-center
      justify-between
      py-6
      px-8
      border-b
      border-gray-200
      bg-white
      "
    >

      <div className="w-24" />

      <div className="text-center">

        <h1
          className="
          text-5xl
          font-bold
          text-black
          "
        >
          DocuMind
        </h1>

        <p
          className="
          text-gray-500
          mt-2
          "
        >
          AI-powered document intelligence
        </p>

      </div>

      <button
        onClick={() => onHistoryClick?.()}
        className="
        px-4
        py-2
        rounded-xl
        border
        border-gray-300
        bg-white
        hover:bg-gray-100
        transition
        "
      >
        History
      </button>

    </header>

  );
}