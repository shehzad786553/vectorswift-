import { createNode } from './NodeFactory';

const imageNodeConfig = {
  label: 'Image',
  inputs: [{ id: 'url' }],
  outputs: [{ id: 'image' }],
  nodeColor: '#e91e63',
  content: <span style={{ color: '#c2185b' }}>📷 Image Processor</span>,
};

export const ImageNode = createNode(imageNodeConfig);