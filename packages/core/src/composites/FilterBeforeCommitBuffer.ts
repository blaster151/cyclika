/**
 * FilterBeforeCommitBuffer<T>
 *
 * Feed a small, temporary ring buffer into a larger, long-term one only if events pass a filter.
 *
 * Use Case Examples:
 * - Security system collects all login attempts in a small ring buffer, but only suspicious attempts are copied into the large audit buffer.
 *
 * Benefit:
 * - Avoids polluting long-term storage with noise.
 */
import { RingBuffer } from '../index';

export class FilterBeforeCommitBuffer<T> {
  constructor(
    private temp: RingBuffer<T>,
    private longTerm: RingBuffer<T>,
    private filter: (item: T) => boolean
  ) {}

  push(item: T) {
    this.temp.push(item);
    if (this.filter(item)) {
      this.longTerm.push(item);
    }
  }

  popTemp(): T | undefined {
    return this.temp.pop();
  }

  popLongTerm(): T | undefined {
    return this.longTerm.pop();
  }

  getTempBuffer() {
    return this.temp;
  }

  getLongTermBuffer() {
    return this.longTerm;
  }
}