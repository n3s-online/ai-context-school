"use client";

import { useScene } from "@/lib/useScene";
import { ProgressBar } from "./ProgressBar";
import { Scene1, Scene2, Scene3, Scene4, Ending } from "./scenes";

export function Demo() {
  const { scene, setScene, next, restart, mounted } = useScene();

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <ProgressBar currentScene={scene} onSceneClick={setScene} />
      <main className="pt-16">
        {scene === 1 && <Scene1 onNext={next} />}
        {scene === 2 && <Scene2 onNext={next} />}
        {scene === 3 && <Scene3 onNext={next} />}
        {scene === 4 && <Scene4 onNext={next} />}
        {scene === 5 && <Ending onRestart={restart} />}
      </main>
    </>
  );
}
