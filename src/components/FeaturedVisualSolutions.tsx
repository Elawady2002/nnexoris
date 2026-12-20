"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Handle,
  Position,
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  type Node,
  type Edge,
  type Connection,
  type NodeProps,
  type EdgeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion, AnimatePresence } from "framer-motion";
import { Fuel, Radio, Check, X } from "lucide-react";
import { siOdoo, siCloudflare, type SimpleIcon } from "simple-icons";

type BrandIconKey = "odoo" | "cloudflare" | "claude" | "whatsapp" | "fuel" | "atg";

interface SystemNodeData extends Record<string, unknown> {
  label: string;
  subtitle: string;
  side: "input" | "output";
  iconKey: BrandIconKey;
  accent: string;
  isActive?: boolean;
  isDone?: boolean;
  isDimmed?: boolean;
  onHoverChange?: (id: string | null) => void;
}

interface CoreNodeData extends Record<string, unknown> {
  isActive?: boolean;
  pulseTick?: number;
  onTriggerPulse?: () => void;
  onHoverChange?: (id: string | null) => void;
}

interface FlowEdgeData extends Record<string, unknown> {
  color?: string;
  isRunning?: boolean;
  isSpotlit?: boolean;
  isDimmed?: boolean;
  delay?: number;
  onDelete?: (id: string) => void;
}

const SIMPLE_ICONS_MAP: Partial<Record<BrandIconKey, SimpleIcon>> = {
  odoo: siOdoo,
  cloudflare: siCloudflare,
};

const IMG_LOGOS_MAP: Partial<Record<BrandIconKey, string>> = {
  claude: "/logos/ai/claude.svg",
  whatsapp: "/logos/ai/whatsapp.svg",
};

function NodeLogo({ iconKey, accent }: { iconKey: BrandIconKey; accent: string }) {
  const imgSrc = IMG_LOGOS_MAP[iconKey];
  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={iconKey}
        className="w-[18px] h-[18px] object-contain select-none pointer-events-none"
        draggable={false}
      />
    );
  }

  const si = SIMPLE_ICONS_MAP[iconKey];
  if (si) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-[18px] h-[18px] shrink-0"
        fill={accent}
        aria-label={si.title}
      >
        <path d={si.path} />
      </svg>
    );
  }

  if (iconKey === "fuel") {
    return <Fuel className="w-4 h-4" style={{ color: accent }} />;
  }
  return <Radio className="w-4 h-4" style={{ color: accent }} />;
}

/**
 * Refined System Node Card with Subtle Glass Depth, Hover Spotlight & Living Telemetry Dot
 */
function SystemNodeComponent({ id, data, selected }: NodeProps<Node<SystemNodeData>>) {
  const { label, subtitle, side, iconKey, accent, isActive, isDone, isDimmed, onHoverChange } = data;

  return (
    <div
      dir="rtl"
      onMouseEnter={() => onHoverChange?.(id)}
      onMouseLeave={() => onHoverChange?.(null)}
      style={{
        opacity: isDimmed ? 0.42 : 1,
        borderColor: isActive
          ? `${accent}cc`
          : selected
            ? `${accent}90`
            : undefined,
        boxShadow: isActive
          ? `0 0 28px -6px ${accent}65, inset 0 1px 0 rgba(255,255,255,0.14)`
          : undefined,
      }}
      className="group relative w-[208px] rounded-[14px] border border-[var(--hairline)] hover:border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_32px_-16px_rgba(0,0,0,0.7)] px-3 py-2.5 transition-all duration-300 hover:-translate-y-[1px] cursor-grab active:cursor-grabbing select-none"
    >
      {/* Subtle top specular accent sheen when active or hovered */}
      <div
        className="pointer-events-none absolute inset-x-5 top-0 h-px transition-opacity duration-300"
        style={{
          opacity: isActive ? 0.95 : 0.25,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      {/* Directional Port Only (No dangling outer circles) */}
      {side === "output" && (
        <Handle
          type="target"
          position={Position.Left}
          id="left"
          style={{
            width: 8,
            height: 8,
            background: "var(--surface)",
            border: `1.8px solid ${accent}`,
            boxShadow: isActive ? `0 0 10px ${accent}` : `0 0 5px ${accent}60`,
          }}
          className="!-left-[4.5px] transition-transform hover:scale-125"
        />
      )}

      {side === "input" && (
        <Handle
          type="source"
          position={Position.Right}
          id="right"
          style={{
            width: 8,
            height: 8,
            background: "var(--surface)",
            border: `1.8px solid ${accent}`,
            boxShadow: isActive ? `0 0 10px ${accent}` : `0 0 5px ${accent}60`,
          }}
          className="!-right-[4.5px] transition-transform hover:scale-125"
        />
      )}

      <div className="flex items-center gap-2.5">
        {/* Tinted Frosted Logo Bezel */}
        <div
          style={{
            borderColor: isActive ? `${accent}55` : `${accent}28`,
            background: `linear-gradient(180deg, ${accent}1a, ${accent}08)`,
            boxShadow: isActive ? `0 0 14px -3px ${accent}60` : undefined,
          }}
          className="w-8 h-8 rounded-[9px] border flex items-center justify-center shrink-0 transition-all duration-300"
        >
          <NodeLogo iconKey={iconKey} accent={accent} />
        </div>

        {/* Title & Micro-Subtitle */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[12.5px] font-bold text-[var(--fg)] leading-tight truncate">
              {label}
            </span>
            <span className="relative flex items-center justify-center w-3.5 h-3.5 shrink-0">
              {isDone ? (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-400"
                >
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </motion.span>
              ) : (
                <>
                  {isActive && (
                    <span
                      className="absolute inset-0 rounded-full animate-ping opacity-75"
                      style={{ backgroundColor: accent }}
                    />
                  )}
                  <span
                    className="w-1.5 h-1.5 rounded-full transition-opacity duration-300"
                    style={{
                      backgroundColor: accent,
                      opacity: isActive ? 1 : 0.35,
                    }}
                  />
                </>
              )}
            </span>
          </div>
          <div className="text-[10.5px] text-[var(--fg-muted)] leading-tight truncate mt-0.5">
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Precision Hardware Core Chip — Central N NEXORIS Hub Tile
 * Click to fire an instant energy wave across all connected nodes.
 */
function CoreNodeComponent({ id, data, selected }: NodeProps<Node<CoreNodeData>>) {
  const { isActive, pulseTick = 0, onTriggerPulse, onHoverChange } = data;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => {
        setHovered(true);
        onHoverChange?.(id);
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHoverChange?.(null);
      }}
      onClick={() => onTriggerPulse?.()}
      title="اضغط لإرسال نبضة تشغيل فورية"
      className="group relative flex items-center justify-center cursor-pointer active:cursor-grabbing select-none"
    >
      {/* Ambient Breathing Radial Aura Behind Chip (Subtle & Clean) */}
      <motion.div
        animate={{
          opacity: isActive ? [0.22, 0.42, 0.22] : hovered ? 0.28 : [0.08, 0.16, 0.08],
          scale: isActive ? [1, 1.08, 1] : 1,
        }}
        transition={{ duration: isActive ? 1.2 : 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-5 rounded-[34px] blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.35) 0%, transparent 70%)",
        }}
      />

      {/* Crisp Expanding Energy Shockwave Ring on Every Core Activation */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            key={`shockwave-${pulseTick}`}
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1.52, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 rounded-[26px] border border-blue-400/70"
          />
        )}
      </AnimatePresence>

      {/* Micro-Chip Metallic Pins (Top & Bottom) */}
      <div className="pointer-events-none absolute -top-[5px] inset-x-5 flex justify-between">
        {[0, 1, 2, 3].map((pin) => (
          <span
            key={`t-${pin}`}
            className="w-[3px] h-[5px] rounded-t-[1.5px] bg-gradient-to-t from-slate-500/75 to-slate-300/35"
          />
        ))}
      </div>
      <div className="pointer-events-none absolute -bottom-[5px] inset-x-5 flex justify-between">
        {[0, 1, 2, 3].map((pin) => (
          <span
            key={`b-${pin}`}
            className="w-[3px] h-[5px] rounded-b-[1.5px] bg-gradient-to-b from-slate-500/75 to-slate-300/35"
          />
        ))}
      </div>

      {/* Outer Machined Bezel with Rotating 1px Conic Light Beam */}
      <div
        className="relative w-[106px] h-[106px] rounded-[24px] p-[1.5px] overflow-hidden transition-transform duration-300 group-hover:scale-[1.04] active:scale-[0.98]"
        style={{
          boxShadow: isActive
            ? "var(--shadow-elevated)"
            : selected
              ? "var(--shadow-form)"
              : "var(--shadow-form)",
        }}
      >
        {/* Rotating Conic Border Beam */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: isActive ? 1.8 : hovered ? 3.5 : 7.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -inset-[40%]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(96,165,250,0.95) 58deg, rgba(147,197,253,0.45) 92deg, transparent 138deg, rgba(59,130,246,0.3) 248deg, transparent 360deg)",
          }}
        />

        {/* Machined Adaptive Housing (Obsidian in Dark / Machined Silver in Light) */}
        <div
          style={{ background: "var(--core-housing)" }}
          className="relative w-full h-full rounded-[22.5px] p-[6px] border border-[var(--hairline)]"
        >
          {/* Corner Etched Micro-Dots */}
          <span className="pointer-events-none absolute top-[6px] left-[6px] w-[3px] h-[3px] rounded-full bg-[var(--hairline-strong)]" />
          <span className="pointer-events-none absolute top-[6px] right-[6px] w-[3px] h-[3px] rounded-full bg-[var(--hairline-strong)]" />
          <span className="pointer-events-none absolute bottom-[6px] left-[6px] w-[3px] h-[3px] rounded-full bg-[var(--hairline-strong)]" />
          <span className="pointer-events-none absolute bottom-[6px] right-[6px] w-[3px] h-[3px] rounded-full bg-[var(--hairline-strong)]" />

          {/* Recessed Inner Adaptive Core */}
          <div
            style={{ background: "var(--core-inner)" }}
            className="relative w-full h-full rounded-[17px] border border-[var(--hairline)] flex items-center justify-center overflow-hidden"
          >
            {/* Subtle Internal Micro-Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(var(--dot-color) 0.75px, transparent 0.75px)",
                backgroundSize: "9px 9px",
              }}
            />

            {/* Sharp Adaptive N NEXORIS Emblem */}
            <img
              src="/brand/favicon-192.png"
              alt="N NEXORIS Core"
              className="relative z-10 w-10 h-10 object-contain trust-svg-adaptive pointer-events-none transition-transform duration-300 group-hover:scale-105"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Anchored Left Input Port */}
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        style={{
          width: 9,
          height: 9,
          background: "var(--stage-port-bg)",
          border: "1.8px solid var(--blue-bright)",
        }}
        className="!-left-[4.5px] z-20 transition-transform hover:scale-125"
      />

      {/* Anchored Right Output Port */}
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={{
          width: 9,
          height: 9,
          background: "var(--stage-port-bg)",
          border: "1.8px solid var(--blue-bright)",
        }}
        className="!-right-[4.5px] z-20 transition-transform hover:scale-125"
      />
    </div>
  );
}

/**
 * Luminous Comet-Trail Bezier Wire with Hover Spotlight & 1-Click Disconnect
 */
function AnimatedFlowEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}: EdgeProps<Edge<FlowEdgeData>>) {
  const [hovered, setHovered] = useState(false);
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature: 0.45,
  });

  const color = data?.color ?? "#60a5fa";
  const isRunning = Boolean(data?.isRunning);
  const isSpotlit = Boolean(data?.isSpotlit);
  const isDimmed = Boolean(data?.isDimmed) && !hovered && !selected;
  const delay = data?.delay ?? 0;
  const onDelete = data?.onDelete;

  const isHighlighted = isRunning || isSpotlit || hovered || selected;

  return (
    <g
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="react-flow__edge-custom"
      style={{ opacity: isDimmed ? 0.22 : 1, transition: "opacity 260ms ease" }}
    >
      {/* Invisible generous hit area */}
      <path
        d={edgePath}
        fill="none"
        stroke="transparent"
        strokeWidth={18}
        className="cursor-pointer"
      />

      {/* Soft ambient colored aura */}
      <path
        d={edgePath}
        fill="none"
        stroke={color}
        strokeWidth={isHighlighted ? 5.5 : 2.5}
        strokeOpacity={isHighlighted ? 0.28 : 0.08}
        style={{ filter: "blur(4px)", transition: "stroke-opacity 240ms ease" }}
      />

      {/* Crisp base wire */}
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: color,
          strokeWidth: isHighlighted ? 1.9 : 1.2,
          strokeOpacity: isHighlighted ? 0.92 : 0.36,
          transition: "stroke-opacity 240ms ease, stroke-width 240ms ease",
        }}
      />

      {/* Comet Halo (Soft colored trail glow) */}
      <circle
        r={isHighlighted ? 5.5 : 4}
        fill={color}
        opacity={isHighlighted ? 0.5 : 0.28}
        style={{ filter: "blur(2.5px)" }}
      >
        <animateMotion
          dur={isRunning ? "1.05s" : "3.2s"}
          begin={`${delay}s`}
          repeatCount="indefinite"
          path={edgePath}
        />
      </circle>

      {/* Comet Core Spark (Crisp bright leading light) */}
      <circle
        r={isHighlighted ? 2.6 : 1.9}
        fill="#ffffff"
        style={{ filter: `drop-shadow(0 0 5px ${color})` }}
      >
        <animateMotion
          dur={isRunning ? "1.05s" : "3.2s"}
          begin={`${delay}s`}
          repeatCount="indefinite"
          path={edgePath}
        />
      </circle>

      {/* Hover-only subtle disconnect button */}
      {(hovered || selected) && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: "all",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="nodrag nopan"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(id);
              }}
              title="فصل الاتصال"
              className="w-5 h-5 rounded-full border border-red-400/60 bg-[var(--surface)] text-red-400 flex items-center justify-center shadow-md hover:bg-red-500/20 hover:text-red-300 transition-all cursor-pointer"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        </EdgeLabelRenderer>
      )}
    </g>
  );
}

const INITIAL_NODES: Node<SystemNodeData | CoreNodeData>[] = [
  {
    id: "atg",
    type: "systemNode",
    position: { x: 0, y: 20 },
    data: {
      label: "حساسات الخزانات ATG",
      subtitle: "مراقبة المخزون والتسريب",
      side: "input",
      iconKey: "atg",
      accent: "#38BDF8",
    },
  },
  {
    id: "pumps",
    type: "systemNode",
    position: { x: 0, y: 136 },
    data: {
      label: "مضخات الوقود POS",
      subtitle: "قراءة فورية لكل تعبئة",
      side: "input",
      iconKey: "fuel",
      accent: "#60A5FA",
    },
  },
  {
    id: "wa-in",
    type: "systemNode",
    position: { x: 0, y: 252 },
    data: {
      label: "رسائل WhatsApp",
      subtitle: "طلبات وتنبيهات الفروع",
      side: "input",
      iconKey: "whatsapp",
      accent: "#25D366",
    },
  },
  {
    id: "core",
    type: "coreNode",
    position: { x: 345, y: 114 },
    data: {},
  },
  {
    id: "odoo",
    type: "systemNode",
    position: { x: 588, y: 20 },
    data: {
      label: "نظام Odoo ERP",
      subtitle: "ترحيل القيود تلقائيًا",
      side: "output",
      iconKey: "odoo",
      accent: "#A24689",
    },
  },
  {
    id: "claude",
    type: "systemNode",
    position: { x: 588, y: 136 },
    data: {
      label: "نموذج Claude AI",
      subtitle: "تحليل ذكي وتوقعات حية",
      side: "output",
      iconKey: "claude",
      accent: "#D97757",
    },
  },
  {
    id: "cloudflare",
    type: "systemNode",
    position: { x: 588, y: 252 },
    data: {
      label: "حماية Cloudflare",
      subtitle: "تشفير كامل وصلاحيات RBAC",
      side: "output",
      iconKey: "cloudflare",
      accent: "#F38020",
    },
  },
];

const INITIAL_EDGES: Edge<FlowEdgeData>[] = [
  { id: "e-atg-core", source: "atg", target: "core", type: "flowEdge", data: { color: "#38BDF8", delay: 0 } },
  { id: "e-pumps-core", source: "pumps", target: "core", type: "flowEdge", data: { color: "#60A5FA", delay: 0.45 } },
  { id: "e-wa-core", source: "wa-in", target: "core", type: "flowEdge", data: { color: "#25D366", delay: 0.9 } },
  { id: "e-core-odoo", source: "core", target: "odoo", type: "flowEdge", data: { color: "#A24689", delay: 0.25 } },
  { id: "e-core-claude", source: "core", target: "claude", type: "flowEdge", data: { color: "#D97757", delay: 0.7 } },
  { id: "e-core-cf", source: "core", target: "cloudflare", type: "flowEdge", data: { color: "#F38020", delay: 1.15 } },
];

const NODE_TYPES = {
  systemNode: SystemNodeComponent,
  coreNode: CoreNodeComponent,
};

const EDGE_TYPES = {
  flowEdge: AnimatedFlowEdge,
};

const FIT_VIEW_OPTS = { padding: 0.16, maxZoom: 1 };

function AutomationCanvasInner() {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0); // 1=inputs, 2=core, 3=outputs, 0=calm
  const [pulseTick, setPulseTick] = useState(0);
  const timersRef = useRef<number[]>([]);
  const { fitView } = useReactFlow();

  const [nodes, , onNodesChange] = useNodesState<Node<SystemNodeData | CoreNodeData>>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge<FlowEdgeData>>(INITIAL_EDGES);

  useEffect(() => {
    const handleResize = () => fitView({ ...FIT_VIEW_OPTS, duration: 250 });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [fitView]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const triggerWave = useCallback(() => {
    clearTimers();
    setPhase(1);
    const t1 = window.setTimeout(() => {
      setPulseTick((p) => p + 1);
      setPhase(2);
    }, 900);
    const t2 = window.setTimeout(() => setPhase(3), 1750);
    const t3 = window.setTimeout(() => setPhase(0), 2750);
    timersRef.current = [t1, t2, t3];
  }, [clearTimers]);

  // Autonomous organic living heartbeat every 4.6 seconds
  useEffect(() => {
    const startDelay = window.setTimeout(() => triggerWave(), 700);
    const interval = window.setInterval(() => triggerWave(), 4600);
    return () => {
      window.clearTimeout(startDelay);
      window.clearInterval(interval);
      clearTimers();
    };
  }, [triggerWave, clearTimers]);

  const handleDeleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((e) => e.id !== edgeId));
    },
    [setEdges]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      const sourceNode = nodes.find((n) => n.id === connection.source);
      const targetNode = nodes.find((n) => n.id === connection.target);
      const accent =
        (targetNode?.data as SystemNodeData | undefined)?.accent ??
        (sourceNode?.data as SystemNodeData | undefined)?.accent ??
        "#60a5fa";
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: "flowEdge",
            data: { color: accent, delay: 0.2 },
          },
          eds
        )
      );
    },
    [nodes, setEdges]
  );

  // Compute live graph connectivity so disconnected nodes never light up
  const { stage1Ids, stage2Ids, stage3Ids } = useMemo(() => {
    const incoming = new Set(edges.map((e) => e.target));
    const s1 = new Set(nodes.filter((n) => !incoming.has(n.id)).map((n) => n.id));
    const s1Edges = edges.filter((e) => s1.has(e.source));
    const s2 = new Set(s1Edges.map((e) => e.target));
    const s2Edges = edges.filter((e) => s2.has(e.source));
    const s3 = new Set(s2Edges.map((e) => e.target));
    return { stage1Ids: s1, stage2Ids: s2, stage3Ids: s3 };
  }, [nodes, edges]);

  // Connected neighbor set for hover spotlight
  const spotlitNodeIds = useMemo(() => {
    if (!hoveredNodeId) return null;
    const set = new Set<string>([hoveredNodeId]);
    edges.forEach((e) => {
      if (e.source === hoveredNodeId) set.add(e.target);
      if (e.target === hoveredNodeId) set.add(e.source);
    });
    return set;
  }, [hoveredNodeId, edges]);

  const renderedNodes = useMemo(
    () =>
      nodes.map((n) => {
        if (n.type === "coreNode") {
          return {
            ...n,
            data: {
              ...n.data,
              isActive: phase === 2 && stage2Ids.has(n.id),
              pulseTick,
              onTriggerPulse: triggerWave,
              onHoverChange: setHoveredNodeId,
            },
          };
        }
        const isStage1 = stage1Ids.has(n.id);
        const isStage3 = stage3Ids.has(n.id);
        return {
          ...n,
          data: {
            ...n.data,
            isActive: (phase === 1 && isStage1) || (phase === 3 && isStage3),
            isDone: phase === 3 && isStage3,
            isDimmed: Boolean(spotlitNodeIds && !spotlitNodeIds.has(n.id)),
            onHoverChange: setHoveredNodeId,
          },
        };
      }),
    [nodes, phase, pulseTick, stage1Ids, stage2Ids, stage3Ids, spotlitNodeIds, triggerWave]
  );

  const renderedEdges = useMemo(
    () =>
      edges.map((e) => {
        const isInputEdge = stage1Ids.has(e.source);
        const isOutputEdge = stage2Ids.has(e.source);
        const isRunning = (phase === 1 && isInputEdge) || (phase === 2 && isOutputEdge);
        const isSpotlit = Boolean(
          hoveredNodeId && (e.source === hoveredNodeId || e.target === hoveredNodeId)
        );
        const isDimmed = Boolean(hoveredNodeId && !isSpotlit);

        return {
          ...e,
          data: {
            color: e.data?.color ?? "#60a5fa",
            delay: e.data?.delay ?? 0,
            isRunning,
            isSpotlit,
            isDimmed,
            onDelete: handleDeleteEdge,
          },
        };
      }),
    [edges, phase, stage1Ids, stage2Ids, hoveredNodeId, handleDeleteEdge]
  );

  return (
    <div dir="ltr" className="relative w-full h-[390px] sm:h-[430px]">
      {/* Whisper-soft center radial blue ambient behind N NEXORIS Core */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(36% 48% at 50% 50%, var(--blue-soft-bg), transparent 72%)",
        }}
      />

      <ReactFlow
        nodes={renderedNodes}
        edges={renderedEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        nodeExtent={[[-30, -8], [826, 336]]}
        fitView
        fitViewOptions={FIT_VIEW_OPTS}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        panOnScroll={false}
        minZoom={0.45}
        maxZoom={1.15}
        proOptions={{ hideAttribution: true }}
        connectionLineStyle={{ stroke: "#60a5fa", strokeWidth: 1.8 }}
        className="!bg-transparent"
      />
    </div>
  );
}

/**
 * Living Autonomous Automation Ecosystem for N NEXORIS
 * Zero UI chrome — pure borderless interactive node choreography.
 */
export function FeaturedVisualSolutions() {
  return (
    <section className="relative py-24 sm:py-28 border-t border-[var(--hairline)] overflow-hidden">
      <div className="relative max-w-[1120px] mx-auto px-6">
        {/* Living Borderless Automation Graph */}
        <ReactFlowProvider>
          <AutomationCanvasInner />
        </ReactFlowProvider>

        {/* Clean Centered Editorial Typography */}
        <div className="text-center max-w-2xl mx-auto mt-6">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.3] text-[var(--fg)] mb-5">
            حوّل إشارات أنظمتك إلى
            <br />
            تشغيل مترابط وأتمتة ذكية.
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed max-w-xl mx-auto">
            كل مضخة، حساس خزان، نظام ERP، ونموذج ذكاء اصطناعي يتصل مباشرة بقلب منظومة N NEXORIS ليحول الإشارات فورًا إلى موافقات وتنبيهات وتقارير دقيقة.
          </p>
        </div>
      </div>
    </section>
  );
}
