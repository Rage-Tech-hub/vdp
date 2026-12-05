/**
 * A tiny mutable store shared between the DOM scroll story and the WebGL
 * scene. It is intentionally not React state: the scene reads it every frame
 * without triggering re-renders.
 */
export const sceneStore = {
  /** 0 → 1 progress through the pinned scroll story */
  progress: 0,
  /** Set once the loading curtain lifts */
  ready: false,
  readyAt: 0,
};
