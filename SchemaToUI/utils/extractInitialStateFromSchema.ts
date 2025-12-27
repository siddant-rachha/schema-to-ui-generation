/* eslint-disable @typescript-eslint/no-explicit-any */
import type { UISchemaNode } from "../types/types";
import { normalizeChildren } from "./common/normalizeChildren";
import { parseBindString } from "./common/parseBindString";

/**
 * Extracts all `@bind` values from the schema
 * to create the initial React state.
 *
 * Example:
 * Schema:
 * {
 *   props: {
 *     value: "@bind:username|string:guest"
 *   }
 * }
 *
 * Resulting state:
 * {
 *   username: "guest"
 * }
 *
 * This runs once before rendering so components
 * receive controlled values from the start.
 */
export function extractInitialStateFromSchema(schema: UISchemaNode): Record<string, any> {
  const state: Record<string, any> = {};

  /**
   * Walks through any value (string, array, object)
   * and extracts @bind defaults.
   */
  function traverseValue(value: any) {
    if (typeof value === "string") {
      const parsed = parseBindString(value);
      if (parsed && state[parsed.key] === undefined) {
        state[parsed.key] = parsed.defaultValue ?? "";
      }
      return;
    }

    if (Array.isArray(value)) value.forEach(traverseValue);

    if (typeof value === "object" && value !== null) {
      Object.values(value).forEach(traverseValue);
    }
  }

  /**
   * Walks through schema nodes recursively.
   */
  function traverseNode(node: UISchemaNode | string) {
    if (!node || typeof node !== "object") return;

    Object.values(node.props ?? {}).forEach(traverseValue);

    normalizeChildren(node.children).forEach(traverseNode);
  }

  traverseNode(schema);
  return state;
}
