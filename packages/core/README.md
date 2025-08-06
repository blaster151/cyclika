# Cyclika Monorepo

A future-proof monorepo for Cyclika, featuring:

- **@cyclika/core**: Core ring buffer and policies (TypeScript, ESM+CJS)
- **@cyclika/lab**: React visualizer playground (Vite + React + TS)
- **@cyclika/utils**: Shared helpers for Rx, animators, etc. (optional)

## Composite Buffer Patterns

| Structure Name                   | Concept                                              | Use Case Examples                                      |
|----------------------------------|-----------------------------------------------------|--------------------------------------------------------|
| PolicyTieredBuffer               | Cascade events to successively larger buffers w/ different policies | Hot cache + cold archive                               |
| PriorityLayeredBuffer            | Priority queue w/ layered ring buffers               | Thread scheduling, QoS pipelines                       |
| EventFunnelBuffer                | Merge multiple event sources by timestamp or priority| Timeline compositing, media sync, unified stream merging|
| SlidingWindowJoinBuffer          | Correlate two event types within a time window       | Double-tap detection, sensor fusion, AV alignment      |
| RedundantHotColdBuffer           | Keep the same data in two ring buffers (hot/cold)    | Low-latency + durable logging, memory+disk buffering   |
| MultiSizeRetryBuffer             | Progressively larger buffers for retry/back-off      | Exponential back-off for failed network messages       |
| FilterBeforeCommitBuffer         | Feed a temp buffer into a long-term one only if events pass a filter | Security audit, noise filtering                        |
| SplitReadBuffer                  | Multiple consumers each have their own read pointer  | Multi-subscriber logging, independent consumers        |
| LoadSheddingBuffer               | Use multiple buffers as escape valves during bursts  | Partial degradation, overload protection               |
| LockStepMultiTrackBuffer         | Multiple same-sized buffers indexed in sync          | Sensor fusion, AV streams, time-aligned logging        |
| VersionedTimeTravelBuffer        | Each slot holds multiple versions for time-travel queries | Real-time collab editors, fast rewind                 |
| VersionedTimeTravelBufferFull    | Maintains a timeline of versions, supports snapshot, rollback, pruning | Undo/redo, event sourcing, time-travel debugging      |
| TemporalTagBuffer                | Associates each item with a timestamp or logical tick | Sliding aggregations, joins, visualization timelines   |
| SpilloverBuffer                  | Redirects overflow to a fallback buffer or handler   | Disk spill, DB overflow, async queueing                |
| PartitionedBuffer                | Divides items into N ring buffers by partition fn    | Load balancing, sharding, topic separation             |
| HybridPushPullBuffer             | Supports both push-based (events) and pull-based (iteration) consumption | Reactive/async bridge, event streaming                |
| AggregatingWindowBuffer          | Sliding window aggregation over recent items         | Real-time metrics, trend analysis, sensor smoothing    |
| RetryingReplayBuffer             | Replays past events with retry/backoff for consumers | Network loss, event sourcing, fault tolerance          |
| BufferedSwitchboard              | Message router with named buffers and routing policy | Per-user/session buffers, topic routing, sharded pipelines |
| ConvergingBuffer                 | Merges multiple buffers into a unified output buffer | Multi-stream ingest, sensor fusion, interleaving sources |
| MirrorBuffer (commented out)     | Observes/transforms another buffer's events into a secondary buffer (requires event hooks) | Logging, filtering, visualization, audit               |

## Pattern Redundancies & Generalizations

- **SpilloverBuffer** and **LoadSheddingBuffer** are nearly identical if the fallback is a buffer. If the fallback is a handler (e.g., disk, DB), SpilloverBuffer is more general.
- **PartitionedBuffer** is a numeric-keyed generalization of ShardedBuffer. You could merge these into a single, generic partitioning buffer.
- Many patterns can be composed or parameterized for more advanced use cases (e.g., meta-buffers, multi-stage pipelines).
- **MirrorBuffer** is commented out until event hooks or a more granular observer API is available in the core buffer.

## Structure

```
cyclika/
├── packages/
│   ├── core/
│   ├── lab/
│   └── utils/
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

- Use `pnpm install` to bootstrap all workspaces.
- Each package has its own README and build/test scripts.