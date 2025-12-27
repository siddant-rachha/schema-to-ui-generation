/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ActionRegistry, UISchemaNode } from "../types/types";
import { normalizeChildren } from "../utils/common/normalizeChildren";
import { resolveBind } from "../utils/common/resolveBind";

/**
 * Converts a raw schema into a render-ready schema.
 *
 * Example input:
 * {
 *   ComponentName: "Button",
 *   props: {
 *     text: "@bind:label",
 *     onClick: "@action:save"
 *   }
 * }
 *
 * Output:
 * {
 *   ComponentName: "Button",
 *   props: {
 *     text: "Submit",
 *     onClick: function save() {}
 *   }
 * }
 */
export function hydrateSchema(
  schema: UISchemaNode,
  state: Record<string, any>,
  actionRegistry: ActionRegistry = {}
): UISchemaNode {
  if (!schema || typeof schema !== "object") {
    console.error("Invalid schema node:", schema);
    return schema;
  }

  const node: UISchemaNode = { ...schema };

  /**
   * Resolve component props
   */
  if (node.props) {
    node.props = { ...node.props };

    for (const key in node.props) {
      const value = node.props[key] as any;

      // @action:handleClick
      if (typeof value === "string" && value.startsWith("@action:")) {
        const actionName = value.replace("@action:", "");
        if (!actionRegistry[actionName]) {
          console.error(`Action "${actionName}" not found in actionRegistry.`);
        }
        node.props[key] =
          actionRegistry[actionName] ||
          (() =>
            console.error(`Action "${actionName}" not found in actionRegistry.`));
        continue;
      }

      // @bind handling
      node.props[key] = resolveBind(value, state);
    }
  }

  /**
   * Recursively hydrate children
   */
  if (node.children !== undefined) {
    const children = normalizeChildren(node.children);

    node.children = children.map(child =>
      typeof child === "string"
        ? child
        : hydrateSchema(child, state, actionRegistry)
    );
  }

  return node;
}
