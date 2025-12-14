import { createNode } from './NodeFactory';

const apiNodeConfig = {
  label: 'API Call',
  inputs: [{ id: 'endpoint' }, { id: 'data' }],
  outputs: [{ id: 'response' }],
  nodeColor: '#fbc02d',
  content: <span style={{ color: '#f9a825' }}>🌐 API Request</span>,
};

export const APINode = createNode(apiNodeConfig);