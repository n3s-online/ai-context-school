"use client";

import { useState, useEffect, useCallback } from "react";
import { SCENES, SceneId, getStoredScene, setStoredScene } from "./scenes";

export function useScene() {
  const [scene, setSceneState] = useState<SceneId>(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSceneState(getStoredScene());
    setMounted(true);
  }, []);

  const setScene = useCallback((newScene: SceneId) => {
    setSceneState(newScene);
    setStoredScene(newScene);
  }, []);

  const next = useCallback(() => {
    if (scene < 5) setScene((scene + 1) as SceneId);
  }, [scene, setScene]);

  const prev = useCallback(() => {
    if (scene > 1) setScene((scene - 1) as SceneId);
  }, [scene, setScene]);

  const restart = useCallback(() => {
    setScene(1);
  }, [setScene]);

  return {
    scene,
    setScene,
    next,
    prev,
    restart,
    mounted,
    sceneInfo: SCENES.find((s) => s.id === scene)!,
    isFirst: scene === 1,
    isLast: scene === 5,
  };
}
