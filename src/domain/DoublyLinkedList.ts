import { Node } from './Node';

/**
 * Generic Doubly Linked List with head, tail, and current pointer.
 * T must have an `id: string` property for removeById to work.
 */
export class DoublyLinkedList<T extends { id: string }> {
  private head: Node<T> | null = null;
  private tail: Node<T> | null = null;
  private current: Node<T> | null = null;
  private size: number = 0;

  /** Insert at the beginning of the list. */
  addFirst(data: T): void {
    const node = new Node(data);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      node.next = this.head;
      this.head.prev = node;
      this.head = node;
    }
    if (!this.current) this.current = node;
    this.size++;
  }

  /** Append at the end of the list. */
  addLast(data: T): void {
    const node = new Node(data);
    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }
    if (!this.current) this.current = node;
    this.size++;
  }

  /** Insert at a specific 0-based index. Clamps to 0 or tail if out of range. */
  addAt(index: number, data: T): void {
    if (index <= 0) return this.addFirst(data);
    if (index >= this.size) return this.addLast(data);

    const node = new Node(data);
    let cursor = this.head!;
    for (let i = 0; i < index; i++) cursor = cursor.next!;

    const prev = cursor.prev!;
    prev.next = node;
    node.prev = prev;
    node.next = cursor;
    cursor.prev = node;
    this.size++;
  }

  /** Remove a node by its id. Returns true if found and removed. */
  removeById(id: string): boolean {
    let node = this.head;
    while (node) {
      if (node.data.id === id) {
        if (node.prev) node.prev.next = node.next;
        else this.head = node.next;

        if (node.next) node.next.prev = node.prev;
        else this.tail = node.prev;

        // Move current pointer away from the removed node
        if (this.current === node) {
          this.current = node.next ?? node.prev ?? null;
        }
        this.size--;
        return true;
      }
      node = node.next;
    }
    return false;
  }

  /** Move current pointer forward. Returns next item or null if at end. */
  next(): T | null {
    if (this.current?.next) {
      this.current = this.current.next;
      return this.current.data;
    }
    return null;
  }

  /** Move current pointer backward. Returns previous item or null if at start. */
  prev(): T | null {
    if (this.current?.prev) {
      this.current = this.current.prev;
      return this.current.data;
    }
    return null;
  }

  /** Get the item at the current pointer without moving it. */
  getCurrent(): T | null {
    return this.current?.data ?? null;
  }

  /** Return all items as an ordered array. */
  getAll(): T[] {
    return this.toArray();
  }

  getSize(): number {
    return this.size;
  }

  isEmpty(): boolean {
    return this.size === 0;
  }

  toArray(): T[] {
    const result: T[] = [];
    let node = this.head;
    while (node) {
      result.push(node.data);
      node = node.next;
    }
    return result;
  }

  /** Rebuild the list from an array (used for shuffle). */
  rebuildFromArray(items: T[]): void {
    this.head = this.tail = this.current = null;
    this.size = 0;
    for (const item of items) this.addLast(item);
  }
}
