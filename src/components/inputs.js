export const Label = ({ children }) => {
  return (
    <label className="flex flex-col text-xs text-textSecondary normal gap-0.5 cursor-pointer">
      {children}
    </label>
  )
}

export const Input = ({ ...props }) => {
  return (
    <input
      className="py-1 px-2 text-textPrimary font-jetbrains bg-canvas border border-borderFill rounded-md"
      {...props}
    />
  )
}
