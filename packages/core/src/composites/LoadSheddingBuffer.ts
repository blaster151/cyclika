/**
 * LoadSheddingBuffer<T>
 *
 * Use multiple buffers as escape valves during bursts.
 *
 * Use Case Examples:
 * - Main buffer for high-priority data, spillover buffer for lower priority or partial data, drop any remaining overflow.
 *
 * Benefit:
 * - Partial degradation instead of total collapse under overload.
 */
import { RingBuffer } from '../index';

export class LoadSheddingBuffer<T> {
  constructor(
    private main: RingBuffer<T>,
    private spillover: RingBuffer<T>
  ) {}

  push(item: T): boolean {
    if (this.main.push(item)) return true;
    if (this.spillover.push(item)) return true;
    // Drop if both full
    return false;
  }

  popMain(): T | undefined {
    return this.main.pop();
  }

  popSpillover(): T | undefined {
    return this.spillover.pop();
  }

  getMainBuffer() {
    return this.main;
  }

  getSpilloverBuffer() {
    return this.spillover;
  }
}