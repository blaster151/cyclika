/**
 * SplitReadBuffer<T>
 *
 * One producer writes to a ring buffer, but multiple consumers each have their own read pointer and consume at their own pace.
 *
 * Use Case Examples:
 * - Multi-subscriber logging systems: each consumer can read at their own pace without interfering with others.
 *
 * Benefit:
 * - Consumers don’t interfere with each other’s progress.
 */
import { RingBuffer } from '../index';

export class SplitReadBuffer<T> {
  private consumers: Map<string, number> = new Map();

  constructor(private buffer: RingBuffer<T>) {}

  registerConsumer(id: string) {
    this.consumers.set(id, 0);
  }

  push(item: T) {
    this.buffer.push(item);
  }

  read(id: string): T | undefined {
    const idx = this.consumers.get(id);
    if (idx === undefined) throw new Error(`Consumer ${id} not registered`);
    const arr = this.buffer.toArray();
    if (idx < arr.length) {
      const item = arr[idx];
      this.consumers.set(id, idx + 1);
      return item;
    }
    return undefined;
  }

  getBuffer() {
    return this.buffer;
  }
}