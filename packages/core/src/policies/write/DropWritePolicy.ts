import { WritePolicy } from '../../buffer/types';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class DropWritePolicy<T> implements WritePolicy<T> {
  write(buffer: RingBufferCore<T>, item: T): boolean {
    if (buffer.isFull) return false;
    buffer.pushInternal(item);
    return true;
  }
}