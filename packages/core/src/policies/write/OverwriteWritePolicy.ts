import { WritePolicy } from '../../buffer/types';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class OverwriteWritePolicy<T> implements WritePolicy<T> {
  write(buffer: RingBufferCore<T>, item: T): boolean {
    if (buffer.isFull) {
      buffer.popInternal(); // Evict oldest
    }
    buffer.pushInternal(item);
    return true;
  }
}