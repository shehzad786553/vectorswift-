import { createNode } from './NodeFactory';

const transformNodeConfig = {
  label: 'Transform',
  inputs: [{ id: 'input' }],
  outputs: [{ id: 'output' }],
  nodeColor: '#8e24aa',
  content: <span style={{ color: '#6a1b9a' }}>🔄 Transform Data</span>,
};

export const TransformNode = createNode(transformNodeConfig);