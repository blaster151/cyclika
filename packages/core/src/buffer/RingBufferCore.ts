// Core RingBuffer Storage
export class RingBufferCore<T> {
  private data: (T | undefined)[];
  private head = 0; // index of oldest element
  private tail = 0; // index of next write position
  private count = 0;

  constructor(public capacity: number) {
    if (capacity <= 0) throw new Error("Capacity must be > 0");
    this.data = new Array<T | undefined>(capacity);
  }

  // Accessors
  get size(): number {
    return this.count;
  }
  get isEmpty(): boolean {
    return this.count === 0;
  }
  get isFull(): boolean {
    return this.count === this.capacity;
  }

  // Internal data access for policies
  pushInternal(item: T): void {
    this.data[this.tail] = item;
    this.tail = (this.tail + 1) % this.capacity;
    if (this.count < this.capacity) {
      this.count++;
    }
  }

  popInternal(): T | undefined {
    if (this.count === 0) return undefined;
    const item = this.data[this.head];
    this.data[this.head] = undefined;
    this.head = (this.head + 1) % this.capacity;
    this.count--;
    return item;
  }

  peekInternal(): T | undefined {
    return this.data[this.head];
  }

  toArray(): (T | undefined)[] {
    const out: (T | undefined)[] = [];
    for (let i = 0; i < this.count; i++) {
      out.push(this.data[(this.head + i) % this.capacity]);
    }
    return out;
  }

  // Allows resizing (only called by a capacity behavior)
  replaceStorage(newCapacity: number): void {
    const items = this.toArray().filter((x): x is T => x !== undefined);
    this.capacity = newCapacity;
    this.data = new Array<T | undefined>(newCapacity);
    this.head = 0;
    this.tail = 0;
    this.count = 0;
    for (const item of items.slice(-newCapacity)) {
      this.pushInternal(item);
    }
  }
}