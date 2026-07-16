import { Handle } from "reactflow"

export const Node = ({ label, handles, children }) => {

  return (
    <div className="max-w-1/3 p-2 h-auto bg-surface border border-borderFill rounded-xl flex flex-col gap-1">
      <div className="text-sm font-semibold text-textPrimary">
        <span>{label}</span>
      </div>
      <div className="flex flex-col gap-1 w-full h-full">
        {children}
      </div>
      {
        handles.map((handle) => (
          <Handle
            className="!bg-textPrimary"
            key={handle.id}
            type={handle.type}
            position={handle.position}
            id={handle.id}
            style={handle.style}
          />
        ))
      }
    </div>
  )
}
