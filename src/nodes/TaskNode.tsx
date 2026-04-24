import { Handle, Position } from "reactflow";

type TaskData = {
  title?: string;
};

export default function TaskNode({ data }: { data: TaskData }) {
  return (
    <div style={{ padding: 10, border: "2px solid blue", borderRadius: 8 }}>
      <Handle type="target" position={Position.Left} />
      
      <strong>Task</strong>
      <div>{data?.title || "No title"}</div>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}