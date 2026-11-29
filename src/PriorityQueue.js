
export class PriorityQueue {
    #first = 0;
 
    #last = 0;
    #count = 0;
    #data;
    #arraySize;

    /**
     * A queue based on a circular array stored in the variable #data .
     * 
     * @param {number} maxNumItems - Maximum number of items that the queue can hold.
     */
    constructor(maxNumItems) {
        this.#data = new Array(maxNumItems);
        this.#arraySize = maxNumItems;
    }

    /**
     * Adds item to the queue.
     * Throws an error if the queue is full [Done]
     * @template Item - Can be any type
     * @param {Item} item - The item to be enqueued
     */
    enqueue(item, priority) {
        if (this.#count === this.#arraySize) {
            throw new Error("PriorityQueue is full");
        }
        this.#data[this.#last] = { item, priority };
        this.#last += 1;
        this.#last %= this.#arraySize;
        this.#count += 1;
}

    dequeue() {
        let lowest = Infinity;     // sets lowest as infinity because we try to find the lowest and when we update variable it will be lower than infinity
        for (let i = 0; i < this.#count; i++) {     // for every i smaller then the #count(elements in queue) it runs the following 2 lines
            const index = (this.#first + i) % this.#arraySize; //calculates the next place in the queue by taking first and adding i and then dividing the result with the arraysize to get the leftover resulting in the next position in the array
            lowest = Math.min(lowest, this.#data[index].priority); //compares lowest with the one reached in the queue and if its priority is smaller then lowest lowest is redefined
        } 
        let target = this.#first; //defines target as #first
        for (let i = 0; i < this.#count; i++) {  // same as before
            const index = (this.#first + i) % this.#arraySize;  // again same as before
            if (this.#data[index].priority === lowest) { // checks if the one reached in the queue is the same as the lowest
              target = index; // redefines target as the lowest index
              break; // stops the for loop
            }
        }
        const entry = this.#data[target]; // retrives the queue entry target and defines it as entry

        //following lines makes the values ready for the next call of the dequeue function
        this.#data[target] = this.#data[this.#first]; //replaces the lowest-priorityentry with the front of the queue
        this.#data[this.#first] = undefined; //undefines the first thus the next cycle of the det queue works as intented
        this.#first += 1; //makes the value first 1 bigger
        this.#first %= this.#arraySize; //makes sure that first never become bigger then arraysize
     this.#count -= 1; //makes the count smaller because 

    return entry.item; //returns the lowest priority item as its ready to get dequeued
}

    isEmpty() {
        return this.#count === 0;
    }
}