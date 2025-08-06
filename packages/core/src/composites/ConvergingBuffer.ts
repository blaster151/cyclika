/**
 * ConvergingBuffer<T>
 *
 * Merges multiple buffers into a single output buffer. Watches N upstream buffers and merges their incoming items into a unified ring buffer.
 * Can apply interleaving, prioritization, tagging, or batch shaping policies.
 *
 * Use Case Examples:
 * - Multi-stream ingest
 * - Sensor fusion
 * - Interleaving chat or telemetry sources
 * - Combining priority queues
 *
 * Composition:
 * - N input buffers + 1 output buffer + convergence policy.
 */
export interface IRingBuffer<T> {
  write(item: T): void;
  read(): T | undefined;
  size(): number;
  clear(): void;
}

export interface IConvergencePolicy<T> {
  chooseSource(sources: IRingBuffer<T>[]): number | null; // index of next source
}

export class ConvergingBuffer<T> implements IRingBuffer<T> {
  constructor(
    private sources: IRingBuffer<T>[],
    private output: IRingBuffer<T>,
    private policy: IConvergencePolicy<T>
  ) {}

  tick(): void {
    const index = this.policy.chooseSource(this.sources);
    if (index === null) return;

    const item = this.sources[index].read();
    if (item !== undefined) {
      this.output.write(item);
    }
  }

  read(): T | undefined {
    return this.output.read();
  }

  write(): void {
    throw new Error("Cannot write directly to ConvergingBuffer.");
  }

  size(): number {
    return this.output.size();
  }

  clear(): void {
    this.output.clear();
  }
}

// Example convergence policy: Round Robin
export class RoundRobinPolicy<T> implements IConvergencePolicy<T> {
  private lastIndex = -1;

  chooseSource(sources: IRingBuffer<T>[]): number | null {
    const len = sources.length;
    for (let i = 0; i < len; i++) {
      this.lastIndex = (this.lastIndex + 1) % len;
      const candidate = sources[this.lastIndex];
      if (candidate.size() > 0) return this.lastIndex;
    }
    return null;
  }
}