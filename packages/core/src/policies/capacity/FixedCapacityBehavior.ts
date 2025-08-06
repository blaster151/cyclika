import { ICapacityBehavior } from '../../buffer/policies';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class FixedCapacityBehavior<T> implements ICapacityBehavior<T> {
  ensureCapacity(core: RingBufferCore<T>, _requestedCapacity?: number): void {
    // Do nothing — fixed size
  }
}