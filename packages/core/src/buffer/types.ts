// Core RingBuffer Policy Types

export interface ReadPolicy<T> {
  read(buffer: import('./RingBufferCore').RingBufferCore<T>): T | undefined;
}

export interface WritePolicy<T> {
  write(buffer: import('./RingBufferCore').RingBufferCore<T>, item: T): boolean;
}

export interface ResizePolicy<T> {
  resize(buffer: import('./RingBufferCore').RingBufferCore<T>, newCapacity: number): void;
}

export interface EvictionPolicy<T> {
  evict(buffer: import('./RingBufferCore').RingBufferCore<T>): void;
}