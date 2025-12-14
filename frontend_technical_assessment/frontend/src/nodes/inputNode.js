import { createNode } from './NodeFactory';

const inputNodeConfig = {
  label: 'Input',
  outputs: [{ id: 'value' }],
  nodeColor: '#2196f3',
  content: <span style={{ color: '#1976d2' }}>📥 Data Input</span>,
};

export const InputNode = createNode(inputNodeConfig);