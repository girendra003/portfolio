export type Project = {
  title: string;
  category: string;
  description: string;
  tools: string[];
  outcome: string;
  detail: string;
  kind: "pipeline" | "identity" | "stream" | "search" | "chain" | "proof";
};
export const projects: Project[] = [
  {
    title: "Automated trading account opening",
    category: "PACE · FINANCIAL INFRASTRUCTURE",
    description:
      "Engineered a CDSL-integrated onboarding pipeline with real-time NSE, BSE, and MCX registration, bringing account opening to 3–4 minutes and reducing operational costs by 60%.",
    tools: ["Go", "CDSL", "NSE / BSE / MCX"],
    outcome: "3–4 min account opening",
    kind: "pipeline",
    detail:
      "Engineered an automated trading account pipeline integrating CDSL with real-time NSE, BSE and MCX registration. The automated flow brought account opening to 3–4 minutes and reduced operational costs by 60%.",
  },
  {
    title: "KYC onboarding and operations visibility",
    category: "PACE · KYC PLATFORM",
    description:
      "Owned end-to-end development of KYC onboarding and admin dashboards tracking real-time application states for over 162,000 active users.",
    tools: ["Go", "KYC", "Admin dashboards"],
    outcome: "162,000+ active users",
    kind: "identity",
    detail:
      "Owned end-to-end development of the KYC onboarding system and admin dashboards that track real-time application states for over 162,000 active users. The work improved operational visibility and supported faster issue resolution across teams.",
  },
  {
    title: "Fault-tolerant Kafka webhook processing",
    category: "PACE · EVENT-DRIVEN SYSTEMS",
    description:
      "Designed a Kafka webhook pipeline with batch-processing worker pools to preserve events during database downtime.",
    tools: ["Kafka", "Go", "Worker pools"],
    outcome: "Event persistence during database downtime",
    kind: "stream",
    detail:
      "Designed a fault-tolerant Kafka webhook pipeline with a batch-processing worker pool. In this project, the pipeline ensured zero data loss during database downtime, enabling event persistence and uninterrupted analytics processing.",
  },
  {
    title: "Financial contract search with Redis Search",
    category: "PACE · SEARCH INFRASTRUCTURE",
    description:
      "Implemented Redis Search for low-latency, platform-wide financial contract discovery.",
    tools: ["Redis Search", "Financial data"],
    outcome: "Platform-wide contract discovery",
    kind: "search",
    detail:
      "Implemented Redis Search to enable low-latency financial contract discovery across the platform.",
  },
  {
    title: "Unblock",
    category: "INDEPENDENT · JUNE–JULY 2024",
    description:
      "Blockchain-powered academic event approvals with verifiable records.",
    tools: ["Next.js", "Ethereum", "Smart contracts"],
    outcome: "Led a team of 3",
    kind: "chain",
    detail:
      "Led a three-member team to build a blockchain-powered event management platform for transparent academic approvals. Designed decentralized event verification using Next.js and Ethereum, with smart contract-driven approval workflows and immutable audit trails.",
  },
  {
    title: "ZkLend",
    category: "HACKATHON · FEBRUARY 2025",
    description:
      "Exploring zero-knowledge proofs through a crypto lending application.",
    tools: ["ZKP", "Crypto lending"],
    outcome: "IITD zkFHE runner-up · ₹25K",
    kind: "proof",
    detail:
      "Built ZkLend, a ZKP-based crypto lending application, for the IITD zkFHE Hackathon in February 2025. Won runner-up and a ₹25K prize.",
  },
];
