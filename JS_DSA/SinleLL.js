// class has to be created for Node
class Node {
    constructor(data) {
      this.data = data;
      this.next = null;
    }
  }
  
  class SingleLinkedList
  {
    constructor() {
        this.head = null;
      }
    
     // Insert at the beginning
    insertAtBeginning(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
    }
  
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

    printList()
    {
        let temp = this.head;
        let result = "";
        while (temp !== null) {
          result += temp.data + " ---> ";
          temp = temp.next;
        }
        console.log(result + "null");
      }
  }

    var  sll = new SingleLinkedList();
    sll.insertAtBeginning(100);
    sll.printList();
    sll.insertAtBeginning(200);
    sll.printList();
    sll.insertAtBeginning(300);
    sll.printList();
    sll.insertAtEnd(120);
    sll.printList();
    sll.insertAtEnd(220);
    sll.printList();
    sll.deleteNode(100);
    sll.printList();
    