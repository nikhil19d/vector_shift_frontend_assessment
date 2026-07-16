import { Position } from "reactflow"
import { Node } from "../components/node"
import { useState } from "react";
import { Input, Label } from "../components/inputs";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  //handles configuartion
  const handleData = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
    }
  ]

  return (
    <Node label={data.label} handles={handleData} >
      <Label>
        Name:
        <Input
          style={{
            maxWidth: '20vw',
            width: `${Math.max(currName.length + 3, 26)}ch`
          }}
          type="text" value={currName} onChange={handleNameChange}
        />
      </Label>
      <Label>
        Type:
        <select className="py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md" value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </Label>
    </Node >
  )
}
