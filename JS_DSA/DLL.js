class Node {
    constructor(value) {
      this.value = value;
      this.next = null;
      this.prev = null;
    }
  }
  
  class DoublyLinkedList {
    constructor() {
      this.head = null;
      this.tail = null;
      this.length = 0;
    }
  
    // Add a node to the end of the list
    append(value) {
      const newNode = new Node(value);
  
      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        newNode.prev = this.tail;
        this.tail.next = newNode;
        this.tail = newNode;
      }
  
      this.length++;
      return this;
    }
  
    // Add a node to the beginning of the list
    prepend(value) {
      const newNode = new Node(value);
  
      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
      }
  
      this.length++;
      return this;
    }
  
    // Remove the first node with the matching value
    remove(value) {
      let current = this.head;
  
      while (current) {
        if (current.value === value) {
          if (current === this.head && current === this.tail) {
            this.head = null;
            this.tail = null;
          } else if (current === this.head) {
            this.head = this.head.next;
            this.head.prev = null;
          } else if (current === this.tail) {
            this.tail = this.tail.prev;
            this.tail.next = null;
          } else {
            current.prev.next = current.next;
            current.next.prev = current.prev;
          }
  
          this.length--;
          return true;
        }
        current = current.next;
      }
  
      return false;
    }
  
    // Print values from head to tail
    printForward() {
      const values = [];
      let current = this.head;
      while (current) {
        values.push(current.value);
        current = current.next;
      }
      console.log(values.join(' <-> '));
    }
  
    // Print values from tail to head
    printBackward() {
      const values = [];
      let current = this.tail;
      while (current) {
        values.push(current.value);
        current = current.prev;
      }
      console.log(values.join(' <-> '));
    }
  }
  
  // --- Example Usage ---
  const list = new DoublyLinkedList();
  list.append(10);
  list.append(20);
  list.prepend(5);
  
  list.printForward();  // Output: 5 <-> 10 <-> 20
  list.printBackward(); // Output: 20 <-> 10 <-> 5
  
  list.remove(10);
  list.printForward();  // Output: 5 <-> 20
  