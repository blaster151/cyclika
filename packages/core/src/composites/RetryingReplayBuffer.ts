/**
 * RetryingReplayBuffer<T>
 *
 * Replays past events with retry or backoff behavior for transient consumers.
 *
 * Use Case Examples:
 * - Temporary network loss, event sourcing, fault tolerance.
 *
 * Composition:
 * - Ringbuffer + policy to replay recent items when a consumer reconnects.
 */
import { RingBuffer } from '../index';

export class RetryingReplayBuffer<T> {
  constructor(
    private buffer: RingBuffer<T>
  ) {}

  push(item: T) {
    this.buffer.push(item);
  }

  // Returns the last N items for replay (e.g., on reconnect)
  replay(n: number): T[] {
    const arr = this.buffer.toArray().filter(x => x !== undefined) as T[];
    return arr.slice(-n);
  }

  // Optionally, replay all
  replayAll(): T[] {
    return this.buffer.toArray().filter(x => x !== undefined) as T[];
  }

  // Optionally, pop for normal consumption
  pop(): T | undefined {
    return this.buffer.pop();
  }

  getBuffer() {
    return this.buffer;
  }
}