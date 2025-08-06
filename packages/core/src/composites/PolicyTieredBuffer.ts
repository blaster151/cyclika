/**
 * PolicyTieredBuffer<T>
 *
 * Cascade events to successively larger buffers with different policies.
 *
 * Use Case Examples:
 * - Hot cache + cold archive (e.g., fast overwrite buffer in front of a slower, drop-on-full archive)
 */
import { RingBuffer } from '../index';

export class PolicyTieredBuffer<T> {
  constructor(
    private tiers: RingBuffer<T>[] // small → big
  ) {}

  push(item: T) {
    let accepted = this.tiers[0].push(item);
    if (!accepted && this.tiers.length > 1) {
      for (let i = 1; i < this.tiers.length; i++) {
        if (this.tiers[i].push(item)) return true;
      }
      return false;
    }
    return true;
  }

  pop(): T | undefined {
    for (const tier of this.tiers) {
      if (!tier.isEmpty) return tier.pop();
    }
    return undefined;
  }

  getTier(index: number) {
    return this.tiers[index];
  }
}