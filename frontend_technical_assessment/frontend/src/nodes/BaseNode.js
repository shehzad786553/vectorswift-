import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({ id, data, config }) => {
  const {
    label,
    inputs = [],
    outputs = [],
    content,
    nodeColor = '#667eea',
  } = config;

  return (
    <div className="base-node" style={{ borderColor: nodeColor }}>
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={input.id}
          className="node-handle node-handle-input"
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: nodeColor,
          }}
        />
      ))}

      {/* Node Header */}
      <div className="node-header" style={{ background: nodeColor }}>
        <span className="node-label">{label}</span>
      </div>

      {/* Node Content */}
      {content && (
        <div className="node-content">
          {content}
        </div>
      )}

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={output.id}
          className="node-handle node-handle-output"
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: nodeColor,
          }}
        />
      ))}
    </div>
  );
};