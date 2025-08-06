import { IFullBehavior } from '../../buffer/policies';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class OverwriteOldestBehavior<T> implements IFullBehavior<T> {
  handleFull(core: RingBufferCore<T>, item: T): boolean {
    core.popInternal();
    core.pushInternal(item);
    return true;
  }
}