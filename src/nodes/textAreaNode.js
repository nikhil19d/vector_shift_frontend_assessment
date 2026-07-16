import { useState, useRef } from "react"
import { Position } from "reactflow"
import { Node } from "../components/node"
import { Label } from "../components/inputs"

export const TextAreaNode = ({ id, data }) => {
  const [textArea, setTextArea] = useState(data.textArea || 'text area content')
  const textareaRef = useRef(null)

  const handleOnChange = (e) => {
    const el = textareaRef.current
    el.style.height = "auto"
    el.style.height = `${el.scrollHeight}px`
    setTextArea(e.target.value)
  }

  const handleData = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-val`,
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-val`,
    }
  ]
  return (
    <Node label={data.label} handles={handleData}>
      <Label>
        Textarea:
        <textarea
          style={{
            maxHeight: '20vh',
            maxWidth: '25vw',
            width: `${Math.max(textArea.length + 3, 26)}ch`
          }}
          className="resize-none overflow-hidden h-auto py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md"
          ref={textareaRef} value={textArea} onChange={handleOnChange}
        />
      </Label>
    </Node>
  )
}
