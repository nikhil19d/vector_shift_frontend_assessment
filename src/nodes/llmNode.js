//llmNode.js

import { Position } from 'reactflow';
import { Node } from '../components/node'

export const LLMNode = ({ id, data }) => {
  const handleData = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-system`,
      style: { top: `${100 / 3}%` },
    },
    {
      type: "target",
      position: Position.Left,
      id: `${id}-prompt`,
      style: { top: `${200 / 3}%` },
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-prompt`,
    }
  ]
  return (
    <Node
      label={data.label}
      handles={handleData}
    >
      <div className='text-xs text-blue-700 font-medium'>
        <span>This is a LLM.</span>
      </div>
    </Node>
  );
}


