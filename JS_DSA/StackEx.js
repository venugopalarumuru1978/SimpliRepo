class Stack
{
    constructor()
    {
        console.log("Stack created");
        this.items = [];
    }

    addItem(val)
    {
        this.items.push(val);
    }

    removeItem()
    {
        if(this.items.length == 0)
        {
            return "Stack is empty";
        }
        else
        {
            return this.items.pop();
        }
    }

    peek()
    {
        if(this.items.length == 0)
        {
            return "Stack is empty";
        }
        else
        {
            return this.items[this.items.length - 1];
        }
    }

    showItems()
    {
        console.log(this.items);
    }
}

let stack = new Stack(); // object creation
stack.addItem(10);
stack.addItem(20);
stack.addItem(30);
stack.addItem(40);
stack.addItem(50);
stack.showItems(); 
console.log(stack.removeItem()); // Output: 50
stack.showItems(); 
console.log(stack.removeItem()); // Output: 40
stack.showItems(); 
console.log(stack.peek()); // Output: 30
