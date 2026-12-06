'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Maximize2, X, ArrowDown, User, Palette, ShieldCheck } from 'lucide-react';
import { GALLERY_EASE } from './CaseStudyReveal';

const ROLE_ICON_MAP = {
  user: User,
  artist: Palette,
  admin: ShieldCheck,
};

const CANVAS_W = 1160;
const NODE_W = 166;
const NODE_H = 50;

const COL_CENTERS = {
  1: 104,
  2: 342,
  3: 580,
  4: 818,
  5: 1056,
};

const JOURNEY_BOARDS = [
  {
    id: 'user',
    tab: 'User Flow',
    title: 'User flow — Discover artwork to payment and delivery',
    actor: 'User',
    accent: '#102030',
    canvasH: 326,
    rowY: { r1: 54, r2: 176, r3: 274 },
    nodes: [
      { id: 'u1', col: 1, row: 'r1', kind: 'start', title: 'Discover artwork' },
      { id: 'u2', col: 2, row: 'r1', kind: 'screen', title: 'View details' },
      { id: 'u3', col: 3, row: 'r1', kind: 'decision', title: 'Rent or purchase?' },
      { id: 'u4', col: 4, row: 'r1', kind: 'screen', title: 'Add to cart' },
      { id: 'u5', col: 5, row: 'r1', kind: 'screen', title: 'Checkout & pay' },
      // Row 2
      { id: 'u3b', col: 1, row: 'r2', kind: 'system', title: 'Select rental plan' },
      { id: 'u6', col: 2, row: 'r2', kind: 'decision', title: 'Payment OK?' },
      { id: 'u7', col: 3, row: 'r2', kind: 'end', title: 'Order confirmed' },
      { id: 'u8', col: 4, row: 'r2', kind: 'screen', title: 'Order history' },
      { id: 'u9', col: 5, row: 'r2', kind: 'end', title: 'Delivery info' },
      // Row 3 (Payment Failed branch)
      { id: 'u6b', col: 2, row: 'r3', kind: 'system', title: 'Payment failed' },
      { id: 'u6c', col: 3, row: 'r3', kind: 'screen', title: 'Retry payment' },
    ],
    edges: [
      { from: 'u1', to: 'u2', type: 'straight' },
      { from: 'u2', to: 'u3', type: 'straight' },
      { from: 'u3', to: 'u4', type: 'straight', label: 'Purchase' },
      { from: 'u4', to: 'u5', type: 'straight' },
      { from: 'u3', to: 'u3b', type: 'wrapToRow2', channelY: 112, offsetX: 0, label: 'Rent plan', dashed: true },
      { from: 'u5', to: 'u6', type: 'wrapToRow2', channelY: 126, offsetX: 0 },
      { from: 'u3b', to: 'u6', type: 'straight', label: 'Pay' },
      { from: 'u6', to: 'u7', type: 'straight', label: 'Confirmed' },
      { from: 'u7', to: 'u8', type: 'straight' },
      { from: 'u8', to: 'u9', type: 'straight' },
      { from: 'u6', to: 'u6b', type: 'dropStraight', label: 'Failed', dashed: true },
      { from: 'u6b', to: 'u6c', type: 'straight' },
    ],
  },
  {
    id: 'artist',
    tab: 'Artist Flow',
    title: 'Artist flow — Registration and approval to publishing & availability',
    actor: 'Artist',
    accent: '#F69268',
    canvasH: 256,
    rowY: { r1: 54, r2: 184 },
    nodes: [
      { id: 'ar1', col: 1, row: 'r1', kind: 'start', title: 'Register' },
      { id: 'ar2', col: 2, row: 'r1', kind: 'system', title: 'Approval pending' },
      { id: 'ar3', col: 3, row: 'r1', kind: 'decision', title: 'Admin approval' },
      { id: 'ar4', col: 4, row: 'r1', kind: 'screen', title: 'Artist dashboard' },
      { id: 'ar5', col: 5, row: 'r1', kind: 'screen', title: 'Add artwork' },
      // Row 2
      { id: 'ar3b', col: 1, row: 'r2', kind: 'system', title: 'Changes requested' },
      { id: 'ar6', col: 2, row: 'r2', kind: 'end', title: 'Publish artwork' },
      { id: 'ar7', col: 3, row: 'r2', kind: 'screen', title: 'Create Circle' },
      { id: 'ar8', col: 4, row: 'r2', kind: 'screen', title: 'Share studio blog' },
      { id: 'ar9', col: 5, row: 'r2', kind: 'end', title: 'Manage availability' },
    ],
    edges: [
      { from: 'ar1', to: 'ar2', type: 'straight' },
      { from: 'ar2', to: 'ar3', type: 'straight' },
      { from: 'ar3', to: 'ar4', type: 'straight', label: 'Approved' },
      { from: 'ar4', to: 'ar5', type: 'straight' },
      { from: 'ar3', to: 'ar3b', type: 'wrapToRow2', channelY: 112, offsetX: 0, label: 'Update', dashed: true },
      { from: 'ar5', to: 'ar6', type: 'wrapToRow2', channelY: 126, offsetX: 0 },
      { from: 'ar6', to: 'ar7', type: 'straight' },
      { from: 'ar7', to: 'ar8', type: 'straight' },
      { from: 'ar8', to: 'ar9', type: 'straight' },
    ],
  },
  {
    id: 'admin',
    tab: 'Admin Flow',
    title: 'Admin flow — Approvals, orders, commissions and third-party integration',
    actor: 'Admin',
    accent: '#35637C',
    canvasH: 256,
    rowY: { r1: 54, r2: 184 },
    nodes: [
      { id: 'ad1', col: 1, row: 'r1', kind: 'start', title: 'Admin login' },
      { id: 'ad2', col: 2, row: 'r1', kind: 'screen', title: 'Dashboard' },
      { id: 'ad3', col: 3, row: 'r1', kind: 'system', title: 'Review requests' },
      { id: 'ad4', col: 4, row: 'r1', kind: 'screen', title: 'Manage artworks' },
      { id: 'ad5', col: 5, row: 'r1', kind: 'screen', title: 'Manage orders' },
      // Row 2
      { id: 'ad6', col: 1, row: 'r2', kind: 'system', title: 'Review commissions' },
      { id: 'ad7', col: 2, row: 'r2', kind: 'system', title: '3rd-party API' },
      { id: 'ad8', col: 3, row: 'r2', kind: 'end', title: 'Delivery updates' },
      { id: 'ad9', col: 4, row: 'r2', kind: 'screen', title: 'Customers' },
      { id: 'ad10', col: 5, row: 'r2', kind: 'screen', title: 'Circles & analytics' },
    ],
    edges: [
      { from: 'ad1', to: 'ad2', type: 'straight' },
      { from: 'ad2', to: 'ad3', type: 'straight' },
      { from: 'ad3', to: 'ad4', type: 'straight' },
      { from: 'ad4', to: 'ad5', type: 'straight' },
      { from: 'ad5', to: 'ad6', type: 'wrapToRow2', channelY: 118, offsetX: 0 },
      { from: 'ad6', to: 'ad7', type: 'straight' },
      { from: 'ad7', to: 'ad8', type: 'straight' },
      { from: 'ad8', to: 'ad9', type: 'straight' },
      { from: 'ad9', to: 'ad10', type: 'straight' },
    ],
  },
];

function getEdgeGeometry(fromNode, toNode, edge, rowY) {
  const fx = COL_CENTERS[fromNode.col] + (edge.offsetX || 0);
  const fy = rowY[fromNode.row];
  const tx = COL_CENTERS[toNode.col];
  const ty = rowY[toNode.row];

  if (edge.type === 'straight') {
    const x1 = COL_CENTERS[fromNode.col] + NODE_W / 2;
    const x2 = tx - NODE_W / 2 - 4;
    return {
      d: `M ${x1} ${fy} L ${x2} ${ty}`,
      labelX: (x1 + x2) / 2,
      labelY: fy - 17,
      startDot: { x: x1, y: fy },
    };
  }

  if (edge.type === 'dropStraight') {
    const x1 = COL_CENTERS[fromNode.col];
    const y1 = fy + NODE_H / 2;
    const y2 = ty - NODE_H / 2 - 4;
    return {
      d: `M ${x1} ${y1} L ${tx} ${y2}`,
      labelX: x1 + 36,
      labelY: (y1 + y2) / 2,
      startDot: { x: x1, y: y1 },
    };
  }

  // wrapToRow2: drop from bottom of Row 1 node to channelY, glide across cleanly to Row 2 target top
  const y1 = fy + NODE_H / 2;
  const y2 = ty - NODE_H / 2 - 5;
  const midY = edge.channelY || (y1 + y2) / 2;
  const r = 10;
  const dir = tx < fx ? -1 : 1;

  const d =
    Math.abs(tx - fx) < 4
      ? `M ${fx} ${y1} L ${tx} ${y2}`
      : `M ${fx} ${y1} L ${fx} ${midY - r} Q ${fx} ${midY} ${fx + dir * r} ${midY} L ${tx - dir * r} ${midY} Q ${tx} ${midY} ${tx} ${midY + r} L ${tx} ${y2}`;

  return {
    d,
    labelX: fx + (tx - fx) * 0.35,
    labelY: midY - 12,
    startDot: { x: fx, y: y1 },
  };
}

function JourneyCanvas({ board }) {
  const prefersReduced = useReducedMotion();
  const nodeById = Object.fromEntries(board.nodes.map((n) => [n.id, n]));
  const canvasH = board.canvasH;
  const ActorIcon = ROLE_ICON_MAP[board.roleKey || board.id] || User;

  return (
    <div className="fj-frame">
      <div className="fj-frame-bar">
        <div className="fj-frame-title">
          <span className="fj-actor-dot" style={{ backgroundColor: board.accent }} />
          <strong>{board.title}</strong>
        </div>
        <span className="fj-actor-pill">
          <ActorIcon size={12} strokeWidth={1.85} aria-hidden="true" />
          {board.actor}
        </span>
      </div>

      {/* Responsive Desktop/Tablet Full-View Canvas (NO horizontal scrollbar) */}
      <div className="fj-desktop-canvas-wrap">
        <div
          className="fj-canvas-fluid"
          style={{ aspectRatio: `${CANVAS_W} / ${canvasH}` }}
        >
          <svg
            className="fj-svg-layer"
            viewBox={`0 0 ${CANVAS_W} ${canvasH}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={`fj-arrow-${board.id}`}
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path d="M 1 1 L 7 4 L 1 7 z" fill="#78828D" />
              </marker>
            </defs>

            {board.edges.map((edge, idx) => {
              const fromNode = nodeById[edge.from];
              const toNode = nodeById[edge.to];
              if (!fromNode || !toNode) return null;
              const geom = getEdgeGeometry(fromNode, toNode, edge, board.rowY);

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <motion.path
                    d={geom.d}
                    fill="none"
                    stroke="#848E98"
                    strokeWidth="1.75"
                    strokeDasharray={edge.dashed ? '5 4' : undefined}
                    markerEnd={`url(#fj-arrow-${board.id})`}
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0.35 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.06 + idx * 0.03,
                      ease: GALLERY_EASE,
                    }}
                  />
                  <circle
                    cx={geom.startDot.x}
                    cy={geom.startDot.y}
                    r="3.2"
                    fill="#FFFFFF"
                    stroke="#5B636E"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>

          {board.edges
            .filter((e) => e.label)
            .map((edge) => {
              const fromNode = nodeById[edge.from];
              const toNode = nodeById[edge.to];
              const geom = getEdgeGeometry(fromNode, toNode, edge, board.rowY);
              return (
                <span
                  key={`lbl-${edge.from}-${edge.to}`}
                  className="fj-edge-label"
                  style={{
                    left: `${(geom.labelX / CANVAS_W) * 100}%`,
                    top: `${(geom.labelY / canvasH) * 100}%`,
                  }}
                >
                  {edge.label}
                </span>
              );
            })}

          {board.nodes.map((node, idx) => {
            const x = COL_CENTERS[node.col];
            const y = board.rowY[node.row];
            return (
              <motion.div
                key={node.id}
                className={`fj-node is-${node.kind}`}
                style={{
                  left: `${((x - NODE_W / 2) / CANVAS_W) * 100}%`,
                  top: `${((y - NODE_H / 2) / canvasH) * 100}%`,
                  width: `${(NODE_W / CANVAS_W) * 100}%`,
                  height: `${(NODE_H / canvasH) * 100}%`,
                }}
                initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={
                  prefersReduced
                    ? undefined
                    : { y: -3, transition: { duration: 0.18, ease: GALLERY_EASE } }
                }
                transition={{
                  duration: 0.34,
                  delay: idx * 0.03,
                  ease: GALLERY_EASE,
                }}
              >
                <strong className="fj-node-title">{node.title}</strong>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Compact Vertical Mobile Flow Stack (No horizontal scroll on narrow screens) */}
      <div className="fj-mobile-flow">
        {board.nodes.map((node, idx) => (
          <React.Fragment key={`m-${node.id}`}>
            <div className={`fj-mobile-node is-${node.kind}`}>
              <strong>{node.title}</strong>
            </div>
            {idx < board.nodes.length - 1 && (
              <ArrowDown size={14} className="fj-mobile-arrow" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default function FigJamJourneyBoard({ heading, caption, boards }) {
  const [activeId, setActiveId] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const activeBoards = boards?.length ? boards : JOURNEY_BOARDS;

  const visibleBoards =
    activeId === 'all'
      ? activeBoards
      : activeBoards.filter((b) => b.id === activeId);

  return (
    <>
      <div className="ed-row-between">
        <div className="ed-reading">
          <h2 className="ed-h2">{heading}</h2>
          <p className="ed-lead-muted" style={{ marginTop: 4 }}>{caption}</p>
        </div>

        <button
          type="button"
          className="ed-inline-expand"
          onClick={() => setModalOpen(true)}
        >
          <Maximize2 size={14} />
          <span>Open full board</span>
        </button>
      </div>

      <div className="fj-board-shell">
        <div className="fj-board-toolbar">
          <div className="fj-tabs" role="tablist" aria-label="Filter user journey boards">
            <button
              type="button"
              role="tab"
              aria-selected={activeId === 'all'}
              className={`fj-tab ${activeId === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveId('all')}
            >
              All {activeBoards.length} roles
            </button>
            {activeBoards.map((b) => {
              const TabIcon = ROLE_ICON_MAP[b.roleKey || b.id] || User;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === b.id}
                  className={`fj-tab ${activeId === b.id ? 'is-active' : ''}`}
                  onClick={() => setActiveId(b.id)}
                >
                  <TabIcon size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>{b.tab}</span>
                </button>
              );
            })}
          </div>

          <div className="ed-flow-legend" aria-label="Flow shape key">
            <span><i className="is-screen" /> Screen</span>
            <span><i className="is-decision" /> Choice</span>
            <span><i className="is-system" /> System / State</span>
          </div>
        </div>

        <div className="fj-frames-stack">
          {visibleBoards.map((board) => (
            <JourneyCanvas key={board.id} board={board} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="ed-sv-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Full user journey board"
            data-lenis-prevent
            onClick={() => setModalOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <motion.div
              className="ed-sv-modal"
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: GALLERY_EASE }}
            >
              <div className="ed-sv-toolbar">
                <div className="ed-sv-toolbar-title">
                  <strong>User, Artist &amp; Admin Journeys — Full Board</strong>
                </div>
                <motion.button
                  type="button"
                  className="ed-sv-tool-btn is-close"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setModalOpen(false)}
                  aria-label="Close board"
                >
                  <X size={16} />
                </motion.button>
              </div>
              <div className="ed-sv-scroll" data-lenis-prevent>
                <div className="fj-frames-stack" style={{ width: '100%' }}>
                  {activeBoards.map((board) => (
                    <JourneyCanvas key={`modal-${board.id}`} board={board} />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
