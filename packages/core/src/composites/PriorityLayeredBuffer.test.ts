import { describe, it, expect } from 'vitest';
import { PriorityLayeredBuffer, PrioritizedItem } from './PriorityLayeredBuffer';
import { RingBuffer, RingBufferCore, FixedCapacityBehavior, DropNewBehavior, ReturnUndefinedBehavior } from '../index';

describe('PriorityLayeredBuffer', () => {
  const factory = () => new RingBuffer<number>(
    new RingBufferCore<number>(2),
    {
      capacityBehavior: new FixedCapacityBehavior<number>(),
      fullBehavior: new DropNewBehavior<number>(),
      emptyBehavior: new ReturnUndefinedBehavior<number>(),
    }
  );

  it('pushes and pops in priority order', () => {
    const buf = new PriorityLayeredBuffer<number>([0, 1, 2], factory);
    buf.push({ value: 10, priority: 1 });
    buf.push({ value: 20, priority: 2 });
    buf.push({ value: 5, priority: 0 });
    expect(buf.pop()).toBe(5); // high
    expect(buf.pop()).toBe(10); // med
    expect(buf.pop()).toBe(20); // low
    expect(buf.pop()).toBeUndefined();
  });

  it('throws if pushing to missing priority', () => {
    const buf = new PriorityLayeredBuffer<number>([0, 1], factory);
    expect(() => buf.push({ value: 1, priority: 2 })).toThrow();
  });
});