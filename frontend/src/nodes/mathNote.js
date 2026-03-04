// mathNote.js

import { BaseNode } from "./baseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      inputs={[
        { id: `${id}-a`, label: "A" },
        { id: `${id}-b`, label: "B" },
      ]}
      outputs={[{ id: `${id}-result`, label: "Result" }]}
    >
      <div className="node-body">
        <span>Add A + B</span>
      </div>
    </BaseNode>
  );
};