// NOTE: MirrorBuffer is commented out for now because the core RingBuffer does not yet support onWrite/onClear hooks or a fully standardized observer interface for this use case.
// Uncomment and adapt when event hooks or a more granular observer API is available.

/*
/**
 * MirrorBuffer<TIn, TOut>
 *
 * Shadows another buffer, observing and transforming its events (writes, clears, etc.) into a secondary buffer.
 * The mirror buffer can have a different type, size, or policy, and is updated via a policy-based transformation.
 *
 * Use Case Examples:
 * - Logging: Copy each item into a fixed-size audit buffer.
 * - Filtering: Mirror only items matching a predicate.
 * - Transcoding: Convert types or values (e.g. raw telemetry → visualizable objects).
 * - Sanitization: Strip sensitive fields before exposing data to external consumers.
 * - Animation / Debug: Feed visualizers or metrics dashboards.
 *
 * Benefits:
 * - Separation of concerns: source buffer doesn’t need to know about observers.
 * - Zero interference: mirror doesn’t slow or affect source.
 * - Strategy-based transforms allow powerful customization.
 */
// import { IRingBufferObserver, RingBufferEvent } from '../buffer/events';
//
// export interface IMirrorPolicy<TIn, TOut> {
//   /**
//    * Transform a source item (and its index, if available) into a mirrored item.
//    * Return null to skip mirroring this item.
//    */
//   transform(item: TIn, index: number): TOut | null;
// }
//
// export interface IRingBuffer<T> {
//   write(item: T): void;
//   read(): T | undefined;
//   capacity(): number;
//   size(): number;
//   clear(): void;
//   // Optionally:
//   onWrite?(cb: (item: T, index: number) => void): void;
//   onClear?(cb: () => void): void;
// }
//
// export class MirrorBuffer<TIn, TOut> implements IRingBuffer<TOut> {
//   private readonly mirror: IRingBuffer<TOut>;
//   private readonly policy: IMirrorPolicy<TIn, TOut>;
//
//   /**
//    * @param source The source buffer to observe (must support IRingBufferObserver or hooks)
//    * @param policy The transformation/filtering policy
//    * @param mirrorBuffer The buffer to store transformed results
//    */
//   constructor(
//     source: IRingBuffer<TIn> & Partial<IRingBufferObserver<TIn>>,
//     policy: IMirrorPolicy<TIn, TOut>,
//     mirrorBuffer: IRingBuffer<TOut>
//   ) {
//     this.mirror = mirrorBuffer;
//     this.policy = policy;
//
//     // Prefer event-driven observation if available
//     if (typeof source.onEvent === 'function') {
//       let index = 0;
//       source.onEvent({
//         onEvent: (event: RingBufferEvent<TIn>) => {
//           if (event.type === 'push' && event.item !== undefined) {
//             const transformed = this.policy.transform(event.item, index++);
//             if (transformed !== null && transformed !== undefined) {
//               this.mirror.write(transformed);
//             }
//           }
//           if (event.type === 'clear') {
//             this.mirror.clear();
//           }
//         }
//       });
//     } else {
//       // Fallback to hook-based observation if available
//       if (source.onWrite) {
//         source.onWrite((item, index) => {
//           const transformed = this.policy.transform(item, index);
//           if (transformed !== null && transformed !== undefined) {
//             this.mirror.write(transformed);
//           }
//         });
//       }
//       if (source.onClear) {
//         source.onClear(() => this.mirror.clear());
//       }
//     }
//   }
//
//   write(_: TOut): void {
//     throw new Error("Direct writes not supported on MirrorBuffer");
//   }
//
//   read(): TOut | undefined {
//     return this.mirror.read();
//   }
//
//   capacity(): number {
//     return this.mirror.capacity();
//   }
//
//   size(): number {
//     return this.mirror.size();
//   }
//
//   clear(): void {
//     this.mirror.clear();
//   }
// }
*/