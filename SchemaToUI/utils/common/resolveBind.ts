/* eslint-disable @typescript-eslint/no-explicit-any */

import { parseBindString } from "./parseBindString";

/**
 * Resolves @bind inside any value.
 *
 * This function walks deeply through:
 * - strings
 * - arrays
 * - objects
 *
 * Example:
 * {
 *   label: "@bind:title",
 *   config: { enabled: "@bind:isEnabled" }
 * }
 *
 * becomes:
 * {
 *   label: "My Title",
 *   config: { enabled: true }
 * }
 */
export function resolveBind(value: any, state: Record<string, any>): any {

  // Case 1: string with @bind
  if (typeof value === "string") {
    const parsed = parseBindString(value);

    if (parsed) {
      const { key, defaultValue } = parsed;

      // Initialize state if missing
      if (state[key] === undefined) {
        state[key] = defaultValue ?? "";
      }

      return state[key];
    }
  }

  // Case 2: array → resolve each item
  if (Array.isArray(value)) {
    return value.map(v => resolveBind(v, state));
  }

  // Case 3: object → deep walk
  if (typeof value === "object" && value !== null) {
    const resolved: any = {};
    for (const key in value) {
      resolved[key] = resolveBind(value[key], state);
    }
    return resolved;
  }

  return value;
}
