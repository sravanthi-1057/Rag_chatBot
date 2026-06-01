export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r border-gray-200 p-6">

      <h1 className="text-2xl font-bold text-cyan-400">
        DocuMind
      </h1>

      <p className="text-sm text-gray-500 mt-2">
        AI Document Intelligence
      </p>

      <div className="mt-10">
        <button className="w-full rounded-xl bg-cyan-500 text-black py-3 font-semibold">
          + New Chat
        </button>
      </div>

      <div className="mt-8">

        <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-4">
          Uploaded Documents
        </h3>

        <div className="space-y-3">

          <div className="p-3 rounded-xl bg-white/5">
            📄 Documents will appear here
          </div>

        </div>

      </div>

    </aside>
  );
}