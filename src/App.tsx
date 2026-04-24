import { useState } from "react";
import WorkflowCanvas from "./components/WorkFlowCanvas";
import NodePalette from "./components/NodePalette";
import NodeFormPanel from "./components/NodeFormPanel";
import SimulationPanel from "./components/SimulationPanel";
import type { Node, Edge } from "reactflow";

type NodeData = {
  label?: string;
  assignee?: string;
  message?: string;
};

function App() {
  const [nodes, setNodes] = useState<Node<NodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node<NodeData> | null>(null);

  // Add node
  const addNode = (type: string) => {
    const newNode: Node<NodeData> = {
      id: Date.now().toString(),
      type,
      position: {
        x: Math.random() * 400,
        y: Math.random() * 400
      },
      data: {
        label: `${type} node`
      }
    };

    setNodes((nds) => [...nds, newNode]);
  };

  const updateNode = (id: string, newData: Partial<NodeData>) => {
  setNodes((nds) => {
    const updated = nds.map((node) =>
      node.id === id
        ? { ...node, data: { ...node.data, ...newData } }
        : node
    );

  
    const updatedSelected = updated.find((n) => n.id === id);
    if (updatedSelected) {
      setSelectedNode(updatedSelected);
    }

    return updated;
  });
};

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: "200px" }}>
        <NodePalette addNode={addNode} />
      </div>

     <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <WorkflowCanvas
        nodes={nodes}
        setNodes={setNodes}
        edges={edges}
        setEdges={setEdges}
        onNodeClick={setSelectedNode}
      />

      <SimulationPanel nodes={nodes} />
    </div>

      {/* Form */}
      <div style={{ width: "250px" }}>
        <NodeFormPanel
          selectedNode={selectedNode}
          updateNode={updateNode}
        />
      </div>
    </div>
  );
}

export default App;