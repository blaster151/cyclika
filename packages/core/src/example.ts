import {
  RingBuffer,
  RingBufferCore,
} from './index';
import { FixedCapacityBehavior } from './policies/capacity/FixedCapacityBehavior';
import { OverwriteOldestBehavior } from './policies/full/OverwriteOldestBehavior';
import { ReturnUndefinedBehavior } from './policies/empty/ReturnUndefinedBehavior';

// Default: DropNewBehavior
const rb = RingBuffer.withDefaults<number>(3);
rb.push(1);
rb.push(2);
rb.push(3);
rb.push(4); // drops because default is DropNewBehavior
console.log(rb.toArray()); // [1, 2, 3]

// OverwriteOldestBehavior
const overwriteRb = new RingBuffer<number>(
  new RingBufferCore<number>(3),
  {
    capacityBehavior: new FixedCapacityBehavior<number>(),
    fullBehavior: new OverwriteOldestBehavior<number>(),
    emptyBehavior: new ReturnUndefinedBehavior<number>(),
  }
);
overwriteRb.push(1);
overwriteRb.push(2);
overwriteRb.push(3);
overwriteRb.push(4); // overwrites oldest
console.log(overwriteRb.toArray()); // [2, 3, 4]