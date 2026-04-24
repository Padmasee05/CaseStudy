import { Handle, Position } from "reactflow";

export default function EndNode() {
  return (
    <div style={{ padding: 10, border: "2px solid red", borderRadius: 8 }}>
      <Handle type="target" position={Position.Left} />
      <strong>End</strong>
    </div>
  );
}