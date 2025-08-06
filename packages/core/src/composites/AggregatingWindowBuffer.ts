/**
 * AggregatingWindowBuffer<T, R>
 *
 * Applies sliding window aggregation (mean, max, sum, etc.) over recent items.
 *
 * Use Case Examples:
 * - Real-time metrics, trend analysis, sensor smoothing.
 *
 * Composition:
 * - Ringbuffer + Aggregator function + optional window resizer.
 */
import { RingBuffer } from '../index';

export class AggregatingWindowBuffer<T, R> {
  constructor(
    private buffer: RingBuffer<T>,
    private aggregator: (window: T[]) => R
  ) {}

  push(item: T) {
    this.buffer.push(item);
  }

  aggregate(): R {
    return this.aggregator(this.buffer.toArray().filter(x => x !== undefined) as T[]);
  }

  resize(newCapacity: number) {
    this.buffer.resize(newCapacity);
  }

  toArray(): T[] {
    return this.buffer.toArray().filter(x => x !== undefined) as T[];
  }
}