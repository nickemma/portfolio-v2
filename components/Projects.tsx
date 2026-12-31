import ScrollReveal from "./ScrollReveal";

type Project = {
    num: string;
    name: string;
    tagline: string;
    href: string;
    status: "complete" | "research" | "partial" | "building" | "design";
    desc?: string;
    metric?: string;
    tags?: string[];
};

const projects: Project[] = [
    {
        num: "PROJECT.01",
        name: "MERIDIAN",
        tagline: "Per-Request Consistency Key-Value Store",
        desc: "A key-value store where consistency is a per-request choice — not a cluster-wide setting. Strong via Raft, causal via vector clocks, eventual via async gossip, all over one keyspace. I wrote the Raft engine from scratch, on a storage engine in Rust. A three-node research prototype: designed for geo-distribution, tested on one machine so far.",
        metric: "Raft from scratch + Rust LSM storage",
        tags: ["Go", "Rust", "Raft", "gRPC", "Chaos Engineering"],
        href: "https://github.com/nickemma/meridian",
        status: "research",
    },
    {
        num: "PROJECT.02",
        name: "LATTICE",
        tagline: "Distributed Search & Retrieval Platform",
        desc: "A hybrid search platform whose responses declare their own coverage — shards queried versus shards answered — instead of silently returning partial results. BM25 and vector retrieval with reciprocal-rank fusion, Kafka ingest, and OpenSearch. In a controlled experiment on one million documents, merging the index from 35 segments to 6 cut p99 for a common search term from about 100 ms to 50 ms. A phrase search didn't improve.",
        metric: "5,000 of 5,000 responses reported the lost shard",
        tags: ["Go", "OpenSearch", "Kafka", "Kubernetes", "Chaos Engineering"],
        href: "https://github.com/nickemma/lattice",
        status: "complete",
    },
];

export default function ProjectsCardsViewProgram() {
    return (
        <section id="projects" className="relative z-10 py-28 px-8 md:px-14">
            <ScrollReveal>
                <div className="flex items-baseline gap-6 mb-16">
                    <span className="font-mono text-[0.62rem] text-cyan tracking-[0.22em] uppercase whitespace-nowrap">
                        02 / Selected Work
                    </span>
                    <h2 className="font-display text-[clamp(2.4rem,4.5vw,3.8rem)] text-primary tracking-[0.03em] leading-none">
                        SYSTEMS BUILT
                    </h2>
                    <div className="flex-1 h-px bg-cyan/10" />
                </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-cyan/10">
                {projects.map((p, i) => (
                    <ScrollReveal key={p.num} delay={i * 80}>
                        <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="proj-card flex flex-col bg-bg p-10 h-full
                                       hover:bg-bg-3 transition-colors duration-300
                                       no-underline group"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <div className="font-mono text-[0.58rem] text-muted tracking-[0.1em]">
                                    {p.num}
                                </div>
                                {p.status === "building" ? (
                                    <span className="flex items-center gap-1.5 font-mono text-[0.55rem] text-neon-green tracking-[0.12em] uppercase">
                                        <span className="w-[6px] h-[6px] rounded-full bg-neon-green pulse-dot" />
                                        Building in public
                                    </span>
                                ) : p.status === "partial" ? (
                                    <span className="font-mono text-[0.55rem] text-cyan tracking-[0.12em] uppercase">
                                        Partial release
                                    </span>
                                ) : p.status === "research" ? (
                                    <span className="font-mono text-[0.55rem] text-amber-400 tracking-[0.12em] uppercase">
                                        Research prototype
                                    </span>
                                ) : p.status === "complete" ? (
                                    <span className="font-mono text-[0.55rem] text-neon-green tracking-[0.12em] uppercase">
                                        Complete
                                    </span>
                                ) : null}
                            </div>

                            <h3 className="font-display text-[2rem] text-primary tracking-[0.04em] leading-none mb-2">
                                {p.name}
                            </h3>

                            <div className="font-mono text-[0.65rem] text-cyan tracking-[0.1em] mb-5">
                                — {p.tagline}
                            </div>

                            <p className="text-[0.88rem] text-grey leading-[1.8] mb-5 flex-1">
                                {p.desc}
                            </p>

                            <div className="font-mono text-[0.68rem] text-neon-green flex items-center gap-2 mb-5">
                                <span className="text-[0.55rem]">▸</span>
                                {p.metric}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {p.tags?.map((t) => (
                                    <span
                                        key={t}
                                        className="font-code text-[0.65rem] text-muted border border-cyan/10
                                                   px-2.5 py-1 group-hover:text-grey
                                                   group-hover:border-muted transition-all duration-200"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </a>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
