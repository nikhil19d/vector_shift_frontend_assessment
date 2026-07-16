
export const Button = ({ children, ...props }) => {
  return (
    <button
      type="button"
      className="cursor-pointer p-3 border border-borderFill bg-surface rounded-lg text-textPrimary flex justify-center items-center hover:bg-canvasDot"
      {...props}>
      {children}
    </button >
  )
}
