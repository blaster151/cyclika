import { IEmptyBehavior } from '../../buffer/policies';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class ThrowErrorOnEmptyBehavior<T> implements IEmptyBehavior<T> {
  handleEmpty(_core: RingBufferCore<T>): T | undefined {
    throw new Error("Buffer is empty");
  }
}