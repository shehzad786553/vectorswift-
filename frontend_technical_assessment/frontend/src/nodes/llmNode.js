import { createNode } from './NodeFactory';

const llmNodeConfig = {
  label: 'LLM',
  inputs: [
    { id: 'system' },
    { id: 'prompt' },
  ],
  outputs: [{ id: 'response' }],
  nodeColor: '#ff9800',
  content: <span style={{ color: '#f57c00' }}>🤖 AI Model</span>,
};

export const LLMNode = createNode(llmNodeConfig);