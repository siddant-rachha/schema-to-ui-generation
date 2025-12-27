import type { ComponentRegistry, UISchemaNode } from "../types/types";
import { normalizeChildren } from "../utils/common/normalizeChildren";

type Props = {
  node: UISchemaNode | string;
  componentRegistry: ComponentRegistry;
};

/**
 * Renders a UI schema node recursively.
 *
 * Converts schema → actual React elements.
 *
 * Example:
 * Schema:
 * {
 *   ComponentName: "Button",
 *   props: { label: "Click" },
 *   children: "Submit"
 * }
 *
 * Output:
 * <Button label="Click">Submit</Button>
 */
export function SchemaNodeRenderer({ node, componentRegistry }: Props) {
  /**
   * If the node is plain text, render it directly.
   */
  if (typeof node === "string") {
    return <>{node}</>;
  }

  /**
   * Resolve component from registry.
   * (e.g. "Button" → Button component)
   */
  const Component = componentRegistry[node.ComponentName];

  if (!Component) {
    console.error(
      `Unknown component type: ${node.ComponentName}. Missing from componentRegistry?`
    );
    return null;
  }

  /**
   * Normalize children so we can always safely map over them.
   */
  const children = normalizeChildren(node.children);

  /**
   * Render component and recursively render its children.
   */
  return (
    <Component {...node.props}>
      {children.map((child, index) => (
        <SchemaNodeRenderer
          key={index}
          node={child}
          componentRegistry={componentRegistry}
        />
      ))}
    </Component>
  );
}
