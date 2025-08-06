/**
 * VersionedTimeTravelBuffer<T>
 *
 * Each slot in a ring buffer contains multiple versions of an object, allowing queries for past states without undoing the present.
 *
 * Use Case Examples:
 * - Real-time collaborative editor stores the last N changes per document in per-document ring buffers.
 *
 * Benefit:
 * - Fast “rewind” capability without keeping full history.
 */
import { RingBuffer } from '../index';

export interface Versioned<T> {
  version: number;
  value: T;
}

export class VersionedTimeTravelBuffer<T> {
  private buffer: RingBuffer<Versioned<T>[]>;

  constructor(
    capacity: number,
    private maxVersionsPerSlot: number,
    bufferFactory: (capacity: number) => RingBuffer<Versioned<T>[]>
  ) {
    this.buffer = bufferFactory(capacity);
  }

  push(versioned: Versioned<T>) {
    let slot = this.buffer.toArray().at(-1);
    if (!slot || slot.length >= this.maxVersionsPerSlot) {
      slot = [];
      this.buffer.push(slot);
    }
    slot.push(versioned);
  }

  getCurrent(): T | undefined {
    const slot = this.buffer.toArray().at(-1);
    return slot?.at(-1)?.value;
  }

  getVersion(version: number): T | undefined {
    for (const slot of this.buffer.toArray().slice().reverse()) {
      for (const v of slot.slice().reverse()) {
        if (v.version === version) return v.value;
      }
    }
    return undefined;
  }

  getAllVersions(): Versioned<T>[] {
    return this.buffer.toArray().flat();
  }
}