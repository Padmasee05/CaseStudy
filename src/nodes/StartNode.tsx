import { Handle, Position } from "reactflow";

export default function StartNode() {
  return (
    <div style={{ padding: 10, border: "2px solid green", borderRadius: 8 }}>
      <strong>Start</strong>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}