// textNode.js

import { useState, useMemo } from "react";
import { BaseNode } from "./baseNode";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "{{input}}");

  // 🔍 Extract variables like {{input}}
  const variables = useMemo(() => {
    const matches = text.match(/{{(.*?)}}/g) || [];
    return matches.map((v) => v.replace(/{{|}}/g, ""));
  }, [text]);

  return (
    <BaseNode
      title="Text"
      inputs={variables.map((v) => ({ id: `${id}-${v}` }))}
      outputs={[{ id: `${id}-output` }]}
    >
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          e.target.style.height = "auto";
          e.target.style.height = e.target.scrollHeight + "px";
        }}
        style={{
          width: "100%",
          minHeight: 50,
          resize: "none",
        }}
      />
    </BaseNode>
  );
};
