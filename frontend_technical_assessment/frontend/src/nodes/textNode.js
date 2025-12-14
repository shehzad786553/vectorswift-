import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import './textNode.css';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Extract variables from text ({{variableName}})
  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map(match => match[1]))];
    setVariables(uniqueVars);
  }, [text]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  // Calculate node width based on text length
  const calculateWidth = () => {
    const minWidth = 220;
    const maxWidth = 400;
    const charWidth = 8;
    const lines = text.split('\n');
    const longestLine = Math.max(...lines.map(line => line.length), 20);
    return Math.min(Math.max(minWidth, longestLine * charWidth), maxWidth);
  };

  return (
    <div 
      className="text-node"
      style={{ width: `${calculateWidth()}px` }}
    >
      {/* Dynamic Input Handles for Variables */}
      {variables.map((varName, index) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          className="node-handle variable-handle"
          style={{
            top: `${50 + (index * 30)}px`,
            background: '#4caf50',
          }}
          title={varName}
        >
          <span className="variable-label">{varName}</span>
        </Handle>
      ))}

      {/* Main Input Handle */}
      <Handle 
        type="target" 
        position={Position.Left} 
        id={`${id}-input`}
        className="node-handle"
        style={{ 
          top: '20px',
          background: '#4caf50' 
        }}
      />
      
      <div className="text-node-header">
        📝 Text
      </div>
      
      <div className="text-node-content">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleTextChange}
          placeholder="Enter text... Use {{variableName}} for dynamic inputs"
          className="text-node-input"
          rows={1}
        />
        
        {variables.length > 0 && (
          <div className="variables-info">
            <small>Variables: {variables.join(', ')}</small>
          </div>
        )}
      </div>

      {/* Output Handle */}
      <Handle 
        type="source" 
        position={Position.Right} 
        id={`${id}-output`}
        className="node-handle"
        style={{ background: '#4caf50' }}
      />
    </div>
  );
};