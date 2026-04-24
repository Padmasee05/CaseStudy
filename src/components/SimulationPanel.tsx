import { useState } from "react";
import type { Node } from "reactflow";
import { simulateWorkflow } from "../api/mockApi";

type Props = {
  nodes: Node[];
};

type Log = {
  id: string;
  status: string;
};

export default function SimulationPanel({ nodes }: Props) {
  const [logs, setLogs] = useState<Log[]>([]);
  const [error, setError] = useState<string | null>(null);

  //  simple validation
  const validate = () => {
    const hasStart = nodes.some((n) => n.type === "start");

    if (!hasStart) {
      return "Workflow must have a Start node";
    }

    return null;
  };

  const runSimulation = async () => {
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);

    const result = await simulateWorkflow(nodes);
    setLogs(result);
  };
const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));

  return (
    <div style={{ padding: "10px", borderTop: "1px solid #ccc" }}>
      <h3>Simulation</h3>

      <button onClick={runSimulation}>Run Workflow</button>

      {/* Error */}
      {error && (
        <div style={{ color: "red", marginTop: "10px" }}>
          {error}
        </div>
      )}

      {/* Logs */}
      <div style={{ marginTop: "10px" }}>
        {logs.map((log) => (
  <div key={log.id}>
    {nodeMap[log.id]?.data?.label || log.id} → {log.status}
  </div>
))}
      </div>
    </div>
  );
}