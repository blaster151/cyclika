/**
 * MultiSizeRetryBuffer<T>
 *
 * Use progressively larger ring buffers to hold items awaiting retry at different back-off intervals.
 *
 * Use Case Examples:
 * - Failed network messages start in a small retry buffer (retry in 1 second), then if they fail again, go to a larger one (retry in 10 seconds), and so on.
 *
 * Benefit:
 * - Natural exponential back-off structure without having to re-sort a queue.
 */
import { RingBuffer } from '../index';

export class MultiSizeRetryBuffer<T> {
  private tiers: RingBuffer<T>[];

  constructor(tierConfigs: { capacity: number; }[], bufferFactory: (capacity: number) => RingBuffer<T>) {
    this.tiers = tierConfigs.map(cfg => bufferFactory(cfg.capacity));
  }

  push(item: T) {
    // Start in the first (smallest) tier
    this.tiers[0].push(item);
  }

  retry(item: T, currentTier: number) {
    // Move to the next larger tier for longer back-off
    if (currentTier < this.tiers.length - 1) {
      this.tiers[currentTier + 1].push(item);
    }
  }

  pop(tier: number): T | undefined {
    return this.tiers[tier].pop();
  }

  getTier(index: number) {
    return this.tiers[index];
  }
}