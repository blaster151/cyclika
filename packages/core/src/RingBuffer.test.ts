import { describe, it, expect } from 'vitest';
import {
  RingBuffer,
  RingBufferCore,
  FixedCapacityBehavior,
  OverwriteOldestBehavior,
  ReturnUndefinedBehavior,
  DropNewBehavior,
} from './index';
import { RingBufferObservableAdapter } from './index';
import { DynamicResizeBehavior } from './policies/capacity/DynamicResizeBehavior';
import { ThrowErrorOnEmptyBehavior } from './policies/empty/ThrowErrorOnEmptyBehavior';

describe('RingBuffer', () => {
  it('uses DropNewBehavior by default', () => {
    const rb = RingBuffer.withDefaults<number>(3);
    rb.push(1);
    rb.push(2);
    rb.push(3);
    rb.push(4); // drops because default is DropNewBehavior
    expect(rb.toArray()).toEqual([1, 2, 3]);
  });

  it('can use OverwriteOldestBehavior', () => {
    const overwriteRb = new RingBuffer<number>(
      new RingBufferCore<number>(3),
      {
        capacityBehavior: new FixedCapacityBehavior<number>(),
        fullBehavior: new OverwriteOldestBehavior<number>(),
        emptyBehavior: new ReturnUndefinedBehavior<number>(),
      }
    );
    overwriteRb.push(1);
    overwriteRb.push(2);
    overwriteRb.push(3);
    overwriteRb.push(4); // overwrites oldest
    expect(overwriteRb.toArray()).toEqual([2, 3, 4]);
  });

  it('emits events to an observer', () => {
    const events: any[] = [];
    const observer = {
      onEvent: (event: any) => events.push(event),
    };
    const rb = RingBuffer.withDefaults<number>(3, observer);
    rb.push(1);
    rb.push(2);
    rb.push(3);
    rb.push(4); // should emit drop event
    rb.pop();   // should emit pop event
    rb.resize(5); // should emit resize event
    expect(events).toEqual([
      { type: 'push', item: 1 },
      { type: 'push', item: 2 },
      { type: 'push', item: 3 },
      { type: 'drop', item: 4 },
      { type: 'pop', item: 1 },
      { type: 'resize', newCapacity: 5, oldCapacity: 3 },
    ]);
  });

  it('emits policyChange events and updates behavior at runtime', () => {
    const events: any[] = [];
    const observer = { onEvent: (event: any) => events.push(event) };
    const rb = RingBuffer.withDefaults<number>(2, observer);
    rb.push(1);
    rb.push(2);
    // Switch full policy to OverwriteOldest
    rb.setPolicy('fullBehavior', new OverwriteOldestBehavior<number>());
    rb.push(3); // should overwrite 1
    // Switch empty policy to ThrowErrorOnEmpty
    rb.setPolicy('emptyBehavior', new ThrowErrorOnEmptyBehavior<number>());
    rb.pop(); // 2
    rb.pop(); // 3
    expect(() => rb.pop()).toThrowError(); // should throw
    // Switch capacity policy to DynamicResize and resize
    rb.setPolicy('capacityBehavior', new DynamicResizeBehavior<number>());
    rb.resize(4);
    expect(events).toContainEqual({ type: 'policyChange', category: 'fullBehavior', newPolicyName: 'OverwriteOldestBehavior' });
    expect(events).toContainEqual({ type: 'policyChange', category: 'emptyBehavior', newPolicyName: 'ThrowErrorOnEmptyBehavior' });
    expect(events).toContainEqual({ type: 'policyChange', category: 'capacityBehavior', newPolicyName: 'DynamicResizeBehavior' });
    expect(events).toContainEqual({ type: 'resize', oldCapacity: 2, newCapacity: 4 });
  });

  it('handles edge cases for policy switching', () => {
    const events: any[] = [];
    const observer = { onEvent: (event: any) => events.push(event) };
    const rb = RingBuffer.withDefaults<number>(1, observer);
    // Fill buffer
    rb.push(1);
    // Switch to OverwriteOldest and push
    rb.setPolicy('fullBehavior', new OverwriteOldestBehavior<number>());
    rb.push(2); // should overwrite 1
    expect(rb.toArray()).toEqual([2]);
    // Switch to DropNew and push
    rb.setPolicy('fullBehavior', new DropNewBehavior<number>());
    rb.push(3); // should drop 3
    expect(rb.toArray()).toEqual([2]);
    // Switch to DynamicResize and resize
    rb.setPolicy('capacityBehavior', new DynamicResizeBehavior<number>());
    rb.resize(3);
    rb.push(4);
    rb.push(5);
    expect(rb.toArray()).toEqual([2,4,5]);
    // Switch to ThrowErrorOnEmpty and pop all
    rb.setPolicy('emptyBehavior', new ThrowErrorOnEmptyBehavior<number>());
    rb.pop(); rb.pop(); rb.pop();
    expect(() => rb.pop()).toThrowError();
  });
});