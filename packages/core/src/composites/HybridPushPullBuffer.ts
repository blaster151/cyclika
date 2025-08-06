/**
 * HybridPushPullBuffer<T>
 *
 * Supports both push-based (events) and pull-based (iteration) consumption.
 *
 * Use Case Examples:
 * - Bridges reactive (observable) and traditional async flows (async iterator).
 *
 * Composition:
 * - Wraps a ringbuffer with an observable interface + async iterator interface.
 */
import { RingBuffer } from '../index';
import { Subject, Observable } from 'rxjs';

export class HybridPushPullBuffer<T> {
  private subject = new Subject<T>();

  constructor(private buffer: RingBuffer<T>) {}

  push(item: T) {
    this.buffer.push(item);
    this.subject.next(item);
  }

  pop(): T | undefined {
    return this.buffer.pop();
  }

  asObservable(): Observable<T> {
    return this.subject.asObservable();
  }

  async *[Symbol.asyncIterator]() {
    while (true) {
      const item = this.pop();
      if (item === undefined) break;
      yield item;
    }
  }
}