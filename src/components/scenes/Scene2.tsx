"use client";

interface Scene2Props {
  onNext: () => void;
}

export function Scene2({ onNext }: Scene2Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
      <h1 className="text-4xl font-bold mb-4">Creating Context</h1>
      <p className="text-slate-400 mb-8 text-center max-w-lg">
        AI questioning flow with preset answers building markdown
      </p>
      <button
        onClick={onNext}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors"
      >
        Continue
      </button>
    </div>
  );
}
