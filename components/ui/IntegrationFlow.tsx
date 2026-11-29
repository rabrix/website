'use client';

import React from 'react';
import { ReactFlow, Handle, Position, type Node, type Edge, type NodeProps } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CalendarCheck, FileText, Globe, MessageCircle, PhoneCall, Repeat } from 'lucide-react';
import { sources, destinations, type Integration } from '@/lib/integrations';

const ROW = 64;
const COL_W = 210;
const HUB_W = 250;
const GAP = 130;

type AppData = Integration & { side: 'in' | 'out' };

const AppNode = ({ data }: NodeProps<Node<AppData>>) => (
  <div
    className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2 shadow-[0_1px_2px_rgba(120,90,40,0.08)]"
    style={{ width: COL_W }}
  >
    {data.side === 'out' && <Handle type="target" position={Position.Left} className="!opacity-0" />}
    <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg p-0.5">
      {data.icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={data.icon} alt={`${data.name} logo`} className="h-full w-full object-contain" />
      ) : (
        <Globe className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden />
      )}
    </span>
    <div className="min-w-0">
      <p className="truncate text-[13px] font-semibold text-ink">{data.name}</p>
      <p className="truncate text-[11px] text-mute">{data.note}</p>
    </div>
    {data.side === 'in' && <Handle type="source" position={Position.Right} className="!opacity-0" />}
  </div>
);

const hubItems = [
  { icon: MessageCircle, label: 'WhatsApp qualification' },
  { icon: PhoneCall, label: 'Natural-voice calls' },
  { icon: Repeat, label: '7–9 follow-ups, date callbacks' },
  { icon: CalendarCheck, label: 'Meeting booking' },
  { icon: FileText, label: 'Lead brief to the agent' },
];

const HubNode = () => (
  <div className="rounded-2xl bg-accent-ink p-5 text-white shadow-[0_24px_48px_-20px_rgba(8,145,178,0.6)]" style={{ width: HUB_W }}>
    <Handle type="target" position={Position.Left} className="!opacity-0" />
    <p className="text-[22px] font-semibold tracking-[-0.03em]">Rabrix</p>
    <ul className="mt-4 space-y-2.5 text-[13px] text-white/90">
      {hubItems.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0 text-white/70" strokeWidth={1.75} aria-hidden />
          {label}
        </li>
      ))}
    </ul>
    <Handle type="source" position={Position.Right} className="!opacity-0" />
  </div>
);

const nodeTypes = { app: AppNode, hub: HubNode };

const height = Math.max(sources.length, destinations.length) * ROW;
const column = (items: Integration[], x: number, side: 'in' | 'out'): Node<AppData>[] => {
  const offset = (height - items.length * ROW) / 2;
  return items.map((it, i) => ({ id: `${side}-${i}`, type: 'app', position: { x, y: offset + i * ROW }, data: { ...it, side } }));
};

const nodes: Node[] = [
  ...column(sources, 0, 'in'),
  { id: 'hub', type: 'hub', position: { x: COL_W + GAP, y: height / 2 - 115 }, data: {} },
  ...column(destinations, COL_W + GAP + HUB_W + GAP, 'out'),
];

const edgeStyle = { stroke: '#0891b2', strokeOpacity: 0.45, strokeWidth: 1.25 };
const edges: Edge[] = [
  ...sources.map((_, i) => ({ id: `e-in-${i}`, source: `in-${i}`, target: 'hub', animated: true, style: edgeStyle })),
  ...destinations.map((_, i) => ({ id: `e-out-${i}`, source: 'hub', target: `out-${i}`, animated: true, style: edgeStyle })),
];

export const IntegrationFlow: React.FC = () => (
  <div
    className="h-[560px] w-full"
    role="img"
    aria-label="Diagram: lead sources flow into Rabrix, which books meetings into calendars and syncs CRMs"
  >
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.04 }}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      panOnDrag={false}
      zoomOnScroll={false}
      zoomOnPinch={false}
      zoomOnDoubleClick={false}
      preventScrolling={false}
      // MIT-licensed; attribution hidden for a static marketing diagram
      proOptions={{ hideAttribution: true }}
      style={{ background: 'transparent' }}
    />
  </div>
);
