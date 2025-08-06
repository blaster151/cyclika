/**
 * SpilloverBuffer<T>
 *
 * Handles overflow in high-throughput systems by redirecting excess items to a fallback structure.
 *
 * Use Case Examples:
 * - Temporarily shifts excess into a slower/larger store (disk, database, or long-term queue).
 *
 * Composition:
 * - Primary fixed-capacity buffer + Secondary overflow target (another buffer or external handler).
 */
import { RingBuffer } from '../index';

export class SpilloverBuffer<T> {
  constructor(
    private primary: RingBuffer<T>,
    private fallback: { push: (item: T) => void }
  ) {}

  push(item: T): boolean {
    if (this.primary.push(item)) return true;
    this.fallback.push(item);
    return false;
  }

  pop(): T | undefined {
    return this.primary.pop();
  }

  getPrimary() {
    return this.primary;
  }
}