import { BaseNode } from "./baseNode";

export const TransformNode = ({ id }) => {
  return (
    <BaseNode
      title="Transform"
      inputs={[{ id: `${id}-input`, label: "Input" }]}
      outputs={[{ id: `${id}-output`, label: "Output" }]}
    >
      <div className="node-body">
        <label className="node-label">
          Operation:
          <select className="node-select">
            <option>Uppercase</option>
            <option>Lowercase</option>
            <option>Trim</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};