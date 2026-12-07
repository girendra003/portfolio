"use client";
import { useState } from "react";
import {
  Radio,
  Layers3,
  Cpu,
  Database,
  Webhook,
  Pause,
  Play,
} from "lucide-react";
const nodes = [
  {
    title: "Webhook",
    subtitle: "Receive",
    icon: Webhook,
    detail:
      "An incoming event starts the flow. This diagram illustrates the roles in an event-driven webhook pipeline; it does not expose PACE’s production topology.",
  },
  {
    title: "Kafka",
    subtitle: "Persist events",
    icon: Radio,
    detail:
      "An event log decouples event intake from downstream processing. Kafka is part of the fault-tolerant webhook pipeline described in the resume.",
  },
  {
    title: "Consumer",
    subtitle: "Read events",
    icon: Layers3,
    detail:
      "Consumers read events for processing. Offset management and retry policy depend on the implementation and are not specified in the resume.",
  },
  {
    title: "Worker pool",
    subtitle: "Batch & process",
    icon: Cpu,
    detail:
      "A pool of workers processes batches of events. The resume confirms a batch-processing worker pool; this diagram does not claim a specific concurrency or batch size.",
  },
  {
    title: "Database",
    subtitle: "Store results",
    icon: Database,
    detail:
      "Processed data reaches persistent storage. When storage is unavailable, durable event retention can support recovery. The resume reports zero data loss during database downtime.",
  },
];
export function ArchitectureDiagram() {
  const [selected, setSelected] = useState(1);
  const [offline, setOffline] = useState(false);
  const [flowPaused, setFlowPaused] = useState(false);
  return (
    <div
      className={`architecture-panel ${offline ? "db-offline" : ""} ${flowPaused ? "flow-paused" : ""}`}
    >
      <div className="diagram-toolbar">
        <span className="mono">
          <span className="diagram-dot" />
          {offline ? "DATABASE PAUSED" : "EVENT FLOW"}
        </span>
        <div className="diagram-controls">
          <button
            onClick={() => setFlowPaused(!flowPaused)}
            aria-pressed={flowPaused}
          >
            {flowPaused ? <Play size={14} /> : <Pause size={14} />}
            {flowPaused ? "Resume flow" : "Pause flow"}
          </button>
          <button onClick={() => setOffline(!offline)} aria-pressed={offline}>
            {offline ? <Play size={14} /> : <Pause size={14} />}{" "}
            {offline ? "Restore database" : "Simulate database downtime"}
          </button>
        </div>
      </div>
      <div className="diagram-nodes">
        {nodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <div className="diagram-step" key={node.title}>
              <button
                className={`diagram-node ${selected === i ? "selected" : ""}`}
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                aria-label={`Explain ${node.title}`}
              >
                <Icon size={27} />
                <strong>{node.title}</strong>
                <span>
                  {offline && i === 4 ? "Unavailable" : node.subtitle}
                </span>
              </button>
              {i < 4 && (
                <div className={`diagram-wire wire-${i}`} aria-hidden="true">
                  <i />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="diagram-explanation" aria-live="polite">
        <div>
          <span className="mono accent">
            {offline ? "FAILURE MODE / ILLUSTRATIVE" : "COMPONENT DETAIL"}
          </span>
          <h3>
            {offline
              ? "The database pauses. Events remain."
              : nodes[selected].title}
          </h3>
        </div>
        <p>
          {offline
            ? "This conceptual mode stops the final delivery animation. A durable event log allows events to remain available while downstream storage recovers. It demonstrates the idea, not a live system or a guarantee for every Kafka configuration."
            : nodes[selected].detail}
        </p>
      </div>
      <p className="diagram-note">
        Illustrative architecture · Select a component to inspect its role. No
        live production data.
      </p>
    </div>
  );
}
