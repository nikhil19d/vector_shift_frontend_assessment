// textNode.js

import { useState, useMemo, useEffect } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { Input, Label } from '../components/inputs';
import { Node } from '../components/node'

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const variables = useMemo(() => {
    const regx = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g
    const unique = new Set()
    let match;
    while ((match = regx.exec(currText)) !== null) {
      unique.add((match[1]))
    }
    return Array.from(unique)
  }, [currText])
  const handleData = useMemo(() => {


    const inputHandle = variables.map((variable, index) => ({
      type: "target",
      position: Position.Left,
      id: `${id}-${variable}-prompt`,
      style: { top: `${((index + 1) / (variables.length + 1)) * 100}%` }
    }))
    const outputHandle = {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
    }
    return [...inputHandle, outputHandle]
  }, [variables, id])

  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    updateNodeInternals(id);
  }, [handleData, id, updateNodeInternals]);
  return (
    <Node label={data.label} handles={handleData}>
      <Label>
        Text:
        <Input
          style={{
            maxWidth: '30vw',
            width: `${Math.max(currText.length + 3, 26)}ch`
          }}
          type="text" value={currText} onChange={handleTextChange}
        />
      </Label>
    </Node>
  );
}
