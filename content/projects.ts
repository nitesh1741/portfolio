import type {
  DevOpsItem,
  LabItem,
  LanguageSkill,
  CloudSkill,
  ProjectCaseStudy,
  ProjectListItem,
} from "@/lib/types";

export const featuredProjectSlugs = ["nebula-engine"] as const;

export const projectList: ProjectListItem[] = [
  {
    slug: "nebula-engine",
    title: "Nebula Engine",
    description:
      "A high-throughput event streaming platform engineered for sub-millisecond latency and massive horizontal scalability.",
    label: "Project 01 // Core Infrastructure",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEmKsDtVFacsZIJ3q4GYoQiOypMUE8GqsZH7Zdfm0XOXtVU4kmpUAsLgCypI9kZTlFTXCkWac-DjKk2PQYRQYw4UaoYKR2XHYIHEigfdp8LXaCV73b0a-4Yt7NvuyjPdKAQQWYN189eWU1oKFdb-gm_fd3SVWUA28nSYkmj73pJsHBXUUmOc7lkQKtAv_vSSn3f0Gru7MVvajyP59WYexx1LJGpAffH13W1sDq2ZZPTJKZvhy_BNWYhxuMrfWFddf-xAHFizKRLGq8",
    imageAlt: "Abstract glowing circuit board and networking nodes",
  },
];

export const caseStudies: Record<string, ProjectCaseStudy> = {
  "nebula-engine": {
    slug: "nebula-engine",
    title: "Nebula Engine.",
    subtitle: "A high-throughput event streaming platform engineered for sub-millisecond latency and massive horizontal scalability.",
    description:
      "A high-throughput event streaming platform engineered for sub-millisecond latency and massive horizontal scalability.",
    label: "Project 01 // Core Infrastructure",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEmKsDtVFacsZIJ3q4GYoQiOypMUE8GqsZH7Zdfm0XOXtVU4kmpUAsLgCypI9kZTlFTXCkWac-DjKk2PQYRQYw4UaoYKR2XHYIHEigfdp8LXaCV73b0a-4Yt7NvuyjPdKAQQWYN189eWU1oKFdb-gm_fd3SVWUA28nSYkmj73pJsHBXUUmOc7lkQKtAv_vSSn3f0Gru7MVvajyP59WYexx1LJGpAffH13W1sDq2ZZPTJKZvhy_BNWYhxuMrfWFddf-xAHFizKRLGq8",
    heroImageAlt: "Abstract glowing circuit board and networking nodes",
    metrics: [
      { value: "1.2M", label: "Events / Sec" },
      { value: "0.4ms", label: "Avg Latency" },
    ],
    problem: {
      paragraphs: [
        'Existing open-source streaming solutions struggled with "noisy neighbor" effects during peak traffic, leading to unpredictable latency spikes in microservice communication.',
        "As data volumes scaled, the cost of maintainability and resource consumption grew non-linearly, requiring a specialized architectural rethink.",
      ],
    },
    architecture: {
      title: "The Architecture.",
      paragraphs: [
        "Nebula Engine was built from the ground up to solve these inefficiencies. We implemented a zero-copy buffer strategy and a custom sharding algorithm to ensure linear performance.",
      ],
      bullets: [
        "Zero-copy message passing for CPU efficiency.",
        "Automated shard rebalancing without downtime.",
        "Multi-region active-active deployment.",
      ],
    },
    technicalCards: [
      {
        icon: "terminal",
        badge: "Primary Stack",
        title: "Go Runtime Optimization",
        body: "Utilized Go's low-level memory management and goroutines to handle millions of concurrent connections. We implemented a custom garbage collection tuning strategy to eliminate STW (Stop-The-World) pauses during high pressure.",
        tags: ["Concurrency", "Pointer Arithmetic", "GC Tuning"],
        span: "full",
      },
      {
        icon: "hub",
        title: "Kafka Mesh",
        body: "Serving as the persistent log layer, Apache Kafka was tuned for durability across heterogeneous clusters.",
      },
      {
        icon: "cloud_queue",
        title: "AWS Infrastructure",
        body: "Deployed via Terraform on EKS, leveraging Graviton2 instances for optimal price-performance ratio.",
      },
    ],
    benchmarks: [
      { value: "40%", label: "Cost Reduction" },
      { value: "99.99", label: "Uptime SLA" },
      { value: "10x", label: "Scale Cap" },
      { value: "2ms", label: "P99 Latency" },
    ],
    features: [
      {
        icon: "security",
        title: "End-to-End Encryption",
        body: "TLS 1.3 by default for all data in transit, with integrated secret management for stream consumers.",
      },
      {
        icon: "monitoring",
        title: "Real-time Observability",
        body: "Deep integration with Prometheus and Grafana for granular visibility into every shard's health.",
      },
      {
        icon: "extension",
        title: "Pluggable Adapters",
        body: "Extensible SDK for custom sinks and sources, supporting S3, BigQuery, and Elasticsearch.",
      },
    ],
    featuresHeading: "Built for Reliability.",
    featuresIntro:
      "The Nebula Engine isn't just a transport layer—it's the backbone of a resilient data ecosystem. We prioritized operational simplicity without sacrificing power.",
    sourceHref: "#",
    nextSlug: undefined,
    prevSlug: undefined,
  },
};

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return caseStudies[slug];
}

export function getAllProjectSlugs(): string[] {
  return Object.keys(caseStudies);
}

export const languages: LanguageSkill[] = [
  {
    order: "01",
    name: "Rust",
    description:
      "Memory safety without garbage collection. Used for systems-level performance.",
    proficiency: 95,
  },
  {
    order: "02",
    name: "Go",
    description:
      "Cloud-native concurrency and simplicity. Built for scalable microservices.",
    proficiency: 88,
  },
  {
    order: "03",
    name: "Python",
    description:
      "Rapid prototyping and data engineering. The glue of modern automation.",
    proficiency: 82,
  },
];

export const cloudSkills: CloudSkill[] = [
  { icon: "cloud", name: "AWS", level: "EXPERT" },
  { icon: "filter_drama", name: "Google Cloud", level: "INTERMEDIATE" },
  { icon: "dns", name: "DigitalOcean", level: "HOBBYIST" },
];

export const devOpsItems: DevOpsItem[] = [
  {
    icon: "token",
    title: "Kubernetes",
    description:
      "Orchestration of complex distributed systems at scale.",
  },
  {
    icon: "layers",
    title: "Docker",
    subtitle: "Containerization",
    description:
      "Standardizing development environments through OCI-compliant images.",
  },
  {
    icon: "architecture",
    title: "Terraform",
    description:
      "Declarative Infrastructure as Code for multi-cloud deployment.",
  },
];

export const labs: LabItem[] = [
  {
    id: "0x01",
    title: "Void-Shell",
    description:
      "A custom shell written in Rust focused on minimal memory footprint and fast execution.",
    tags: ["RUST", "CLI"],
  },
  {
    id: "0x02",
    title: "K8s-Watch",
    description:
      "Real-time visualization of pod lifecycle events via web-sockets and Go.",
    tags: ["GO", "K8S"],
  },
  {
    id: "0x03",
    title: "T-Form-Lint",
    description:
      "Experimental static analysis tool for large-scale Terraform modules.",
    tags: ["PYTHON", "IAC"],
  },
  {
    id: "0x04",
    title: "Log-Pulse",
    description:
      "Distributed logging sidecar for high-throughput microservice monitoring.",
    tags: ["RUST", "O11Y"],
  },
];
