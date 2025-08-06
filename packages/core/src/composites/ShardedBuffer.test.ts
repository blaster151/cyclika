import { describe, it, expect } from 'vitest';
import { ShardedBuffer } from './ShardedBuffer';
import { FixedCapacityBehavior, DropNewBehavior, ReturnUndefinedBehavior } from '../index';

describe('ShardedBuffer', () => {
  const policyFactory = () => ({
    capacityBehavior: new FixedCapacityBehavior<number>(),
    fullBehavior: new DropNewBehavior<number>(),
    emptyBehavior: new ReturnUndefinedBehavior<number>(),
  });

  it('distributes items by shardFn', () => {
    const sb = new ShardedBuffer<number>(
      n => (n % 2 === 0 ? 'even' : 'odd'),
      { even: 2, odd: 2 },
      policyFactory
    );
    sb.push(1);
    sb.push(2);
    sb.push(3);
    sb.push(4);
    expect(sb.getShard('even')?.toArray()).toEqual([2, 4]);
    expect(sb.getShard('odd')?.toArray()).toEqual([1, 3]);
  });

  it('ignores items for missing shards', () => {
    const sb = new ShardedBuffer<number>(
      n => (n > 0 ? 'pos' : 'neg'),
      { pos: 1 },
      policyFactory
    );
    sb.push(1);
    sb.push(-1); // no 'neg' shard
    expect(sb.getShard('pos')?.toArray()).toEqual([1]);
    expect(sb.getShard('neg')).toBeUndefined();
  });
});