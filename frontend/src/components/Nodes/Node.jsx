import React, { useEffect, useMemo, useState } from 'react';
import {
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import BaseNode from './BaseNode';

const THRESHOLD_LIMIT = 80;

const SensorIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l2.5-6 4 12 2.5-6H21" />
  </svg>
);

const StorageIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
    <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
  </svg>
);

const RuleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M7 12h10M10 17h4" />
  </svg>
);

const AlertIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .53-.21 1.04-.59 1.41L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9"
    />
  </svg>
);

function SensorStreamNode({ data }) {
  return (
    <BaseNode
      title="Sensor Stream"
      subtitle="Device Telemetry"
      icon={<SensorIcon />}
      iconClass="bg-blue-50 text-blue-600"
      hasOutput
      activeOutput
    >
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Reading</span>
        <span className="font-mono font-semibold tabular-nums text-slate-900">
          {data.temp.toFixed(1)} °C
        </span>
      </div>
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Throughput</span>
        <span className="font-mono tabular-nums text-slate-700">1,240 msg/s</span>
      </div>
    </BaseNode>
  );
}

function StorageSinkNode() {
  return (
    <BaseNode
      title="Metrics Store"
      subtitle="Time-Series Archive"
      icon={<StorageIcon />}
      iconClass="bg-indigo-50 text-indigo-600"
      hasInput
      activeInput
    >
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Retention</span>
        <span className="font-mono tabular-nums text-slate-700">90 days</span>
      </div>
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Status</span>
        <span className="text-[11px] font-medium text-emerald-700">Ingesting</span>
      </div>
    </BaseNode>
  );
}

function RuleEvaluatorNode({ data }) {
  const alerted = data.temp > data.threshold;

  return (
    <BaseNode
      title="Threshold Rule"
      subtitle="Condition Filter"
      icon={<RuleIcon />}
      iconClass={alerted ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-700'}
      hasInput
      hasOutput
      activeInput
      activeOutput={alerted}
      highlighted={alerted}
      highlightClass="border-amber-300/90"
    >
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Condition</span>
        <span className="font-mono tabular-nums text-slate-800">
          &gt; {data.threshold.toFixed(1)} °C
        </span>
      </div>
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">State</span>
        <span
          className={`text-[11px] font-medium ${
            alerted ? 'text-amber-700' : 'text-slate-600'
          }`}
        >
          {alerted ? 'Triggered' : 'Normal'}
        </span>
      </div>
    </BaseNode>
  );
}

function AlertActionNode({ data }) {
  const alerted = data.temp > data.threshold;

  return (
    <BaseNode
      title="Alert Webhook"
      subtitle="Notification Action"
      icon={<AlertIcon />}
      iconClass={alerted ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-600'}
      hasInput
      activeInput={alerted}
      highlighted={alerted}
      highlightClass="border-rose-300/90"
    >
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Channel</span>
        <span className="font-medium text-slate-800">Ops Dispatch</span>
      </div>
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">Delivery</span>
        <span
          className={`text-[11px] font-medium ${
            alerted ? 'text-rose-700' : 'text-slate-500'
          }`}
        >
          {alerted ? 'Dispatched' : 'Standby'}
        </span>
      </div>
    </BaseNode>
  );
}

const INITIAL_EDGES = [
  {
    id: 'edge-sensor-storage',
    source: 'sensor-source',
    target: 'storage-sink',
    type: 'default',
    animated: true,
    style: { stroke: '#3b82f6', strokeWidth: 1.75 },
  },
  {
    id: 'edge-sensor-rule',
    source: 'sensor-source',
    target: 'rule-evaluator',
    type: 'default',
    animated: true,
    style: { stroke: '#3b82f6', strokeWidth: 1.75 },
  },
  {
    id: 'edge-rule-alert',
    source: 'rule-evaluator',
    target: 'alert-action',
    type: 'default',
    animated: false,
    style: { stroke: '#cbd5e1', strokeWidth: 1.5, strokeDasharray: '5 5' },
  },
];

const INITIAL_NODES = [
  {
    id: 'sensor-source',
    type: 'sensor',
    position: { x: 10, y: 112 },
    data: { temp: 78.6, threshold: THRESHOLD_LIMIT },
  },
  {
    id: 'storage-sink',
    type: 'storage',
    position: { x: 290, y: 18 },
    data: { temp: 78.6, threshold: THRESHOLD_LIMIT },
  },
  {
    id: 'rule-evaluator',
    type: 'rule',
    position: { x: 290, y: 204 },
    data: { temp: 78.6, threshold: THRESHOLD_LIMIT },
  },
  {
    id: 'alert-action',
    type: 'action',
    position: { x: 565, y: 204 },
    data: { temp: 78.6, threshold: THRESHOLD_LIMIT },
  },
];

export function Node() {
  const [temp, setTemp] = useState(78.6);
  const alerted = temp > THRESHOLD_LIMIT;

  useEffect(() => {
    const timer = setInterval(() => {
      setTemp((prev) => {
        const delta = (Math.random() - 0.48) * 3.2;
        return Number(Math.max(72, Math.min(86, prev + delta)).toFixed(1));
      });
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const nodeTypes = useMemo(
    () => ({
      sensor: SensorStreamNode,
      storage: StorageSinkNode,
      rule: RuleEvaluatorNode,
      action: AlertActionNode,
    }),
    []
  );

  const [nodes, setNodes] = useNodesState(INITIAL_NODES);
  const [edges, setEdges] = useEdgesState(INITIAL_EDGES);

  useEffect(() => {
    setNodes((curr) =>
      curr.map((n) => ({
        ...n,
        data: { ...n.data, temp, threshold: THRESHOLD_LIMIT },
      }))
    );

    setEdges((curr) =>
      curr.map((edge) => {
        if (edge.id !== 'edge-rule-alert') return edge;
        return {
          ...edge,
          animated: alerted,
          style: alerted
            ? { stroke: '#e11d48', strokeWidth: 1.75 }
            : { stroke: '#cbd5e1', strokeWidth: 1.5, strokeDasharray: '5 5' },
        };
      })
    );
  }, [temp, alerted, setNodes, setEdges]);

  return (
    <div className="h-[360px] lg:h-[400px] w-full pointer-events-none select-none">
      <ReactFlow
        colorMode="light"
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.1 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
        style={{ backgroundColor: 'transparent' }}
      />
    </div>
  );
}
