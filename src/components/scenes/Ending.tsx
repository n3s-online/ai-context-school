"use client";

interface EndingProps {
  onRestart: () => void;
}

export function Ending({ onRestart }: EndingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
      <h1 className="text-4xl font-bold mb-4">Takeaways</h1>
      <p className="text-slate-400 mb-8 text-center max-w-lg">
        Downloadable checklist + prompt templates
      </p>
      <button
        onClick={onRestart}
        className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors"
      >
        Restart Demo
      </button>
    </div>
  );
}
