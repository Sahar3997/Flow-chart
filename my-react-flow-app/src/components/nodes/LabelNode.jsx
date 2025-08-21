export default function LabelNode({ lane }) {
    console.log("labelNode:",lane)
  return {
    id: `label-${lane.id}`,
    type: 'swimlaneLabel',
    data: { label: lane.title },
    position: { x: 10, y: lane.idx * 200 + 70 },
    style: {
      width: 180,
      height: 40,
      backgroundColor: lane.color,
      border: '2px solid #ccc',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    draggable: false,
    selectable: false,
  };
}
