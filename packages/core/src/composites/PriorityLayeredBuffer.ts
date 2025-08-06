/**
 * PriorityLayeredBuffer<T>
 *
 * Priority queue with layered ring buffers.
 *
 * Use Case Examples:
 * - Thread scheduling (OS kernels)
 * - Quality-of-Service (QoS) pipelines
 */
import { RingBuffer } from '../index';

export interface PrioritizedItem<T> {
  value: T;
  priority: number; // 0 = highest
}

export class PriorityLayeredBuffer<T> {
  private layers: Map<number, RingBuffer<T>> = new Map();

  constructor(
    priorities: number[],
    factory: () => RingBuffer<T>
  ) {
    for (const p of priorities) {
      this.layers.set(p, factory());
    }
  }

  push(item: PrioritizedItem<T>) {
    const buf = this.layers.get(item.priority);
    if (!buf) throw new Error(`No buffer for priority ${item.priority}`);
    return buf.push(item.value);
  }

  pop(): T | undefined {
    const sorted = [...this.layers.keys()].sort((a, b) => a - b);
    for (const p of sorted) {
      const buf = this.layers.get(p)!;
      if (!buf.isEmpty) return buf.pop();
    }
    return undefined;
  }

  getLayer(priority: number) {
    return this.layers.get(priority);
  }
}