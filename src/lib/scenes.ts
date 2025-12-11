export const SCENES = [
  { id: 1, name: "The Problem", duration: "~45s" },
  { id: 2, name: "Creating Context", duration: "~90s" },
  { id: 3, name: "Extracting Context", duration: "~60s" },
  { id: 4, name: "Workflow in Action", duration: "~60s" },
  { id: 5, name: "Takeaways", duration: "Reference" },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

const STORAGE_KEY = "ai-context-school-scene";

export function getStoredScene(): SceneId {
  if (typeof window === "undefined") return 1;
  const stored = localStorage.getItem(STORAGE_KEY);
  const parsed = stored ? parseInt(stored, 10) : 1;
  return (parsed >= 1 && parsed <= 5 ? parsed : 1) as SceneId;
}

export function setStoredScene(scene: SceneId): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, String(scene));
}
