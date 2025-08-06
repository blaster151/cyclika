// Strongly-typed policy interfaces for RingBuffer
import { RingBufferCore } from './RingBufferCore';

export interface ICapacityBehavior<T> {
  ensureCapacity(core: RingBufferCore<T>, requestedCapacity?: number): void;
}

export interface IFullBehavior<T> {
  handleFull(core: RingBufferCore<T>, item: T): boolean;
}

export interface IEmptyBehavior<T> {
  handleEmpty(core: RingBufferCore<T>): T | undefined;
}

export interface RingBufferPolicySet<T> {
  capacityBehavior: ICapacityBehavior<T>;
  fullBehavior: IFullBehavior<T>;
  emptyBehavior: IEmptyBehavior<T>;
}