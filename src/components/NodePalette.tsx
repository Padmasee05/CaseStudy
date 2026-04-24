type Props = {
  addNode: (type: string) => void;
};

export default function NodePalette({ addNode }: Props) {
  const nodeTypes = ["start", "task", "approval", "automated", "end"];

  return (
    <div style={{ padding: "10px", borderRight: "1px solid #ccc" }}>
      <h3>Nodes</h3>

      {nodeTypes.map((type) => (
        <button
          key={type}
          onClick={() => addNode(type)}
          style={{
            display: "block",
            marginBottom: "10px",
            width: "100%"
          }}
        >
          Add {type}
        </button>
      ))}
    </div>
  );
}