import { describe, it, expect } from 'vitest';
import { FilterBeforeCommitBuffer } from './FilterBeforeCommitBuffer';
import { RingBuffer, RingBufferCore, FixedCapacityBehavior, OverwriteOldestBehavior, DropNewBehavior, ReturnUndefinedBehavior } from '../index';

describe('FilterBeforeCommitBuffer', () => {
  const temp = () => new RingBuffer<number>(
    new RingBufferCore<number>(3),
    {
      capacityBehavior: new FixedCapacityBehavior<number>(),
      fullBehavior: new OverwriteOldestBehavior<number>(),
      emptyBehavior: new ReturnUndefinedBehavior<number>(),
    }
  );
  const longTerm = () => new RingBuffer<number>(
    new RingBufferCore<number>(5),
    {
      capacityBehavior: new FixedCapacityBehavior<number>(),
      fullBehavior: new DropNewBehavior<number>(),
      emptyBehavior: new ReturnUndefinedBehavior<number>(),
    }
  );

  it('commits only filtered items to long-term buffer', () => {
    const buf = new FilterBeforeCommitBuffer<number>(temp(), longTerm(), x => x % 2 === 0);
    buf.push(1);
    buf.push(2);
    buf.push(3);
    buf.push(4);
    expect(buf.getTempBuffer().toArray()).toEqual([2, 3, 4]);
    expect(buf.getLongTermBuffer().toArray()).toEqual([2, 4]);
  });

  it('does not commit if filter returns false', () => {
    const buf = new FilterBeforeCommitBuffer<number>(temp(), longTerm(), x => false);
    buf.push(1);
    buf.push(2);
    expect(buf.getLongTermBuffer().toArray()).toEqual([]);
  });
});