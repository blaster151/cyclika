/**
 * LockStepMultiTrackBuffer<T extends any[]>
 *
 * Maintain multiple same-sized ring buffers that are indexed in sync.
 *
 * Use Case Examples:
 * - One buffer holds timestamps, another sensor values, another metadata — all at the same index position.
 *
 * Benefit:
 * - Eliminates joins and preserves direct positional alignment.
 *
 * Note:
 * - This makes the most sense when all tracks are written to at the same time (i.e., "hot observable" style).
 */
import { RingBuffer } from '../index';

export class LockStepMultiTrackBuffer<T extends any[]> {
  private buffers: { [K in keyof T]: RingBuffer<T[K]> };

  constructor(
    capacities: { [K in keyof T]: number },
    bufferFactory: <K extends keyof T>(capacity: number) => RingBuffer<T[K]>
  ) {
    this.buffers = {} as any;
    (Object.keys(capacities) as Array<keyof T>).forEach((k) => {
      this.buffers[k] = bufferFactory(capacities[k]);
    });
  }

  push(...items: T) {
    (items as T).forEach((item, idx) => {
      this.buffers[idx].push(item);
    });
  }

  pop(): T {
    return (Object.values(this.buffers).map((buf) => buf.pop()) as T);
  }

  getBuffer<K extends keyof T>(idx: K): RingBuffer<T[K]> {
    return this.buffers[idx];
  }
}