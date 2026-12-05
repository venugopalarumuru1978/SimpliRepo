class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
  }

  // Insert at the beginning
  insertAtBeginning(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }

  // Insert at the end
  insertAtEnd(data) {
    const newNode = new Node(data);
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    let last = this.head;
    while (last.next !== null) {
      last = last.next;
    }
    last.next = newNode;
  }

  // Delete a node by value
  deleteNode(key) {
    let temp = this.head;
    let prev = null;

    // If head node holds the key
    if (temp !== null && temp.data === key) {
      this.head = temp.next;
      return;
    }

    // Search for the key
    while (temp !== null && temp.data !== key) {
      prev = temp;
      temp = temp.next;
    }

    // Key not found
    if (temp === null) return;

    // Unlink the node
    prev.next = temp.next;
  }

  // Traverse and print the list
  printList() {
    let temp = this.head;
    let result = "";
    while (temp !== null) {
      result += temp.data + " ---> ";
      temp = temp.next;
    }
    console.log(result + "null");
  }
}

// Example Usage
const list = new SinglyLinkedList();
list.insertAtEnd(1);
list.insertAtEnd(2);
list.insertAtEnd(3);
list.insertAtBeginning(4);

list.printList(); // 4 ---> 1 ---> 2 ---> 3 ---> null

list.deleteNode(2);
list.printList(); // 4 ---> 1 ---> 3 ---> null