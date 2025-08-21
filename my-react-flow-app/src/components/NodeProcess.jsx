import { getNodeStyle } from '../utils/styles';

export default function NodeProcess(step, laneIdx, xPos) {
    console.log("nODEpROCESS:",step, laneIdx, xPos)
  const style = getNodeStyle(step.type);
  const isDiamond = style.shape === 'diamond';
   const y= (Math.random(Math.random()*10)+laneIdx )* 200 + 40;
    console.log("y:",y)
   const x= (Math.random(Math.random()*10000)+ xPos )
    console.log("x:",x)

  return {
    id: step.order.toString(),
    data: {
      label: (
        <div style={{ fontSize: '12px', transform: isDiamond ? 'rotate(-45deg)' : 'none' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
            {step.order}. {step.content}
          </div>
          {step.model && <div style={{ fontStyle: 'italic', marginTop: '5px' }}>{step.model}</div>}
        </div>
      ),
    },
    position: { x , y },
    style: {
      width: isDiamond ? 120 : 200,
      height: isDiamond ? 120 : 100,
      padding: 10,
      borderRadius: isDiamond ? 0 : 5,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      background: style.background,
      border: style.border,
      transform: isDiamond ? 'rotate(45deg)' : 'none',
      zIndex: 10,
    },
    draggable: true,
    parentNode: `swimlane-${laneIdx + 1}`,
    extent: 'parent',
    sourcePosition: 'right',
    targetPosition: 'left',
  };
}
