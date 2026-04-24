import type { Node } from "reactflow";
import { useState } from "react";
import type { NodeData } from "../types/types";

type Props = {
  selectedNode: Node<NodeData> | null;
  updateNode: (id: string, data: Partial<NodeData>) => void;
};

export default function NodeFormPanel({
  selectedNode,
  updateNode
}: Props) {
  const [newField, setNewField] = useState({ key: "", value: "" });

  if (!selectedNode) {
    return <div style={{ padding: "10px" }}>Select a node</div>;
  }

  const data = selectedNode.data;

  const addCustomField = () => {
    const updated = [...(data.customFields || []), newField];
    updateNode(selectedNode.id, { customFields: updated });
    setNewField({ key: "", value: "" });
  };

  return (
    <div style={{ padding: "10px", borderLeft: "1px solid #ccc" }}>
      <h3>Edit Node</h3>

      {/* TITLE */}
      <input
        style={{ display: "block", marginBottom: "8px" }}
        placeholder="Title"
        value={data.label || ""}
        onChange={(e) =>
          updateNode(selectedNode.id, {
            label: e.target.value
          })
        }
      />

      {/* ================= TASK NODE ================= */}
      {selectedNode.type === "task" && (
        <>
          <input
            style={{ display: "block", marginBottom: "8px" }}
            placeholder="Description"
            value={data.description || ""}
            onChange={(e) =>
              updateNode(selectedNode.id, {
                description: e.target.value
              })
            }
          />

          <input
            style={{ display: "block", marginBottom: "8px" }}
            placeholder="Assignee"
            value={data.assignee || ""}
            onChange={(e) =>
              updateNode(selectedNode.id, {
                assignee: e.target.value
              })
            }
          />

          <input
            type="date"
            style={{ display: "block", marginBottom: "8px" }}
            value={data.dueDate || ""}
            onChange={(e) =>
              updateNode(selectedNode.id, {
                dueDate: e.target.value
              })
            }
          />

          {/* Custom Fields */}
          <h4>Custom Fields</h4>

          {(data.customFields || []).map((f, i) => (
            <div key={i}>
              {f.key}: {f.value}
            </div>
          ))}

          <input
            placeholder="Key"
            value={newField.key}
            onChange={(e) =>
              setNewField({ ...newField, key: e.target.value })
            }
          />

          <input
            placeholder="Value"
            value={newField.value}
            onChange={(e) =>
              setNewField({ ...newField, value: e.target.value })
            }
          />

          <button onClick={addCustomField}>Add Field</button>
        </>
      )}

      {/* ================= APPROVAL NODE ================= */}
      {selectedNode.type === "approval" && (
        <>
          <input
            style={{ display: "block", marginBottom: "8px" }}
            placeholder="Approver Role"
            value={data.approverRole || ""}
            onChange={(e) =>
              updateNode(selectedNode.id, {
                approverRole: e.target.value
              })
            }
          />

          <input
            type="number"
            style={{ display: "block", marginBottom: "8px" }}
            placeholder="Threshold"
            value={data.threshold || ""}
            onChange={(e) =>
              updateNode(selectedNode.id, {
                threshold: Number(e.target.value)
              })
            }
          />
        </>
      )}

      {/* ================= END NODE ================= */}
      {selectedNode.type === "end" && (
        <input
          style={{ display: "block", marginBottom: "8px" }}
          placeholder="Message"
          value={data.message || ""}
          onChange={(e) =>
            updateNode(selectedNode.id, {
              message: e.target.value
            })
          }
        />
      )}
    </div>
  );
}