/**
 * BufferedSwitchboard<T>
 *
 * Acts as a message router: maintains multiple named buffers, each associated with a routing key.
 * Items are sent in via send(key, item), and routed to the corresponding buffer.
 * If no buffer exists, a routing policy decides what to do (drop, queue, auto-create, etc).
 *
 * Use Case Examples:
 * - Per-user or per-session buffering
 * - Topic-based routing (sensor type, log level)
 * - Sharded processing pipelines
 * - Chatroom/stream comment grouping
 *
 * Analogy:
 * - Call center switchboard, Kafka topic router
 */
import { RingBuffer } from '../index';

export interface IRingBuffer<T> {
  write(item: T): void;
  read(): T | undefined;
  clear(): void;
}

export interface ISwitchboardRoutingPolicy<T> {
  resolveKey(item: T): string;
  handleMissingBuffer(key: string): IRingBuffer<T> | null;
}

export class BufferedSwitchboard<T> {
  private buffers = new Map<string, IRingBuffer<T>>();
  private readonly policy: ISwitchboardRoutingPolicy<T>;

  constructor(policy: ISwitchboardRoutingPolicy<T>) {
    this.policy = policy;
  }

  send(item: T): void {
    const key = this.policy.resolveKey(item);
    let buffer = this.buffers.get(key);

    if (!buffer) {
      buffer = this.policy.handleMissingBuffer(key);
      if (buffer) {
        this.buffers.set(key, buffer);
      } else {
        return; // drop or ignore
      }
    }

    buffer.write(item);
  }

  getBuffer(key: string): IRingBuffer<T> | undefined {
    return this.buffers.get(key);
  }

  allKeys(): string[] {
    return [...this.buffers.keys()];
  }

  clearAll(): void {
    this.buffers.forEach(buf => buf.clear());
  }
}

// Example routing policy
export class DefaultRoutingPolicy<T> implements ISwitchboardRoutingPolicy<T> {
  constructor(private capacity: number, private getKey: (item: T) => string) {}

  resolveKey(item: T): string {
    return this.getKey(item);
  }

  handleMissingBuffer(key: string): IRingBuffer<T> {
    // Adapter for RingBuffer to IRingBuffer
    class RingBufferAdapter implements IRingBuffer<T> {
      private rb = new RingBuffer<T>(this.capacity);
      constructor(private capacity: number) {}
      write(item: T) { this.rb.push(item); }
      read() { return this.rb.pop(); }
      clear() { while (!this.rb.isEmpty) this.rb.pop(); }
    }
    return new RingBufferAdapter(this.capacity);
  }
}