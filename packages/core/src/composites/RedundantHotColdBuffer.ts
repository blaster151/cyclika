/**
 * RedundantHotColdBuffer<T>
 *
 * Keep the same data in two different ring buffers, one optimized for fast consumption (hot) and the other for durability/archiving (cold).
 *
 * Use Case Examples:
 * - Hot buffer in lock-free memory for low-latency readers; cold buffer flushed to disk periodically.
 *
 * Benefit:
 * - Low latency for consumers and guaranteed persistence without slowing the producer.
 */
import { RingBuffer } from '../index';

export class RedundantHotColdBuffer<T> {
  constructor(
    private hot: RingBuffer<T>,
    private cold: RingBuffer<T>
  ) {}

  push(item: T) {
    this.hot.push(item);
    this.cold.push(item);
  }

  popHot(): T | undefined {
    return this.hot.pop();
  }

  popCold(): T | undefined {
    return this.cold.pop();
  }

  getHotBuffer() {
    return this.hot;
  }

  getColdBuffer() {
    return this.cold;
  }
}