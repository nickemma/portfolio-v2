"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const paper = {
    cyan: "bg-cyan",
    amber: "bg-[#fbbf24]",
    green: "bg-[#7dff66]",
    white: "bg-primary",
};

type Ticket = { problem: string; fix: string; tone: keyof typeof paper };

/** Two tickets per day. `fix` appears once the ticket is resolved. */
const week: { day: string; tickets: Ticket[] }[] = [
    {
        day: "Mon",
        tickets: [
            { problem: "Search slows to a crawl at peak", fix: "traced, then batched", tone: "white" },
            { problem: "An API key leaked in a commit", fix: "rotated and audited", tone: "amber" },
        ],
    },
    {
        day: "Tue",
        tickets: [
            { problem: "A shard drops out, results go missing", fix: "coverage declared", tone: "cyan" },
            { problem: "Retry charged the customer twice", fix: "idempotency key", tone: "white" },
        ],
    },
    {
        day: "Wed",
        tickets: [
            { problem: "The leader dies mid‑write", fix: "new leader elected", tone: "green" },
            { problem: "Production no longer matches the config", fix: "drift repaired", tone: "cyan" },
        ],
    },
    {
        day: "Thu",
        tickets: [
            { problem: "One tenant burns every token", fix: "budget enforced", tone: "amber" },
            { problem: "Alert fires, nothing to follow", fix: "trace linked", tone: "white" },
        ],
    },
    {
        day: "Fri",
        tickets: [
            { problem: "An AI agent asks for admin access", fix: "denied by default", tone: "cyan" },
            { problem: "A mentee is stuck on their first PR", fix: "reviewed together", tone: "green" },
        ],
    },
];

/** Where each ticket lies in the pile, in board cells: [column, row, tilt]. */
const pileWide = [
    [2.1, 0.15, -8], [0.8, 0.75, 6], [3.2, 0.05, 9], [0.15, 0.1, -11], [1.6, 0.95, -5],
    [2.9, 0.9, 12], [1.25, 0, 7], [3.9, 0.6, -7], [2.4, 0.55, 4], [0.35, 0.95, -4],
];
const pileNarrow = [
    [0.7, 0.4, 7], [0.1, 1.1, -8], [0.9, 1.5, -6], [0.35, 0.1, 5], [0.15, 2.5, 9],
    [0.85, 2.7, -10], [0.45, 1.9, 4], [0.1, 3.6, -6], [0.8, 3.7, 8], [0.4, 3.1, -3],
];

const wideQuery = "(min-width: 768px)";
const subscribe = (onChange: () => void) => {
    const media = window.matchMedia(wideQuery);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
};

export default function WeekBoard() {
    const boardRef = useRef<HTMLDivElement>(null);
    const inView = useInView(boardRef, { once: true, amount: 0.35 });
    const [sorted, setSorted] = useState(false);
    const [touched, setTouched] = useState(false);
    const reduced = useReducedMotion();
    const wide = useSyncExternalStore(
        subscribe,
        () => window.matchMedia(wideQuery).matches,
        () => true,
    );

    // Resolve the pile once by itself when it scrolls into view,
    // unless the visitor starts playing with it first.
    useEffect(() => {
        if (touched || !inView) return;
        const timer = setTimeout(() => setSorted(true), reduced ? 0 : 1700);
        return () => clearTimeout(timer);
    }, [touched, inView, reduced]);

    return (
        <section id="week" className="relative z-10 overflow-x-clip px-8 md:px-14 pt-16 pb-28">
            <div className="mb-10">
                <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] text-primary tracking-[0.02em] leading-[0.92] mb-6">
                    HAND ME THE ROUGH WEEK.
                </h2>
                <div className="flex items-center justify-between gap-6">
                    <p className="text-[1rem] text-grey">
                        {sorted
                            ? "An example week, resolved."
                            : "An example week. Drag the tickets around."}
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setTouched(true);
                            setSorted(!sorted);
                        }}
                        className="font-mono text-[0.8rem] min-h-11 shrink-0 border border-cyan text-cyan px-5
                                   hover:bg-cyan hover:text-bg transition-colors duration-200"
                    >
                        {sorted ? "injectChaos()" : "reconcile()"}
                    </button>
                </div>
            </div>

            <div
                ref={boardRef}
                className="grid grid-cols-[2.5rem_1fr_1fr] gap-3 md:gap-4 md:grid-flow-col md:grid-cols-5 md:grid-rows-[auto_1fr_1fr]"
            >
                {week.map(({ day, tickets }, d) => (
                    <Fragment key={day}>
                        <motion.div
                            initial={false}
                            animate={{ opacity: sorted ? 1 : 0 }}
                            transition={{ delay: sorted ? 0.25 + d * 0.06 : 0 }}
                            className="border-t border-cyan pt-2 font-mono text-[0.8rem] text-cyan"
                        >
                            {day}
                        </motion.div>
                        {tickets.map((ticket, n) => {
                            const i = d * 2 + n;
                            const [x, y, tilt] = (wide ? pileWide : pileNarrow)[i];
                            const [col, row] = wide ? [d, n] : [n, d];
                            return (
                                <motion.div
                                    key={ticket.problem}
                                    drag={!sorted}
                                    dragMomentum={false}
                                    onDragStart={() => setTouched(true)}
                                    whileDrag={{ scale: 1.05, zIndex: 30, cursor: "grabbing" }}
                                    initial={false}
                                    animate={
                                        sorted
                                            ? { x: "0%", y: "0%", rotate: 0 }
                                            : {
                                                  x: `${(x - col) * 106}%`,
                                                  y: `${(y - row) * 108}%`,
                                                  rotate: tilt,
                                              }
                                    }
                                    transition={{ type: "spring", stiffness: 120, damping: 17, delay: i * 0.045 }}
                                    style={{ zIndex: (i * 7) % 10 }}
                                    className={cn(
                                        "relative flex min-h-[9.5rem] md:min-h-0 md:aspect-[4/3] touch-pan-y flex-col justify-between gap-3 p-3 md:p-4",
                                        "font-code font-medium text-bg shadow-[0_12px_18px_-8px_rgba(0,0,0,0.7)]",
                                        !sorted && "cursor-grab select-none",
                                        paper[ticket.tone],
                                    )}
                                >
                                    <span className="text-[0.84rem] md:text-[0.8rem] lg:text-[0.98rem] leading-snug">
                                        {ticket.problem}
                                    </span>
                                    <motion.span
                                        initial={false}
                                        animate={{ opacity: sorted ? 1 : 0 }}
                                        transition={{ delay: sorted ? 0.8 + i * 0.07 : 0, duration: 0.2 }}
                                        className="flex items-start gap-2 border-t border-bg/30 pt-2 text-[0.8rem] leading-tight"
                                    >
                                        <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0">
                                            <motion.path
                                                d="M3 13l6 6L21 5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                                initial={false}
                                                animate={{ pathLength: sorted ? 1 : 0 }}
                                                transition={{ delay: sorted ? 0.8 + i * 0.07 : 0, duration: 0.3 }}
                                            />
                                        </svg>
                                        {ticket.fix}
                                    </motion.span>
                                </motion.div>
                            );
                        })}
                    </Fragment>
                ))}
            </div>
        </section>
    );
}
