import { ICapacityBehavior } from '../../buffer/policies';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class DynamicResizeBehavior<T> implements ICapacityBehavior<T> {
  ensureCapacity(core: RingBufferCore<T>, requestedCapacity?: number): void {
    if (!requestedCapacity || requestedCapacity <= 0) {
      throw new Error("DynamicResizeBehavior requires requestedCapacity > 0");
    }
    core.replaceStorage(requestedCapacity);
  }
}