"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ECOSYSTEM_NODES, LEADERSHIP_PHASES } from "@/data/principal";
import { MaskedText } from "@/components/MaskedText";

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
) {
  const sweep = endDeg - startDeg;
  if (sweep >= 359.9) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
  }
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArcFlag = sweep <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}

export function LeadershipJourney() {
  const [activeIndex, setActiveIndex] = useState(2);
  const currentPhase = LEADERSHIP_PHASES[activeIndex];

  const cx = 220;
  const cy = 220;
  const radius = 148;
  const activeArcPath = describeArc(
    cx,
    cy,
    radius,
    currentPhase.arcStartDeg,
    currentPhase.arcEndDeg
  );

  return (
    <section
      id="journey"
      className="adaptive-section bg-[#EAE6DC] py-20 md:py-32 px-5 sm:px-6 md:px-14 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>Leadership Trajectory</span>
          </div>

          <MaskedText
            as="h2"
            lines={[
              "Retooling Engineering Education",
              "With Applied Research.",
            ]}
            className="adaptive-section-heading font-light text-[clamp(1.85rem,3.9vw,3.35rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
          />
        </div>

        <div className="adaptive-journey-divider border-t border-[#D6D2C7] my-10 md:my-12" />

        {/* Phase Pill Tabs with Sliding layoutId Background */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {LEADERSHIP_PHASES.map((phase, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`adaptive-touch-btn relative rounded-full px-5 sm:px-6 py-3 min-h-[44px] text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-300 cursor-pointer border ${
                  isSelected
                    ? "text-white border-[#284599]"
                    : "text-[#42413D] border-[#D6D2C7] hover:border-[#284599]/60 hover:text-[#181817]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activePhasePill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-[#284599] -z-0"
                  />
                )}
                <span className="relative z-10">{phase.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Content + Minimalist Orbital SVG Ecosystem Diagram */}
        <div className="adaptive-journey-grid mt-12 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6 min-h-[280px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhase.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#284599]">
                  {currentPhase.period}
                </div>
                <h3 className="mt-4 font-light text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.14] tracking-[-0.025em] text-[#181817]">
                  {currentPhase.headline}
                </h3>
                <p className="mt-6 text-[15px] md:text-[16px] leading-[1.7] text-[#42413D] max-w-[560px]">
                  {currentPhase.description}
                </p>

                <div className="mt-10 pt-8 border-t border-[#D6D2C7] grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {currentPhase.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-editorial font-light text-3xl tracking-[-0.03em] text-[#181817]">
                        {m.value}
                      </div>
                      <div className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-[#7A776F]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Circular Institutional Ecosystem SVG (overflow-proof viewBox) */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="adaptive-journey-diagram relative w-full max-w-[500px] aspect-[660/440]">
              <svg
                viewBox="-110 0 660 440"
                className="w-full h-full"
                role="img"
                aria-label={`Institutional ecosystem diagram for ${currentPhase.period}`}
              >
                {/* Outer reference ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius + 32}
                  fill="none"
                  stroke="#D6D2C7"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                {/* Main base ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="#D6D2C7"
                  strokeWidth="1.25"
                />
                {/* Active Cobalt Arc */}
                <motion.path
                  key={currentPhase.id}
                  d={activeArcPath}
                  fill="none"
                  stroke="#284599"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

                {/* Radial spokes to active nodes */}
                {ECOSYSTEM_NODES.map((node) => {
                  const pos = polarToCartesian(cx, cy, radius, node.angleDeg);
                  const isActive = currentPhase.activeNodes.includes(node.id);
                  return (
                    <line
                      key={`spoke-${node.id}`}
                      x1={cx}
                      y1={cy}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isActive ? "#284599" : "#D6D2C7"}
                      strokeOpacity={isActive ? 0.28 : 0.45}
                      strokeWidth={isActive ? 1.2 : 0.8}
                      style={{ transition: "stroke 0.4s ease, stroke-opacity 0.4s ease" }}
                    />
                  );
                })}

                {/* Center Emblem */}
                <circle
                  cx={cx}
                  cy={cy}
                  r="58"
                  fill="#F4F1EA"
                  stroke="#D6D2C7"
                  strokeWidth="1"
                />
                <text
                  x={cx}
                  y={cy - 4}
                  textAnchor="middle"
                  fill="#7A776F"
                  fontSize="10"
                  letterSpacing="0.14em"
                  className="uppercase font-medium"
                >
                  ACTIVE
                </text>
                <text
                  x={cx}
                  y={cy + 16}
                  textAnchor="middle"
                  fill="#181817"
                  fontSize="18"
                  fontWeight="300"
                  style={{
                    fontFamily:
                      'var(--font-plus-jakarta), "Plus Jakarta Sans", system-ui, sans-serif',
                  }}
                >
                  {currentPhase.activeNodes.length}/6 Pillars
                </text>

                {/* Perimeter Nodes */}
                {ECOSYSTEM_NODES.map((node) => {
                  const pos = polarToCartesian(cx, cy, radius, node.angleDeg);
                  const labelPos = polarToCartesian(
                    cx,
                    cy,
                    radius + 46,
                    node.angleDeg
                  );
                  const isActive = currentPhase.activeNodes.includes(node.id);

                  const anchor =
                    Math.abs(Math.cos((node.angleDeg * Math.PI) / 180)) < 0.2
                      ? "middle"
                      : Math.cos((node.angleDeg * Math.PI) / 180) > 0
                        ? "start"
                        : "end";

                  return (
                    <g key={node.id}>
                      <motion.circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 9 : 5.5}
                        fill={isActive ? "#284599" : "#EAE6DC"}
                        stroke={isActive ? "#284599" : "#7A776F"}
                        strokeWidth={isActive ? 2 : 1.2}
                        animate={{
                          scale: isActive ? 1 : 0.9,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 26,
                        }}
                      />
                      {isActive && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r={16}
                          fill="none"
                          stroke="#284599"
                          strokeOpacity="0.28"
                          strokeWidth="1"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4 }}
                        />
                      )}
                      <text
                        x={labelPos.x}
                        y={labelPos.y + 4}
                        textAnchor={anchor}
                        fill={isActive ? "#181817" : "#7A776F"}
                        fontSize="11"
                        fontWeight={isActive ? "500" : "400"}
                        letterSpacing="0.08em"
                        className="uppercase transition-colors duration-300"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
