/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

export type ComponentRegistry = Record<string, React.ElementType>;

export type ActionRegistry = Record<string, (...args: any[]) => any>;

export type ParsedBind = {
  key: string;
  defaultValue?: any;
};

export type ComponentChild = UISchemaNode | string;

export interface UISchemaNode {
  ComponentName: string;

  props?: Record<string, any>;

  children?: ComponentChild | ComponentChild[];
}

export type SchemaRendererProps = {
  schema: UISchemaNode;
  componentRegistry: ComponentRegistry;
  state: Record<string, any>;
  actionRegistry?: ActionRegistry;
};
