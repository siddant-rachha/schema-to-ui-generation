/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ParsedBind } from "../../types/types";

/**
 * Parses a @bind expression.
 *
 * Example inputs:
 *   "@bind:name"
 *   "@bind:count|default:10"
 *   "@bind:isOpen|default:true"
 *
 * Output:
 * {
 *   key: "name",
 *   defaultValue: "John"
 * }
 */
export function parseBindString(value: string): ParsedBind | null {
  if (!value.startsWith("@bind:")) return null;

  const [, rest] = value.split("@bind:");
  const parts = rest.split("|");

  const key = parts[0]?.trim();
  if (!key) return null;

  let defaultValue: any = undefined;

  for (const part of parts.slice(1)) {
    const [k, v] = part.split(":");

    // Convert string → boolean / number if needed
    if (k === "default") {
      if (v === "true") defaultValue = true;
      else if (v === "false") defaultValue = false;
      else defaultValue = v;
    }

    if (k === "number") defaultValue = Number(v);
    if (k === "string") defaultValue = v ?? "";
  }

  return { key, defaultValue };
}
