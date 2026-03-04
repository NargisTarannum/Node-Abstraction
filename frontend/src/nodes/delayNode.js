import { BaseNode } from "./baseNode";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
      inputs={[{ id: `${id}-input`, label: "Input" }]}
      outputs={[{ id: `${id}-output`, label: "Output" }]}
    >
      <div className="node-body">
        <label className="node-label">
          Delay (ms):
          <input
            type="number"
            className="node-input"
            placeholder="1000"
          />
        </label>
      </div>
    </BaseNode>
  );
};