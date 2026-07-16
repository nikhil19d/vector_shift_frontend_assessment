import { Input, Label } from "./components/inputs"
import { useStore } from "./store"
import { shallow } from "zustand/shallow"

const selector = (state) => ({
  canvasSettings: state.canvasSettings,
  setCanvasSettings: state.setCanvasSettings
})

export const CanvasSettings = () => {
  const { canvasSettings, setCanvasSettings } = useStore(selector, shallow)
  const { dotSize, dotSpace, dotOpacity, dotColor } = canvasSettings
  return (
    <div id="setting" className='invisible cursor-pointer flex flex-col gap-4 absolute top-20 right-3 w-48 z-10 p-2.5 bg-canvas border border-borderFill rounded-xl'>
      <div className='font-bold text-sm text-textSecondary'>CANVAS</div>
      <div className="cursor-pointer flex flex-col gap-2">
        <Label>
          Dot Size:
          <Input type="range" min={1} max={4}
            value={dotSize}
            className="cursor-pointer"
            onChange={(e) => setCanvasSettings('dotSize', Number(e.target.value))} />
        </Label>
        <Label>
          Dot Opacity:
          <Input type="range" min={0} max={1} step={0.1}
            value={dotOpacity}
            className="cursor-pointer"
            onChange={(e) => {
              setCanvasSettings('dotOpacity', Number(e.target.value))
            }} />
        </Label>
        <Label>
          Dot Spacing:
          <Input type="range" min={1} max={100} step={1}
            value={dotSpace}
            className="cursor-pointer"
            onChange={(e) => setCanvasSettings('dotSpace', Number(e.target.value))} />
        </Label>
        <div className="flex flex-col gap-1">
          <div className="text-xs text-textSecondary normal">Dot Color:</div>
          <div className="flex gap-2.5">
            {
              ["#d4d4d8", "#a1a1aa", "#93c5fd", "#fca5a5"].map((color) =>
              (<div
                key={color}
                className={`h-4 w-4 rounded-full hover:scale-125 ${dotColor === color && "ring-1 ring-offset-1 ring-textPrimary"}`}
                style={{
                  background: color
                }}
                onClick={() => setCanvasSettings('dotColor', color)}
              ></div>)
              )}
          </div>
        </div>
      </div>
    </div>
  )
}
