class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // Add a node to the end of the list - O(1)
  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head; // Points to itself
    } else {
      newNode.next = this.head; // New node points back to head
      this.tail.next = newNode; // Old tail points to new node
      this.tail = newNode;      // Update tail reference
    }
    this.size++;
  }

  // Add a node to the beginning of the list - O(1)
  prepend(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head;
    } else {
      newNode.next = this.head; // New node points to current head
      this.tail.next = newNode; // Tail updates its link to new head
      this.head = newNode;      // Update head reference
    }
    this.size++;
  }

  // Remove the first node matching the given value - O(n)
  remove(data) {
    if (!this.head) return null;

    let current = this.head;
    let prev = this.tail;

    for (let i = 0; i < this.size; i++) {
      if (current.data === data) {
        if (this.size === 1) {
          this.head = null;
          this.tail = null;
        } else {
          prev.next = current.next;
          if (current === this.head) this.head = current.next;
          if (current === this.tail) this.tail = prev;
        }
        this.size--;
        return current.data;
      }
      prev = current;
      current = current.next;
    }
    return null;
  }

  // Traverse and print the list safely using a do-while loop
  print() {
    if (!this.head) {
      console.log("List is empty");
      return;
    }

    let current = this.head;
    const elements = [];

    do {
      elements.push(current.data);
      current = current.next;
    } while (current !== this.head);

    console.log(elements.join(" -> ") + " -> (back to head)");
  }
}

// --- Example Usage ---
const cll = new CircularLinkedList();
cll.append(10);
cll.append(20);
cll.append(30);
cll.prepend(5);

cll.print(); // Output: 5 -> 10 -> 20 -> 30 -> (back to head)

cll.remove(20);
cll.print(); // Output: 5 -> 10 -> 30 -> (back to head)
