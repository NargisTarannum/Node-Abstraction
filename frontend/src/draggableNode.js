// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event) => {
    const appData = { nodeType: type };

    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const onDragEnd = (event) => {
    // optional: analytics / logging / debug
    console.log("Drag ended");
  };
  const nodeColors = {
  customInput: "#22c55e",
  llm: "#6366f1",
  customOutput: "#f59e0b",
  text: "#38bdf8",
  math: "#ef4444",
  api: "#a855f7",
  filter: "#af0029",
  transform: "#000000",
  delay: "#a2cf2f",
};

  return (
    <div
      className="node-card"
      style={{ borderTop: `3px solid ${nodeColors[type]}` }}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div className="node-icon">⚙️</div>
      <div className="node-label">{label}</div>
    </div>
  );
};
  