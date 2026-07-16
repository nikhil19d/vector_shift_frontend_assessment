// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import 'reactflow/dist/style.css';
import { PipelineToolbar } from './toolbar';
import { TextAreaNode } from './nodes/textAreaNode';
import { CanvasSettings } from './canvasSettings';
import { MessageBox } from './message';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  textArea: TextAreaNode
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  canvasSettings: state.canvasSettings,
  messageData: state.messageData,
  showMessageData: state.showMessageData
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    canvasSettings,
    messageData,
    showMessageData
  } = useStore(selector, shallow);

  const { dotSize, dotOpacity, dotColor, dotSpace } = canvasSettings

  const getInitNodeData = (nodeID, type) => {
    let nodeData = { id: nodeID, nodeType: `${type}` };
    return nodeData;
  }

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
        const type = appData?.nodeType;
        const label = appData?.label;

        // check if the dropped element is valid
        if (typeof type === 'undefined' || !type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          label,
          data: { ...getInitNodeData(nodeID, type), label }
        };
        addNode(newNode);
      }
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <>
      <div ref={reactFlowWrapper} className="bg-canvas w-screen h-screen">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType='smoothstep'
        >
          {
            showMessageData && <MessageBox messageData={messageData} />
          }
          <PipelineToolbar />
          <CanvasSettings />
          <Background
            className="bg-canvas text-textPrimary"
            style={{
              opacity: dotOpacity
            }}
            color={dotColor}
            size={dotSize}
            gap={dotSpace}
          />
          <Controls
            className='[&_button]:bg-surface
            [&_button]:h-10
            [&_button]:w-10
            [&_svg]:fill-textPrimary
            [&_button]:border-borderFill
            [&_button:hover]:bg-canvasDot
            rounded-2xl overflow-hidden shadow-xl' />
          <MiniMap maskColor="#d4d4d8" nodeColor="#d4d4d8" />
        </ReactFlow>
      </div>
    </>
  )
}
