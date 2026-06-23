'use client'

import '@xyflow/react/dist/style.css'

import { useCallback, useMemo, useState, useRef, createContext, useContext, useEffect } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  type NodeProps,
  type Node,
  type Edge,
} from '@xyflow/react'
import Link from 'next/link'
import { getLayoutedElements, getLineageSet, type FlowNodeData } from '@/lib/stammbaum-flow'
import { hubSummaries } from '@/lib/stammbaum'

// ─── Brand colors ─────────────────────────────────────────────
const C = {
  strain:       '#22c55e',
  hub:          '#f97316',
  intermediate: '#c9a94a',
  landrace:     '#6b7280',
  ruderalis:    '#60a5fa',
  gold:         '#E0B23A',
  bg:           '#0d0d0d',
}

const TYPE_LABEL: Record<string, string> = {
  strain:       'Straight Autos Sorte',
  hub:          'Genetik-Hub',
  intermediate: 'Elternlinie',
  landrace:     'Landrace',
}

const MemberContext = createContext(false)

// ─── Custom Node: SA Strain ───────────────────────────────────
function StrainNode({ data, selected }: NodeProps) {
  const d = data as FlowNodeData
  const isMember = useContext(MemberContext)
  const isLocked = d.tier === 'member' && !isMember
  return (
    <div
      style={{
        background: selected ? '#1a1200' : '#0f0f0f',
        border: `2px solid ${selected ? C.gold : C.strain}`,
        borderRadius: 10,
        padding: '6px 10px',
        minWidth: 120,
        maxWidth: 138,
        textAlign: 'center',
        boxShadow: selected
          ? '0 0 18px rgba(224,178,58,0.5)'
          : `0 0 6px rgba(34,197,94,0.15)`,
        cursor: 'pointer',
        userSelect: 'none',
        position: 'relative',
      }}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0, pointerEvents: 'none' }} />
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0, pointerEvents: 'none' }} />
      {d.uncertain && (
        <div style={{ fontSize: 7.5, color: '#f97316', marginBottom: 2, fontWeight: 700 }}>
          ⚠ teilw. dok.
        </div>
      )}
      <div
        style={{
          color: selected ? C.gold : C.strain,
          fontWeight: 900,
          fontSize: 10.5,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          lineHeight: 1.3,
        }}
      >
        {d.label}
        {isLocked && <span style={{ fontSize: 8, marginLeft: 3, opacity: 0.85 }}>🔒</span>}
      </div>
      {d.sublabel && (
        <div style={{ color: 'rgba(255,255,255,0.42)', fontSize: 8.5, marginTop: 2 }}>
          {d.sublabel}
        </div>
      )}
      <div
        style={{
          marginTop: 4,
          fontSize: 7.5,
          color: selected ? C.gold : 'rgba(34,197,94,0.7)',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        🌿 Auto
      </div>
    </div>
  )
}

// ─── Custom Node: Genetic Hub ─────────────────────────────────
function HubNode({ data, selected }: NodeProps) {
  const d = data as FlowNodeData
  return (
    <div
      style={{
        background: selected ? '#1a0a00' : '#0e0e0e',
        border: `2px solid ${selected ? C.gold : C.hub}`,
        borderRadius: 8,
        padding: '6px 10px',
        minWidth: 118,
        maxWidth: 136,
        textAlign: 'center',
        boxShadow: selected ? '0 0 16px rgba(224,178,58,0.4)' : `0 0 6px rgba(249,115,22,0.1)`,
        cursor: 'default',
        userSelect: 'none',
      }}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0, pointerEvents: 'none' }} />
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0, pointerEvents: 'none' }} />
      <div
        style={{
          fontSize: 7.5,
          color: C.hub,
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 2,
        }}
      >
        ★ Hub
      </div>
      <div style={{ color: '#ddd', fontWeight: 800, fontSize: 10, lineHeight: 1.3 }}>
        {d.label}
      </div>
      {d.sublabel && (
        <div style={{ color: 'rgba(255,255,255,0.38)', fontSize: 8, marginTop: 1.5 }}>
          {d.sublabel}
        </div>
      )}
    </div>
  )
}

// ─── Custom Node: Intermediate Parent ────────────────────────
function IntermediateNode({ data, selected }: NodeProps) {
  const d = data as FlowNodeData
  return (
    <div
      style={{
        background: '#0c0c0c',
        border: `1.5px solid ${selected ? C.gold : 'rgba(201,169,74,0.35)'}`,
        borderRadius: 7,
        padding: '5px 9px',
        minWidth: 106,
        maxWidth: 124,
        textAlign: 'center',
        opacity: 0.9,
        cursor: 'default',
        userSelect: 'none',
      }}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0, pointerEvents: 'none' }} />
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0, pointerEvents: 'none' }} />
      {d.uncertain && (
        <div style={{ fontSize: 7.5, color: '#f97316', marginBottom: 1, fontWeight: 700 }}>⚠</div>
      )}
      <div style={{ color: C.intermediate, fontWeight: 700, fontSize: 9.5, lineHeight: 1.3 }}>
        {d.label}
      </div>
      {d.sublabel && (
        <div style={{ color: 'rgba(255,255,255,0.33)', fontSize: 8, marginTop: 1 }}>
          {d.sublabel}
        </div>
      )}
    </div>
  )
}

// ─── Custom Node: Landrace Root ───────────────────────────────
function LandraceNode({ data, selected }: NodeProps) {
  const d = data as FlowNodeData
  return (
    <div
      style={{
        background: '#0a0a0a',
        border: `1.5px solid ${selected ? C.gold : 'rgba(107,114,128,0.4)'}`,
        borderRadius: 6,
        padding: '5px 8px',
        minWidth: 106,
        maxWidth: 124,
        textAlign: 'center',
        opacity: 0.78,
        cursor: 'default',
        userSelect: 'none',
      }}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0, pointerEvents: 'none' }} />
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0, pointerEvents: 'none' }} />
      <div
        style={{
          fontSize: 7,
          color: C.landrace,
          fontWeight: 700,
          marginBottom: 1,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Landrace
      </div>
      <div style={{ color: '#9ca3af', fontWeight: 600, fontSize: 9.5, lineHeight: 1.3 }}>
        {d.label}
      </div>
      {d.sublabel && (
        <div style={{ color: 'rgba(255,255,255,0.28)', fontSize: 7.5, marginTop: 1 }}>
          {d.sublabel}
        </div>
      )}
    </div>
  )
}

const nodeTypes = {
  strain:       StrainNode,
  hub:          HubNode,
  intermediate: IntermediateNode,
  landrace:     LandraceNode,
}

// ─── Stammbaum Graph (React Flow) ────────────────────────────
function StammbaumGraph({
  onSelect,
}: {
  onSelect: (nodeId: string | null, data: FlowNodeData | null) => void
}) {
  const { nodes: initNodes, edges: initEdges } = useMemo(() => getLayoutedElements(), [])
  const [nodes, , onNodesChange] = useNodesState(initNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initEdges)
  const selectedId = useRef<string | null>(null)

  const applyHighlight = useCallback(
    (nodeId: string | null, edgeList: Edge[]) => {
      if (!nodeId) {
        setEdges(eds =>
          eds.map(e => ({
            ...e,
            style: { ...e.style, opacity: 0.45, strokeWidth: 1.5 },
          })),
        )
        return
      }
      const { edgeSet } = getLineageSet(nodeId, edgeList)
      setEdges(eds =>
        eds.map(e => ({
          ...e,
          style: {
            ...e.style,
            opacity: edgeSet.has(e.id) ? 0.9 : 0.07,
            strokeWidth: edgeSet.has(e.id) ? 2.5 : 1.2,
          },
        })),
      )
    },
    [setEdges],
  )

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (selectedId.current === node.id) {
        selectedId.current = null
        onSelect(null, null)
        applyHighlight(null, edges)
      } else {
        selectedId.current = node.id
        onSelect(node.id, node.data as FlowNodeData)
        applyHighlight(node.id, edges)
      }
    },
    [edges, onSelect, applyHighlight],
  )

  const onPaneClick = useCallback(() => {
    selectedId.current = null
    onSelect(null, null)
    applyHighlight(null, edges)
  }, [edges, onSelect, applyHighlight])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      nodeTypes={nodeTypes}
      onNodeClick={onNodeClick}
      onPaneClick={onPaneClick}
      fitView
      fitViewOptions={{ padding: 0.12 }}
      minZoom={0.08}
      maxZoom={2.5}
      style={{ background: C.bg }}
      proOptions={{ hideAttribution: false }}
    >
      <Background
        color="rgba(224,178,58,0.06)"
        gap={32}
        size={1}
        variant={BackgroundVariant.Dots}
      />
      <Controls
        showInteractive={false}
        style={{
          background: '#111',
          border: '1px solid #2a2a2a',
          borderRadius: 8,
          boxShadow: '0 4px 16px rgba(0,0,0,0.6)',
        }}
      />
      <MiniMap
        nodeColor={n => C[(n.data as FlowNodeData)?.nodeType as keyof typeof C] ?? '#888'}
        maskColor="rgba(0,0,0,0.85)"
        style={{
          background: '#111',
          border: '1px solid #1e1e1e',
          borderRadius: 8,
        }}
      />
    </ReactFlow>
  )
}

// ─── Info Panel (below graph) ─────────────────────────────────
function InfoPanel({ nodeData }: { nodeData: { id: string; data: FlowNodeData } | null }) {
  const isMember = useContext(MemberContext)
  if (!nodeData) return null
  const { data } = nodeData
  const color = C[data.nodeType as keyof typeof C] ?? '#888'
  const isLocked = data.tier === 'member' && !isMember
  return (
    <div
      className="mt-4 rounded-xl p-4"
      style={{ background: '#111', border: `1px solid ${color}40` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
            <span className="text-xs uppercase tracking-widest font-bold" style={{ color: '#888' }}>
              {TYPE_LABEL[data.nodeType] ?? data.nodeType}
            </span>
            {data.uncertain && (
              <span
                className="text-xs px-2 py-0.5 rounded font-bold"
                style={{ background: 'rgba(249,115,22,0.15)', color: '#f97316', border: '1px solid rgba(249,115,22,0.3)' }}
              >
                ⚠ Teilweise dokumentiert
              </span>
            )}
          </div>
          <div className="font-black text-lg text-white">
            {data.label}
            {data.sublabel && (
              <span className="text-gray-400 font-normal text-base ml-2">{data.sublabel}</span>
            )}
          </div>
          {!isLocked && (
            <p className="text-xs text-gray-500 mt-1">
              Klicke auf einen anderen Knoten oder in die Fläche, um die Auswahl aufzuheben.
            </p>
          )}
        </div>
        {!isLocked && data.slug && (
          <Link
            href={`/strains/${data.slug}`}
            className="flex-shrink-0 px-4 py-2 rounded-lg font-black text-xs uppercase tracking-wider"
            style={{ background: C.gold, color: '#000' }}
          >
            Zur Sorte →
          </Link>
        )}
        {isLocked && (
          <span className="flex-shrink-0 text-xl" aria-hidden="true">🔒</span>
        )}
      </div>
      {isLocked && (
        <>
          <div style={{ position: 'relative', marginTop: 12, borderRadius: 8, overflow: 'hidden' }}>
            <div
              style={{
                filter: 'blur(4px)',
                userSelect: 'none',
                pointerEvents: 'none',
                padding: '10px 12px',
                background: '#0a0a0a',
                borderRadius: 8,
              }}
            >
              <p className="text-xs text-gray-400">Abstammungslinie · Phänotyp-Selektion · THC/Terpen-Profil</p>
              <p className="text-xs text-gray-500 mt-1">Blütezeit · Ertrag · Züchtungsnotizen · Breeding-History</p>
            </div>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,0,0,0.35)',
                borderRadius: 8,
              }}
            >
              <span style={{ fontSize: 20 }}>🔒</span>
            </div>
          </div>
          <div
            className="mt-3 p-3 rounded-lg text-center"
            style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.25)' }}
          >
            <p className="text-xs mb-2" style={{ color: '#aaa' }}>
              Mitglied werden, um die volle Genetik zu sehen
            </p>
            <Link
              href="/membership"
              className="inline-block px-4 py-2 rounded-lg font-black text-xs uppercase tracking-wider"
              style={{ background: '#E0B23A', color: '#000' }}
            >
              Jetzt Mitglied werden →
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

// ─── Hub Cards View ───────────────────────────────────────────
function HubCardsView() {
  return (
    <div>
      <p className="text-sm text-gray-400 mb-6 max-w-2xl">
        Diese sechs genetischen Hubs sind die Vorfahren fast aller 17 Straight Autos Stämme.
        Klicke einen Hub, um zu sehen, welche Sorten daraus entstammen.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {hubSummaries.map(hub => (
          <div
            key={hub.id}
            className="rounded-2xl p-5"
            style={{ background: '#111', border: `1px solid ${hub.color}30` }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{hub.emoji}</span>
              <div>
                <div className="font-black text-sm uppercase tracking-wider" style={{ color: hub.color }}>
                  {hub.label}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{hub.desc}</div>
              </div>
            </div>
            <div className="text-xs text-gray-600 uppercase tracking-widest font-bold mb-2">
              {hub.strains.length} Sorten im Sortiment
            </div>
            <div className="flex flex-wrap gap-2">
              {hub.strainLabels.map((label, i) => (
                <Link
                  key={hub.strains[i]}
                  href={`/strains/${hub.strains[i]}`}
                  className="text-xs px-2 py-1 rounded-lg font-bold transition-colors hover:text-black"
                  style={{ background: `${hub.color}18`, color: hub.color, border: `1px solid ${hub.color}40` }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-6 rounded-xl p-4 flex gap-3 items-start"
        style={{ background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.3)' }}
      >
        <span className="text-xl">🌱</span>
        <div>
          <div className="font-black text-sm uppercase tracking-wider mb-1" style={{ color: '#60a5fa' }}>
            Ruderalis: Das Auto-Gen
          </div>
          <p className="text-xs text-gray-400">
            Alle 17 Straight Autos Sorten tragen{' '}
            <strong style={{ color: '#60a5fa' }}>Cannabis Ruderalis</strong> Genetik aus Sibirien.
            Ruderalis verleiht die lichtunabhängige Autoflower-Eigenschaft. Im Stammbaum ist
            Ruderalis als gemeinsamer Nenner aller Sorten separat ausgewiesen.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Main Client Component ────────────────────────────────────
export default function StammbaumClient() {
  const [activeTab, setActiveTab] = useState<'hubs' | 'tree'>('hubs')
  const [selectedNode, setSelectedNode] = useState<{ id: string; data: FlowNodeData } | null>(null)
  const [isMember, setIsMember] = useState(false)

  useEffect(() => {
    try {
      setIsMember(localStorage.getItem('sa_member') === 'true')
    } catch {}
  }, [])

  const handleSelect = useCallback((nodeId: string | null, data: FlowNodeData | null) => {
    setSelectedNode(nodeId && data ? { id: nodeId, data } : null)
  }, [])

  return (
    <MemberContext.Provider value={isMember}>
    <div>
      {/* Tab switcher */}
      <div className="flex gap-3 mb-8">
        {(['hubs', 'tree'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-5 py-2.5 rounded-lg font-black uppercase text-sm tracking-wider transition-all"
            style={
              activeTab === tab
                ? { background: '#E0B23A', color: '#000' }
                : { background: '#161616', border: '1px solid #2a2a2a', color: '#888' }
            }
          >
            {tab === 'hubs' ? '⭐ Genetik-Hubs' : '🌿 Stammbaum'}
          </button>
        ))}
      </div>

      {/* Hub Cards View */}
      {activeTab === 'hubs' && <HubCardsView />}

      {/* React Flow Graph View */}
      {activeTab === 'tree' && (
        <div>
          {/* Hint */}
          <p className="text-xs text-gray-500 mb-3">
            Ziehen zum Navigieren · Scrollen/Pinch zum Zoomen · Knoten anklicken für Abstammung
          </p>

          {/* Graph canvas — explicit height required by React Flow */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              height: 560,
              border: '1px solid #1e1e1e',
              background: C.bg,
            }}
          >
            <StammbaumGraph onSelect={handleSelect} />
          </div>

          {/* Ruderalis note */}
          <div
            className="mt-3 px-4 py-3 rounded-xl flex items-center gap-3"
            style={{ background: 'rgba(96,165,250,0.06)', border: '1px solid rgba(96,165,250,0.25)' }}
          >
            <span style={{ color: '#60a5fa', fontSize: 16 }}>🌱</span>
            <p className="text-xs text-gray-400">
              <strong style={{ color: '#60a5fa' }}>Cannabis Ruderalis</strong> (Sibirien) ist
              Autoflower-Träger aller 17 Sorten und zur Übersichtlichkeit nicht einzeln im
              Graphen dargestellt.
            </p>
          </div>

          {/* Node info panel */}
          <InfoPanel nodeData={selectedNode} />

          {/* Legend */}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {[
              { color: C.strain,       label: 'Straight Autos Sorte (klickbar)' },
              { color: C.hub,          label: 'Genetik-Hub' },
              { color: C.intermediate, label: 'Elternlinie' },
              { color: C.landrace,     label: 'Landrace / Urform' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: l.color }} />
                <span className="text-xs text-gray-400">{l.label}</span>
              </div>
            ))}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-500" style={{ borderBottom: '1px dashed #f97316' }}>- - -</span>
              <span className="text-xs text-gray-400">Gestrichelt = ⚠ teilw. dokumentiert</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span style={{ fontSize: 10, lineHeight: 1 }}>🔒</span>
              <span className="text-xs text-gray-400">🔒 = Mitglieder-Inhalt</span>
            </div>
          </div>
        </div>
      )}
    </div>
    </MemberContext.Provider>
  )
}
