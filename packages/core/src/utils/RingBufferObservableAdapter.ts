import { Subject, Observable } from 'rxjs';
import type { IRingBufferObserver, RingBufferEvent } from '../buffer/events';

export class RingBufferObservableAdapter<T> implements IRingBufferObserver<T> {
  private subject = new Subject<RingBufferEvent<T>>();

  onEvent(event: RingBufferEvent<T>) {
    this.subject.next(event);
  }

  asObservable(): Observable<RingBufferEvent<T>> {
    return this.subject.asObservable();
  }
}