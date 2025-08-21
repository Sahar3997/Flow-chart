import React, { useMemo, useEffect } from "react";
import {
  ReactFlow,
  Controls,
  MiniMap,
  Background,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
// import { steps } from '../data/Steps';
import { getNodeStyle } from "../utils/styles";
import Node from "./nodes/Node";
import LabelNode from "./nodes/LabelNode";
import NodeProcess from "./NodeProcess";

const steps = [
  {
    order: 1,
    group: "رئيس وحدة المشتريات",
    content: "مراجعة الاتفاقيات السابقة ...",
    type: "process",
  },
  {
    order: 2,
    group: "أخصائي المشتريات",
    content: "إعداد جدول المقارنة ...",
    model: "نموذج معتمد",
    type: "predefined-process",
  },
];
export default function Flowchart() {
  const groups = [...new Set(steps.map((s) => s.group.trim()))];
  const swimlanes = groups.map((group, idx) => ({
    id: `swimlane-${idx + 1}`,
    title: group,
    color: idx % 3 === 0 ? "#e3f2fd" : idx % 3 === 1 ? "#f3e5f5" : "#e8f5e9",
    idx: idx +1,
  }));

  const Nodes = useMemo(() => swimlanes.map((lane) => Node({ lane })), []);

  const LabelNodes = useMemo(
    
    () => swimlanes.map((lane) => LabelNode({ lane })),
    []
  );
console.log("Flowchart Label:",LabelNodes)
  const Nodesprocess = useMemo(() => {
    const nodes = [];
    const stepsByGroup = {};
    steps.forEach((step) => {
      const group = step.group.trim();
      if (!stepsByGroup[group]) stepsByGroup[group] = [];
      stepsByGroup[group].push(step);
    });

    swimlanes.forEach((lane) => {
      let xPos = 250;
      const groupSteps = stepsByGroup[lane.title] || [];
      groupSteps.sort((a, b) => a.order - b.order);

      groupSteps.forEach((step) => {
         console.log("Flowchart step:",step)
        nodes.push(NodeProcess(step, lane.idx, xPos));
         console.log("Flowchart NodeProcess:",NodeProcess(step, lane.idx, xPos))
        console.log("Flowchart step, lane.idx, xPos:",step, lane.idx, xPos)
        xPos += getNodeStyle(step.type).shape === "diamond" ? 250 : 300;
      console.log("Flowchart  xPos :",xPos)
      });
    });

    return nodes;
  }, []);

  const edges = useMemo(() => {
    const list = [];
    const stepMap = {};
    steps.forEach((s) => (stepMap[s.order] = s));

    steps.forEach((step) => {
      if (step.type === "decision") {
        if (step.yes_step)
          list.push({
            id: `edge-${step.order}-yes-${step.yes_step}`,
            source: step.order.toString(),
            target: step.yes_step.toString(),
            label: "نعم",
            type: "smoothstep",
            style: { stroke: "#4caf50", strokeWidth: 2 },
            labelStyle: { fill: "#4caf50", fontWeight: "bold" },
            markerEnd: { type: "arrowclosed", color: "#4caf50" },
          });
        if (step.no_step)
          list.push({
            id: `edge-${step.order}-no-${step.no_step}`,
            source: step.order.toString(),
            target: step.no_step.toString(),
            label: "لا",
            type: "smoothstep",
            style: { stroke: "#f44336", strokeWidth: 2 },
            labelStyle: { fill: "#f44336", fontWeight: "bold" },
            markerEnd: { type: "arrowclosed", color: "#f44336" },
          });
      } else {
        const nextStep = steps.find((s) => s.order === step.order + 1);
        if (nextStep)
          list.push({
            id: `edge-${step.order}-${nextStep.order}`,
            source: step.order.toString(),
            target: nextStep.order.toString(),
            type: "smoothstep",
            style: { stroke: "#333", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#333" },
          });
      }
    });

    return list;
  }, []);

  const allNodes = useMemo(
    () => [...LabelNodes, ...Nodes, ...Nodesprocess],
    [LabelNodes, Nodes, Nodesprocess]
  );
  
  const [nodes, setNodes, onNodesChange] = useNodesState(allNodes);

  const [edgesState, setEdges, onEdgesChange] = useEdgesState(edges);

  useEffect(() => setNodes(allNodes), [allNodes, setNodes]);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edgesState}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        nodesDraggable={true}
      >
        <Controls />
        <MiniMap />
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
    </div>
  );
}
