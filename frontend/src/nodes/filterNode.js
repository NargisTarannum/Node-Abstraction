import { useState } from "react";
import { Handle, Position } from "reactflow";

export const FilterNode = ({ id, data }) => {
  const [keyword, setKeyword] = useState(data?.keyword || "");

  const handleChange = (e) => {
    setKeyword(e.target.value);
  };

return (
  <div className="node-container">
    <Handle type="target" position={Position.Left} id={`${id}-input`} />

    <div className="node-title">Filter</div>

    <div className="node-body">
      <label className="node-label">
        Keyword:
        <input
          className="node-input"
          type="text"
          value={keyword}
          onChange={handleChange}
          placeholder="Enter keyword"
        />
      </label>
    </div>

    <Handle type="source" position={Position.Right} id={`${id}-output`} />
  </div>
);
}