import { useReducedMotion } from "framer-motion";

export const ANIMATIONS_ENABLED = true;

export function useNoMotion() {
  const reduced = useReducedMotion();
  return Boolean(reduced) || !ANIMATIONS_ENABLED;
}
