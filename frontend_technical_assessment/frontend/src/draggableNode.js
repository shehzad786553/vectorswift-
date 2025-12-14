import './draggableNode.css';

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`draggable-node draggable-node-${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      draggable={true}
      style={{ cursor: 'grab' }}
    >
      <span className="node-icon">{getNodeIcon(type)}</span>
      <span className="node-label">{label}</span>
    </div>
  );
};

const getNodeIcon = (type) => {
  const icons = {
    customInput: '📥',
    llm: '🤖',
    customOutput: '📤',
    text: '📝',
    image: '📷',
    number: '🔢',
    api: '🌐',
    conditional: '❓',
    transform: '🔄',
  };
  return icons[type] || '📦';
};
  