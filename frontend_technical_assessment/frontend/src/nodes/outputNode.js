import { createNode } from './NodeFactory';

const outputNodeConfig = {
  label: 'Output',
  inputs: [{ id: 'value' }],
  nodeColor: '#9c27b0',
  content: <span style={{ color: '#7b1fa2' }}>📤 Data Output</span>,
};

export const OutputNode = createNode(outputNodeConfig);
