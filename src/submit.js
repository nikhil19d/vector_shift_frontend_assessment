// submit.js
import { shallow } from "zustand/shallow"
import { useStore } from "./store"

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  setMessage: state.setMessage
})

export const SubmitButton = () => {
  const { nodes, edges, setMessage } = useStore(selector, shallow)
  const api = process.env.REACT_APP_BASE_URL
  const handleOnClick = async (nodes, edges) => {
    const payload = {
      nodes: nodes.map((node) => ({ id: node.id })),
      edges: edges.map((edge) => ({ source: edge.source, target: edge.target }))
    }
    const response = await fetch(`${api}pipelines/parse`, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { "Content-Type": "application/json" }
    })
    const body = await response.json()
    setMessage({ data: body, status: response.status })
  }
  return (
    <div className="absolute bottom-[10%] left-1/2 z-10 flex items-center justify-center">
      <button
        onClick={() => handleOnClick(nodes, edges)}
        className="cursor-grab text-accentForeground text-sm font-semibold py-2.5 px-6 flex items-center rounded-md justify-center bg-accent hover:scale-105"
        type="button">Submit</button>
    </div>
  );
}
