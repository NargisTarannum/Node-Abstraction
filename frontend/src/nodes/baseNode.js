// baseNote.js
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children,
}) => {
  return (
    <div className="node-container">
      <div className="node-title">{title}</div>

      {/* LEFT HANDLES (inputs) */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: `${(index + 1) * (100 / (inputs.length + 1))}%` }}
        />
      ))}

      {/* CONTENT */}
      <div className="node-content">{children}</div>

      {/* RIGHT HANDLES (outputs) */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: `${(index + 1) * (100 / (outputs.length + 1))}%` }}
        />
      ))}
    </div>
  );
};