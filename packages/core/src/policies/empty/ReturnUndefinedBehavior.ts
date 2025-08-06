import { IEmptyBehavior } from '../../buffer/policies';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class ReturnUndefinedBehavior<T> implements IEmptyBehavior<T> {
  handleEmpty(core: RingBufferCore<T>): T | undefined {
    return undefined;
  }
}