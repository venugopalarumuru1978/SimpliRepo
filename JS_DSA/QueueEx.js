class Queue
{
    constructor()
    {
        console.log("Queue created");
        this.items = [];
    }

    enqueue(val)
    {
        this.items.push(val);
    }

    dequeue()
    {
        if(this.items.length == 0)
        {
            return "Queue is empty";
        }
        else
        {
            return this.items.shift();
        }
    }

    peek()
    {
        if(this.items.length == 0)
        {
            return "Queue is empty";
        }
        else
        {
            return this.items[0];
        }
    }   

    showItems()
    {
        console.log(this.items);
    }
}

let queue = new Queue(); // object creation
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);
queue.enqueue(50);
queue.enqueue(60);

queue.showItems();
console.log(queue.dequeue()); // Output: 10
queue.showItems();

console.log(queue.dequeue()); // Output: 20
queue.showItems();

console.log(queue.peek()); // Output: 30
