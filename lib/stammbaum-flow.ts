import type { Node, Edge } from '@xyflow/react'
import { nodes as rawNodes, edges as rawEdges } from './stammbaum'

export type FlowNodeData = {
  label: string
  sublabel?: string
  nodeType: string
  slug?: string
  uncertain?: boolean
  tier: 'public' | 'member'
}

// Node size per type for dagre layout
const NODE_DIMS: Record<string, { w: number; h: number }> = {
  strain:       { w: 130, h: 64 },
  hub:          { w: 128, h: 56 },
  intermediate: { w: 116, h: 48 },
  landrace:     { w: 116, h: 48 },
  ruderalis:    { w: 180, h: 50 },
}

export function getLayoutedElements(): { nodes: Node<FlowNodeData>[]; edges: Edge[] } {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const dagre = require('@dagrejs/dagre') as typeof import('@dagrejs/dagre')

  const g = new dagre.graphlib.Graph()
  g.setDefaultEdgeLabel(() => ({}))
  g.setGraph({ rankdir: 'TB', ranksep: 80, nodesep: 24, marginx: 20, marginy: 20 })

  rawNodes
    .filter(n => n.id !== 'ruderalis')
    .forEach(n => {
      const { w, h } = NODE_DIMS[n.type] ?? { w: 116, h: 48 }
      g.setNode(n.id, { width: w, height: h })
    })

  // Deduplicate edges before adding to dagre to prevent duplicate-edge errors
  const seenEdges = new Set<string>()
  rawEdges
    .filter(e => e.to !== 'ruderalis' && e.from !== 'ruderalis')
    .forEach(e => {
      const key = `${e.from}:${e.to}`
      if (!seenEdges.has(key) && g.hasNode(e.from) && g.hasNode(e.to)) {
        seenEdges.add(key)
        g.setEdge(e.from, e.to)
      }
    })

  dagre.layout(g)

  const nodes: Node<FlowNodeData>[] = rawNodes
    .filter(n => n.id !== 'ruderalis')
    .map(n => {
      const pos = g.node(n.id) as { x: number; y: number } | undefined
      const { w, h } = NODE_DIMS[n.type] ?? { w: 116, h: 48 }
      return {
        id: n.id,
        type: n.type,
        position: { x: (pos?.x ?? 0) - w / 2, y: (pos?.y ?? 0) - h / 2 },
        data: {
          label: n.label,
          sublabel: n.sublabel,
          nodeType: n.type,
          slug: n.slug,
          uncertain: n.uncertain ?? false,
          tier: n.tier ?? 'public',
        },
      }
    })

  const edges: Edge[] = rawEdges
    .filter(e => e.to !== 'ruderalis' && e.from !== 'ruderalis')
    .map((e, i) => ({
      id: `e-${i}`,
      source: e.from,
      target: e.to,
      type: 'smoothstep',
      style: {
        stroke: e.uncertain ? '#f97316' : '#E0B23A',
        strokeWidth: 1.5,
        strokeDasharray: e.uncertain ? '5 4' : undefined,
        opacity: 0.45,
      },
    }))

  return { nodes, edges }
}

// Compute full lineage (ancestors + descendants) for a clicked node
export function getLineageSet(
  nodeId: string,
  edges: Edge[],
): { nodeSet: Set<string>; edgeSet: Set<string> } {
  const nodeSet = new Set<string>([nodeId])
  const edgeSet = new Set<string>()

  // Downstream: follow source→target (toward parents/ancestors)
  let frontier = [nodeId]
  while (frontier.length > 0) {
    const next: string[] = []
    for (const id of frontier) {
      for (const e of edges) {
        if (e.source === id) {
          edgeSet.add(e.id)
          if (!nodeSet.has(e.target)) {
            nodeSet.add(e.target)
            next.push(e.target)
          }
        }
      }
    }
    frontier = next
  }

  // Upstream: follow target→source (toward children/strains)
  frontier = [nodeId]
  const visitedUp = new Set<string>([nodeId])
  while (frontier.length > 0) {
    const next: string[] = []
    for (const id of frontier) {
      for (const e of edges) {
        if (e.target === id && !visitedUp.has(e.source)) {
          visitedUp.add(e.source)
          nodeSet.add(e.source)
          edgeSet.add(e.id)
          next.push(e.source)
        }
      }
    }
    frontier = next
  }

  return { nodeSet, edgeSet }
}
