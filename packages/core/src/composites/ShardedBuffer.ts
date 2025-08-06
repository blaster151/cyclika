import { RingBuffer, RingBufferCore, RingBufferPolicySet } from '../index';

export class ShardedBuffer<T> {
  private shards: Map<string, RingBuffer<T>>;

  constructor(
    private shardFn: (item: T) => string,
    shardCapacities: Record<string, number>,
    policyFactory: () => RingBufferPolicySet<T>
  ) {
    this.shards = new Map();
    for (const [key, cap] of Object.entries(shardCapacities)) {
      this.shards.set(
        key,
        new RingBuffer(new RingBufferCore<T>(cap), policyFactory())
      );
    }
  }

  push(item: T) {
    const key = this.shardFn(item);
    const shard = this.shards.get(key);
    if (shard) shard.push(item);
  }

  getShard(key: string) {
    return this.shards.get(key);
  }
}