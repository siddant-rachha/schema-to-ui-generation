/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Box, Button, Typography, Alert } from "@mui/material";
import { Group, Panel, Separator } from "react-resizable-panels";

import {
  SchemaToUIRenderer,
  extractInitialStateFromSchema,
} from "../SchemaToUI";

import { defaultSchema } from "../schemas/defaultSchema";
// import { demoDrawerSchema } from "../schemas/demoDrawerSchema";
import { componentRegistry } from "./ComponentRegistry/componentRegistry";
import { generateActionRegistry } from "./ActionRegistry/generateActionRegistry";

/* ------------------------------------------------------------------ */
/*                        Dynamic UI Playground                        */
/* ------------------------------------------------------------------ */

export const DynamicUIPlayground = () => {
  /** ---------------- Initial setup ---------------- */
  const initialSchema = defaultSchema;
  // const initialSchema = demoDrawerSchema;

  const initialJson = JSON.stringify(initialSchema, null, 2);

  /** ---------------- State ---------------- */
  const [jsonInput, setJsonInput] = useState(initialJson);
  const [lastGeneratedJson, setLastGeneratedJson] = useState(initialJson);

  const [schema, setSchema] = useState(initialSchema);
  const [state, setState] = useState(
    extractInitialStateFromSchema(initialSchema)
  );

  const [error, setError] = useState<string | null>(null);

  /** ---------------- Actions ---------------- */
  const actionRegistry = generateActionRegistry(state, setState);

  /** ---------------- Handlers ---------------- */
  const handleGenerate = () => {
    try {
      // Parse and format JSON safely
      const parsed = JSON.parse(jsonInput);
      const formatted = JSON.stringify(parsed, null, 2);

      setJsonInput(formatted);
      setSchema(parsed);
      setState(extractInitialStateFromSchema(parsed));
      setLastGeneratedJson(formatted);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Invalid JSON");
    }
  };

  /** Disable generate if nothing changed or JSON is invalid */
  const hasChanges = jsonInput !== lastGeneratedJson || !!error;

  /* ------------------------------------------------------------------ */
  /*                              UI                                    */
  /* ------------------------------------------------------------------ */

  return (
    <Box sx={{ height: "100vh", width: "100vw" }}>
      <Group style={{ height: "100%" }}>

        {/* ================= Left Panel (Editor) ================= */}
        <Panel>
          <Box
            sx={{
              height: "95%",
              display: "flex",
              flexDirection: "column",
              p: 2,
              borderRight: "1px solid #e0e0e0",
              minHeight: 0,
            }}
          >
            <Typography variant="h6">JSON Schema</Typography>

            {/* JSON Editor */}
            <Box sx={{ flexGrow: 1, mt: 1, minHeight: 0 }}>
              <Editor
                height="100%"
                defaultLanguage="json"
                value={jsonInput}
                onChange={(value) => setJsonInput(value ?? "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: "on",
                  automaticLayout: true,
                }}
              />
            </Box>

            {/* Footer */}
            <Box sx={{ mt: 1 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={handleGenerate}
                disabled={!hasChanges}
              >
                Generate
              </Button>

              {error && (
                <Alert severity="error" sx={{ mt: 1 }}>
                  {error}
                </Alert>
              )}
            </Box>
          </Box>
        </Panel>

        {/* ================= Resize Handle ================= */}
        <Separator
          style={{
            width: 6,
            backgroundColor: "#e0e0e0",
            cursor: "col-resize",
          }}
        />

        {/* ================= Right Panel (Preview) ================= */}
        <Panel>
          <Box
            sx={{
              height: "100%",
              p: 2,
              overflow: "auto",
              minHeight: 0,
            }}
          >
            <Typography variant="h6">Rendered UI</Typography>

            <SchemaToUIRenderer
              schema={schema}
              componentRegistry={componentRegistry}
              state={state}
              actionRegistry={actionRegistry}
            />
          </Box>
        </Panel>
      </Group>
    </Box>
  );
};
