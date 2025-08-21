export const getNodeStyle = (type) => {
  switch (type) {
    case 'decision':
      return { background: '#ffe4b5', border: '2px solid #ffa500', shape: 'diamond' };
    case 'predefined-process':
      return { background: '#d0f0c0', border: 'double 3px #2e7d32', shape: 'rect' };
    default:
      return { background: '#add8e6', border: '2px solid #1976d2', shape: 'rect' };
  }
};
