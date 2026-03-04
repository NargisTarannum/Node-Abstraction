// apiNote.js

import { BaseNode } from "./baseNode";

export const APINode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      inputs={[{ id: `${id}-url`, label: "URL" }]}
      outputs={[{ id: `${id}-response`, label: "Response" }]}
    >
      <div className="node-body">
        <label className="node-label">
          URL:
          <input 
            className="node-input" 
            placeholder="Enter API URL" 
          />
        </label>

        <label className="node-label">
          Method:
          <select className="node-select">
            <option>GET</option>
            <option>POST</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};