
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
        let lowest = Infinity;
        for (let i = 0; i < this.#count; i++) {
            const index = (this.#first + i) % this.#arraySize;
            lowest = Math.min(lowest, this.#data[index].priority);
        } 
        let target = this.#first;
        for (let i = 0; i < this.#count; i++) {
            const index = (this.#first + i) % this.#arraySize;
            if (this.#data[index].priority === lowest) {
              target = index;
              break;
            }
        }
        const entry = this.#data[target];
        this.#data[target] = this.#data[this.#first];
        this.#data[this.#first] = undefined;
        this.#first += 1;
        this.#first %= this.#arraySize;
     this.#count -= 1;

    return entry.item;
}

    isEmpty() {
        return this.#count === 0;
    }
}