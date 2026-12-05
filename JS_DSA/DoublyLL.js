class Node {
    constructor(value) {
      this.value = value;
      this.next = null;
      this.prev = null;
    }
  }

class DoubleLinkedList
{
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
      
        // Add a node to the begin of the list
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
    
        while (current!=null) {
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
        while (current!=null) {
          values.push(current.value);
          current = current.next;
        }
        console.log(values.join(' <-> '));
      }

          // Print values from tail to head
          printBackward() {
            const values = [];
            let current = this.tail;
            while (current!=null) {
              values.push(current.value);
              current = current.prev;
            }
            console.log(values.join(' <-> '));
          }    
    }


var dll = new DoubleLinkedList();
dll.append(100);
dll.printForward();
dll.append(200);
dll.printForward();
dll.append(300);
dll.printForward();
dll.append(400);
dll.printForward();
dll.append(500);
dll.printForward();
dll.prepend(120);
dll.printForward();
dll.prepend(220);
dll.printForward();
dll.printBackward();
dll.remove(220);
dll.printForward();
dll.remove(500);
dll.printForward();
dll.remove(300);
dll.printForward();
