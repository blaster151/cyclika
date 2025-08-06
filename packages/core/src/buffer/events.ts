export type RingBufferEvent<T> =
  | { type: 'push'; item: T }
  | { type: 'pop'; item?: T }
  | { type: 'drop'; item: T }
  | { type: 'overwrite'; dropped: T; added: T }
  | { type: 'resize'; newCapacity: number; oldCapacity: number }
  | { type: 'policyChange'; category: string; newPolicyName: string };

export interface IRingBufferObserver<T> {
  onEvent(event: RingBufferEvent<T>): void;
}