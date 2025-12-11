"use client";

import { SCENES, SceneId } from "@/lib/scenes";

interface ProgressBarProps {
  currentScene: SceneId;
  onSceneClick: (scene: SceneId) => void;
}

export function ProgressBar({ currentScene, onSceneClick }: ProgressBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700">
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center gap-2">
          {SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => onSceneClick(scene.id)}
              className={`
                flex-1 h-2 rounded-full transition-all
                ${scene.id <= currentScene ? "bg-blue-500" : "bg-slate-700"}
                ${scene.id === currentScene ? "ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900" : ""}
                hover:opacity-80
              `}
              title={scene.name}
              aria-label={`Go to ${scene.name}`}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>Scene {currentScene}: {SCENES[currentScene - 1].name}</span>
          <span>{SCENES[currentScene - 1].duration}</span>
        </div>
      </div>
    </div>
  );
}
