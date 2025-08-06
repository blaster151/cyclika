import { RingBufferCore } from './RingBufferCore';
import { RingBufferPolicySet } from './policies';
import { FixedCapacityBehavior } from '../policies/capacity/FixedCapacityBehavior';
import { DropNewBehavior } from '../policies/full/DropNewBehavior';
import { ReturnUndefinedBehavior } from '../policies/empty/ReturnUndefinedBehavior';
import { IRingBufferObserver, RingBufferEvent } from './events';

export class RingBuffer<T> {
  constructor(
    private core: RingBufferCore<T>,
    private policies: RingBufferPolicySet<T>,
    private observer?: IRingBufferObserver<T>
  ) {}

  /** Safe constructor with well-documented defaults */
  static withDefaults<T>(capacity: number, observer?: IRingBufferObserver<T>): RingBuffer<T> {
    return new RingBuffer<T>(
      new RingBufferCore<T>(capacity),
      {
        capacityBehavior: new FixedCapacityBehavior<T>(),
        fullBehavior: new DropNewBehavior<T>(),
        emptyBehavior: new ReturnUndefinedBehavior<T>(),
      },
      observer
    );
  }

  push(item: T): boolean {
    if (this.core.isFull) {
      const handled = this.policies.fullBehavior.handleFull(this.core, item);
      if (this.observer) {
        if (handled && this.policies.fullBehavior.constructor.name === 'OverwriteOldestBehavior') {
          // Overwrite: pop then push
          // We don't know the dropped item directly, so we can improve this if needed
          this.observer.onEvent({ type: 'overwrite', dropped: undefined as any, added: item });
        } else if (!handled) {
          this.observer.onEvent({ type: 'drop', item });
        }
      }
      return handled;
    }
    this.core.pushInternal(item);
    this.observer?.onEvent({ type: 'push', item });
    return true;
  }

  pop(): T | undefined {
    if (this.core.isEmpty) {
      const result = this.policies.emptyBehavior.handleEmpty(this.core);
      this.observer?.onEvent({ type: 'pop', item: result });
      return result;
    }
    const item = this.core.popInternal();
    this.observer?.onEvent({ type: 'pop', item });
    return item;
  }

  resize(newCapacity: number): void {
    const oldCapacity = this.core.capacity;
    this.policies.capacityBehavior.ensureCapacity(this.core, newCapacity);
    this.observer?.onEvent({ type: 'resize', newCapacity, oldCapacity });
  }

  setPolicy<K extends keyof RingBufferPolicySet<T>>(
    category: K,
    newPolicy: RingBufferPolicySet<T>[K]
  ) {
    (this.policies as any)[category] = newPolicy;
    this.observer?.onEvent({
      type: 'policyChange',
      category: category as string,
      newPolicyName: newPolicy.constructor.name
    });
  }

  toArray(): (T | undefined)[] {
    return this.core.toArray();
  }

  get size(): number {
    return this.core.size;
  }
  get isEmpty(): boolean {
    return this.core.isEmpty;
  }
  get isFull(): boolean {
    return this.core.isFull;
  }
}