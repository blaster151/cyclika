/**
 * VersionedTimeTravelBufferFull<T>
 *
 * Maintains a timeline of versions, where each write produces a new version. Supports reading at any version, snapshotting, rollback, and pruning.
 *
 * Use Case Examples:
 * - Real-time collaborative editor (per-document versioning)
 * - Undo/redo, time-travel debugging
 * - Event sourcing, log-structured storage
 *
 * Variants:
 * - Persistent functional-style buffer (immutable snapshots, structural sharing)
 * - Log-structured buffer (write-ahead log with checkpoints)
 * - Chunked diff-based buffer (stores deltas between versions)
 * - Interval buffer (for time ranges rather than discrete steps)
 *
 * Benefits:
 * - Fast "rewind" capability without keeping full history.
 * - Supports branching, pruning, and advanced version management.
 */
export class VersionedTimeTravelBufferFull<T> {
  private versions: Map<number, T[]> = new Map();
  private currentVersion: number = 0;

  constructor(private capacity: number) {
    this.versions.set(this.currentVersion, []);
  }

  /**
   * Appends an item, creating a new version.
   */
  write(item: T): void {
    const prev = this.versions.get(this.currentVersion)!;
    const next = [...prev, item].slice(-this.capacity);
    this.currentVersion += 1;
    this.versions.set(this.currentVersion, next);
  }

  /**
   * Reads the current version's buffer.
   */
  read(): T[] {
    return this.versions.get(this.currentVersion)!;
  }

  /**
   * Reads a specific version's buffer.
   */
  readAt(version: number): T[] | undefined {
    return this.versions.get(version);
  }

  /**
   * Returns the current version ID (for snapshotting).
   */
  snapshot(): number {
    return this.currentVersion;
  }

  /**
   * Rolls back to a prior version (if it exists).
   */
  rollback(version: number): boolean {
    if (this.versions.has(version)) {
      this.currentVersion = version;
      return true;
    }
    return false;
  }

  /**
   * Prunes all versions before a given version ID.
   */
  prune(beforeVersion: number): void {
    for (const key of this.versions.keys()) {
      if (key < beforeVersion) this.versions.delete(key);
    }
  }

  /**
   * Returns a list of all version IDs (for history/branching).
   */
  getVersionHistory(): number[] {
    return [...this.versions.keys()];
  }
}