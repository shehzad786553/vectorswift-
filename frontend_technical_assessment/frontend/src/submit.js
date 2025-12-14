// submit.js
import { useStore } from './store';

export const SubmitButton = () => {
    const { nodes, edges } = useStore(state => ({
        nodes: state.nodes,
        edges: state.edges
    }));

    const handleSubmit = () => {
        console.log('Nodes:', nodes);
        console.log('Edges:', edges);
        alert('Pipeline submitted! Check console for details.');
    };

    return (
        <button 
            className="submit-button"
            onClick={handleSubmit}
        >
            Submit Pipeline
        </button>
    );
};
