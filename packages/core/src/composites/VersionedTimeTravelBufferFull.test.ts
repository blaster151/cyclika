import { describe, it, expect } from 'vitest';
import { VersionedTimeTravelBufferFull } from './VersionedTimeTravelBufferFull';

describe('VersionedTimeTravelBufferFull', () => {
  it('writes and reads versions', () => {
    const buf = new VersionedTimeTravelBufferFull<number>(3);
    buf.write(1);
    buf.write(2);
    const v2 = buf.snapshot();
    buf.write(3);
    buf.write(4);
    expect(buf.read()).toEqual([2, 3, 4]);
    expect(buf.readAt(v2)).toEqual([1, 2]);
  });

  it('rolls back to a previous version', () => {
    const buf = new VersionedTimeTravelBufferFull<number>(3);
    buf.write(1);
    buf.write(2);
    const v2 = buf.snapshot();
    buf.write(3);
    buf.write(4);
    expect(buf.rollback(v2)).toBe(true);
    expect(buf.read()).toEqual([1, 2]);
  });

  it('prunes old versions', () => {
    const buf = new VersionedTimeTravelBufferFull<number>(3);
    buf.write(1);
    buf.write(2);
    buf.write(3);
    buf.write(4);
    const v4 = buf.snapshot();
    buf.write(5);
    buf.prune(v4);
    expect(buf.getVersionHistory().some(v => v < v4)).toBe(false);
  });

  it('returns false on rollback to missing version', () => {
    const buf = new VersionedTimeTravelBufferFull<number>(3);
    expect(buf.rollback(999)).toBe(false);
  });
});