import type { ComponentChild } from "../../types/types";

/**
 * Ensures children is always an array.
 *
 * Input:
 *   "Hello"
 *   → ["Hello"]
 *
 *   [{...}, {...}]
 *   → same
 */
export function normalizeChildren(
  children?: ComponentChild | ComponentChild[]
): ComponentChild[] {
  if (!children) return [];
  return Array.isArray(children) ? children : [children];
}
