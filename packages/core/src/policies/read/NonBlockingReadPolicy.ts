import { ReadPolicy } from '../../buffer/types';
import { RingBufferCore } from '../../buffer/RingBufferCore';

export class NonBlockingReadPolicy<T> implements ReadPolicy<T> {
  read(buffer: RingBufferCore<T>): T | undefined {
    return buffer.popInternal();
  }
}