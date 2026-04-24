import { Handle, Position } from "reactflow";

export default function ApprovalNode() {
  return (
    <div style={{ padding: 10, border: "2px solid orange", borderRadius: 8 }}>
      <Handle type="target" position={Position.Left} />
      <strong>Approval</strong>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}