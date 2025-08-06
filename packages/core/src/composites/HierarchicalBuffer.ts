import { RingBuffer, RingBufferCore, RingBufferPolicySet } from '../index';

export class HierarchicalBuffer<T> {
  private levels: RingBuffer<T>[];

  constructor(levelSizes: number[], policyFactory: () => RingBufferPolicySet<T>) {
    this.levels = levelSizes.map(size =>
      new RingBuffer(new RingBufferCore<T>(size), policyFactory())
    );
  }

  push(item: T) {
    if (this.levels.length > 0) {
      this.levels[0].push(item);
      this.feedDown();
    }
  }

  private feedDown() {
    for (let i = 0; i < this.levels.length - 1; i++) {
      if (this.levels[i].isFull) {
        const oldest = this.levels[i].pop();
        if (oldest !== undefined) {
          this.levels[i + 1].push(oldest);
        }
      }
    }
  }

  getLevel(index: number) {
    return this.levels[index];
  }
}