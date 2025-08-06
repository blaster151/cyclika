import { describe, it, expect } from 'vitest';
import { SplitReadBuffer } from './SplitReadBuffer';
import { RingBuffer, RingBufferCore, FixedCapacityBehavior, DropNewBehavior, ReturnUndefinedBehavior } from '../index';

describe('SplitReadBuffer', () => {
  const makeBuffer = () => new RingBuffer<number>(
    new RingBufferCore<number>(5),
    {
      capacityBehavior: new FixedCapacityBehavior<number>(),
      fullBehavior: new DropNewBehavior<number>(),
      emptyBehavior: new ReturnUndefinedBehavior<number>(),
    }
  );

  it('allows multiple consumers to read independently', () => {
    const buf = new SplitReadBuffer<number>(makeBuffer());
    buf.registerConsumer('a');
    buf.registerConsumer('b');
    buf.push(1);
    buf.push(2);
    buf.push(3);
    expect(buf.read('a')).toBe(1);
    expect(buf.read('a')).toBe(2);
    expect(buf.read('b')).toBe(1);
    expect(buf.read('b')).toBe(2);
    expect(buf.read('a')).toBe(3);
    expect(buf.read('b')).toBe(3);
    expect(buf.read('a')).toBeUndefined();
  });

  it('throws if consumer is not registered', () => {
    const buf = new SplitReadBuffer<number>(makeBuffer());
    expect(() => buf.read('x')).toThrow();
  });
});