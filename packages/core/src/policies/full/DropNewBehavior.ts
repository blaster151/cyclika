import { IFullBehavior } from '../../buffer/policies';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class DropNewBehavior<T> implements IFullBehavior<T> {
  handleFull(_core: RingBufferCore<T>, _item: T): boolean {
    return false;
  }
}