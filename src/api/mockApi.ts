import type { Node } from "reactflow";

// simple 
type SimulationResult = {
  id: string;
  status: string;
};

export const simulateWorkflow = async (
  nodes: Node[]
): Promise<SimulationResult[]> => {
  return nodes.map((n) => ({
    id: n.id,
    status: "executed"
  }));
};