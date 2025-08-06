import { describe, it, expect } from 'vitest';
import { PolicyTieredBuffer } from './PolicyTieredBuffer';
import { RingBuffer, RingBufferCore, FixedCapacityBehavior, OverwriteOldestBehavior, DropNewBehavior, ReturnUndefinedBehavior } from '../index';

describe('PolicyTieredBuffer', () => {
  const hot = () => new RingBuffer<number>(
    new RingBufferCore<number>(2),
    {
      capacityBehavior: new FixedCapacityBehavior<number>(),
      fullBehavior: new OverwriteOldestBehavior<number>(),
      emptyBehavior: new ReturnUndefinedBehavior<number>(),
    }
  );
  const archive = () => new RingBuffer<number>(
    new RingBufferCore<number>(3),
    {
      capacityBehavior: new FixedCapacityBehavior<number>(),
      fullBehavior: new DropNewBehavior<number>(),
      emptyBehavior: new ReturnUndefinedBehavior<number>(),
    }
  );

  it('cascades push to next tier if first rejects', () => {
    const buf = new PolicyTieredBuffer<number>([hot(), archive()]);
    buf.push(1);
    buf.push(2);
    buf.push(3); // hot overwrites, so 1 is evicted, not cascaded
    expect(buf.getTier(0).toArray()).toEqual([2, 3]);
    expect(buf.getTier(1).toArray()).toEqual([]);
    // Now use drop policy in hot
    const dropHot = new RingBuffer<number>(
      new RingBufferCore<number>(2),
      {
        capacityBehavior: new FixedCapacityBehavior<number>(),
        fullBehavior: new DropNewBehavior<number>(),
        emptyBehavior: new ReturnUndefinedBehavior<number>(),
      }
    );
    const buf2 = new PolicyTieredBuffer<number>([dropHot, archive()]);
    buf2.push(1);
    buf2.push(2);
    buf2.push(3); // should go to archive
    expect(buf2.getTier(0).toArray()).toEqual([1, 2]);
    expect(buf2.getTier(1).toArray()).toEqual([3]);
  });

  it('pops from the first non-empty tier', () => {
    const buf = new PolicyTieredBuffer<number>([hot(), archive()]);
    buf.push(1);
    buf.push(2);
    buf.push(3);
    expect(buf.pop()).toBe(2); // from hot
    expect(buf.pop()).toBe(3); // from hot
    expect(buf.pop()).toBeUndefined();
  });
});