/**
 * PartitionedBuffer<T>
 *
 * Divides incoming items into N internal ringbuffers based on a partition function (e.g. modulo hash).
 *
 * Use Case Examples:
 * - Load balancing, sharding, or separating by stream/topic/category.
 *
 * Composition:
 * - PartitionedBuffer<T>(getPartition: (item: T) => number) → routes item to ringBuffers[partition].
 */
import { RingBuffer } from '../index';

export class PartitionedBuffer<T> {
  private buffers: RingBuffer<T>[];

  constructor(
    private getPartition: (item: T) => number,
    numPartitions: number,
    bufferFactory: (partition: number) => RingBuffer<T>
  ) {
    this.buffers = Array.from({ length: numPartitions }, (_, i) => bufferFactory(i));
  }

  push(item: T) {
    const idx = this.getPartition(item);
    this.buffers[idx].push(item);
  }

  getBuffer(idx: number) {
    return this.buffers[idx];
  }
}