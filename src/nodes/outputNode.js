// outputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { Label, Input } from '../components/inputs';
import { Node } from '../components/node'

export const OutputNode = ({ id, data }) => {

  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };
  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  //handles configuartion
  const handleData = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-value`,
    }
  ]

  return (
    <Node lable={data.label} handles={handleData}>
      <Label>
        Name:
        <Input type="text" value={currName} onChange={handleNameChange} />
      </Label>
      <Label>
        Type:
        <select
          className="py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md"
          value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </Label>
    </Node >
  );
}
