/**
 * TemporalTagBuffer<T>
 *
 * Associates each item with a timestamp or logical tick.
 *
 * Use Case Examples:
 * - Correlating items by time windows (e.g., sliding aggregations, joins, or visualization timelines).
 * - Often paired with SlidingWindowJoinBuffer for temporal joins.
 *
 * Benefit:
 * - Enables efficient time-based queries, windowing, and event correlation.
 */
import { RingBuffer } from '../index';

export interface TemporalTag<T> {
  timestamp: number;
  value: T;
}

export class TemporalTagBuffer<T> {
  private buffer: RingBuffer<TemporalTag<T>>;

  constructor(
    capacity: number,
    bufferFactory: (capacity: number) => RingBuffer<TemporalTag<T>>
  ) {
    this.buffer = bufferFactory(capacity);
  }

  push(value: T, timestamp = Date.now()) {
    this.buffer.push({ value, timestamp });
  }

  pop(): TemporalTag<T> | undefined {
    return this.buffer.pop();
  }

  toArray(): TemporalTag<T>[] {
    return this.buffer.toArray();
  }

  get size() {
    return this.buffer.size;
  }
}