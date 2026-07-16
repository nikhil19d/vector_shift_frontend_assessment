// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType, label) => {
    const appData = { nodeType, label }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="cursor-grab text-sm font-semibold py-2.5 px-6 flex items-center rounded-md justify-center bg-accent hover:scale-105"
      onDragStart={(event) => onDragStart(event, type, label)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="text-accentForeground">{label}</span>
    </div>
  );
};

