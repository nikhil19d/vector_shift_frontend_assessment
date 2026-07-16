import { Label } from "./components/inputs"

export const MessageBox = ({ messageData }) => {
  const { data, status } = messageData
  return (
    <div id="message" className={`cursor-pointer flex flex-col gap-4 absolute top-20 right-3 w-56 z-20 p-2.5 bg-canvas border rounded-xl ${status === 200 ? "border-borderFill" : "border-red-300"}`}>
      <div className='font-bold text-sm text-textSecondary'>Message</div>
      {
        status === 200 ?
          (<div className="cursor-pointer flex flex-col gap-2">
            <Label>
              Node Count:
              <div className="py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md">
                {data.num_nodes}
              </div>
            </Label>
            <Label>
              Edge Count:
              <div className="py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md">
                {data.num_edges}
              </div>
            </Label>
            <Label>
              Is DAG:
              <div className={`py-1 px-2 text-textPrimary font-jetbrains bg-canvas border-2 rounded-md ${data.is_dag ? "border-green-300" : "border-red-300"}`}>
                {
                  data.is_dag ?
                    "The nodes and edges form a Directed Acyclic Graph(DAG)" :
                    "The nodes and edges do not form a Directed Acyclic Graph(DAG)"
                }
              </div>
            </Label>
          </div>) : (
            <div className="py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md">
              {data?.detail || "something went wrong"}
            </div>
          )
      }
    </div>
  )
}
