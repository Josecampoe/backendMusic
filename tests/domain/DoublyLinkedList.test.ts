import { DoublyLinkedList } from '../../src/domain';

// Minimal item type that satisfies the T extends { id: string } constraint
type Item = { id: string; value: number };
const item = (id: string, value: number): Item => ({ id, value });

describe('DoublyLinkedList', () => {
  let dll: DoublyLinkedList<Item>;

  beforeEach(() => {
    dll = new DoublyLinkedList<Item>();
  });

  it('starts empty', () => {
    expect(dll.isEmpty()).toBe(true);
    expect(dll.getSize()).toBe(0);
    expect(dll.getCurrent()).toBeNull();
  });

  it('addLast appends items and tracks size', () => {
    dll.addLast(item('1', 10));
    dll.addLast(item('2', 20));
    dll.addLast(item('3', 30));
    expect(dll.getSize()).toBe(3);
    expect(dll.toArray().map(i => i.value)).toEqual([10, 20, 30]);
  });

  it('addFirst prepends items', () => {
    dll.addLast(item('1', 10));
    dll.addFirst(item('0', 5));
    expect(dll.toArray().map(i => i.value)).toEqual([5, 10]);
  });

  it('addAt inserts at correct index', () => {
    dll.addLast(item('1', 10));
    dll.addLast(item('3', 30));
    dll.addAt(1, item('2', 20));
    expect(dll.toArray().map(i => i.value)).toEqual([10, 20, 30]);
  });

  it('sets current to first added node', () => {
    dll.addLast(item('1', 10));
    dll.addLast(item('2', 20));
    expect(dll.getCurrent()?.value).toBe(10);
  });

  it('next() navigates forward', () => {
    dll.addLast(item('1', 1));
    dll.addLast(item('2', 2));
    dll.addLast(item('3', 3));
    expect(dll.next()?.value).toBe(2);
    expect(dll.next()?.value).toBe(3);
    expect(dll.next()).toBeNull(); // at end
  });

  it('prev() navigates backward', () => {
    dll.addLast(item('1', 1));
    dll.addLast(item('2', 2));
    dll.addLast(item('3', 3));
    dll.next();
    dll.next();
    expect(dll.prev()?.value).toBe(2);
    expect(dll.prev()?.value).toBe(1);
    expect(dll.prev()).toBeNull(); // at start
  });

  it('removeById removes the correct node', () => {
    dll.addLast(item('1', 10));
    dll.addLast(item('2', 20));
    dll.addLast(item('3', 30));
    expect(dll.removeById('2')).toBe(true);
    expect(dll.toArray().map(i => i.value)).toEqual([10, 30]);
    expect(dll.getSize()).toBe(2);
  });

  it('removeById returns false for unknown id', () => {
    dll.addLast(item('1', 10));
    expect(dll.removeById('999')).toBe(false);
  });

  it('removeById on current node moves current pointer', () => {
    dll.addLast(item('1', 10));
    dll.addLast(item('2', 20));
    // current is at '1', remove it
    dll.removeById('1');
    // current should shift to '2'
    expect(dll.getCurrent()?.id).toBe('2');
  });

  it('getAll returns all items', () => {
    dll.addLast(item('a', 1));
    dll.addLast(item('b', 2));
    expect(dll.getAll()).toHaveLength(2);
  });

  it('rebuildFromArray resets the list', () => {
    dll.addLast(item('1', 1));
    dll.addLast(item('2', 2));
    dll.rebuildFromArray([item('3', 3), item('4', 4), item('5', 5)]);
    expect(dll.getSize()).toBe(3);
    expect(dll.toArray().map(i => i.value)).toEqual([3, 4, 5]);
  });
});
