import { describe, it, expect } from 'vitest';
import { HierarchicalBuffer } from './HierarchicalBuffer';
import { FixedCapacityBehavior, DropNewBehavior, ReturnUndefinedBehavior } from '../index';

describe('HierarchicalBuffer', () => {
  const policyFactory = () => ({
    capacityBehavior: new FixedCapacityBehavior<number>(),
    fullBehavior: new DropNewBehavior<number>(),
    emptyBehavior: new ReturnUndefinedBehavior<number>(),
  });

  it('feeds items down the hierarchy', () => {
    const hb = new HierarchicalBuffer<number>([2, 2], policyFactory);
    hb.push(1);
    hb.push(2);
    // First level is now full
    hb.push(3); // 1 should move to level 2
    expect(hb.getLevel(0).toArray()).toEqual([2, 3]);
    expect(hb.getLevel(1).toArray()).toEqual([1]);
    hb.push(4); // 2 should move to level 2
    expect(hb.getLevel(0).toArray()).toEqual([3, 4]);
    expect(hb.getLevel(1).toArray()).toEqual([1, 2]);
    hb.push(5); // 3 should move to level 2, 1 dropped from level 2
    expect(hb.getLevel(0).toArray()).toEqual([4, 5]);
    expect(hb.getLevel(1).toArray()).toEqual([2, 3]);
  });
});