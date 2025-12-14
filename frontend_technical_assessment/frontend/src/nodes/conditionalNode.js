import { createNode } from './NodeFactory';

const conditionalNodeConfig = {
  label: 'Conditional',
  inputs: [{ id: 'condition' }, { id: 'trueValue' }, { id: 'falseValue' }],
  outputs: [{ id: 'output' }],
  nodeColor: '#ab47bc',
  content: <span style={{ color: '#8e24aa' }}>❓ If/Else</span>,
};

export const ConditionalNode = createNode(conditionalNodeConfig);