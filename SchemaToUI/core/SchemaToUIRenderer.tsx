import { useMemo } from "react";
import type { SchemaRendererProps } from "../types/types";
import { hydrateSchema } from "./hydrateSchema";
import { SchemaNodeRenderer } from "./SchemaNodeRenderer";

/**
 * SchemaRenderer
 *
 * This component takes:
 * - a raw UI schema (JSON)
 * - application state
 * - action handlers
 *
 * And converts it into a fully working React UI.
 *
 * Example input schema:
 * {
 *   ComponentName: "Button",
 *   ComponentAttributes: {
 *     text: "@bind:label|default:Click me",
 *     onClick: "@action:onClick"
 *   }
 * }
 *
 * After hydration:
 * {
 *   ComponentName: "Button",
 *   ComponentAttributes: {
 *     text: "Click me",
 *     onClick: () => {...}
 *   }
 * }
 */
export function SchemaToUIRenderer({
  schema,
  componentRegistry,
  state,
  actionRegistry = {},
}: SchemaRendererProps) {

  /**
   * Step 1: Hydrate the schema
   *
   * This:
   * - replaces all @bind references with values from state
   * - replaces all @action references with actual functions
   *
   * Example:
   *   "@bind:username|default:John"
   *   → "John"
   *
   *   "@action:handleClick"
   *   → actionRegistry.handleClick
   */
  const hydratedSchema = useMemo(
    () => hydrateSchema(schema, state, actionRegistry),
    [schema, state, actionRegistry]
  );

  /**
   * Step 2: Render the hydrated schema recursively
   */
  return (
    <SchemaNodeRenderer
      node={hydratedSchema}
      componentRegistry={componentRegistry}
    />
  );
}
