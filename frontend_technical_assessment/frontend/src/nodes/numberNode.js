import { createNode } from './NodeFactory';

const numberNodeConfig = {
  label: 'Number',
  inputs: [{ id: 'value1' }, { id: 'value2' }],
  outputs: [{ id: 'result' }],
  nodeColor: '#009688',
  content: <span style={{ color: '#00796b' }}>🔢 Calculator</span>,
};

export const NumberNode = createNode(numberNodeConfig);