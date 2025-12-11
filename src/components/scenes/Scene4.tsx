"use client";

interface Scene4Props {
  onNext: () => void;
}

export function Scene4({ onNext }: Scene4Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
      <h1 className="text-4xl font-bold mb-4">Workflow in Action</h1>
      <p className="text-slate-400 mb-8 text-center max-w-lg">
        Workflow diagram + three rapid mini-demos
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
