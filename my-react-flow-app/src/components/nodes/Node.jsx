export default function Node({ lane }) {
    console.log("lane:",lane)
  return {
    id: lane.id,
    type: 'swimlane',
    data: { label: '' },
    position: { x: 200, y: lane.idx * 200 },
    style: {
      width: 3000,
      height: 180,
      backgroundColor: lane.color,
      border: '2px solid #ccc',
      opacity: 0.4,
    },
    draggable: false,
    selectable: false,
  };
}
