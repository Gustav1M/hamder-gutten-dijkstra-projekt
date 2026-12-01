
export class WeightedMatrixGraph {

    #arr; 
    #numRows; 
    #numCols; 

    /**
    * A grid graph backed by a matrix of cell-entry weights.
    * Nodes are [row, col] pairs, and the grid cell at those coordinates is
    * either the weight of entering a cell (>= 0) or blocked (-1).
    *
    * @param {number[][]} arr    - The grid as weights (>= 0) or -1 for blocked cells.
    * @param {number} numRows    - Number of rows in the grid.
    * @param {number} numCols    - Number of columns in the grid.
    */
    constructor(arr, numRows, numCols) {
        this.#arr = arr;
        this.#numRows = numRows;
        this.#numCols = numCols;
    }

    valueAt(n) {
        return this.#arr[n[0]][n[1]];
    }

    inBounds(n) {
        let validRow = n[0] >= 0 && n[0] < this.#numRows;
        let validCol = n[1] >= 0 && n[1] < this.#numCols;
        return validRow && validCol;
    }

    /**
     * Given the node n, the method returns the list of neighbors of n.
     * @param {number[]} n - a node in the form of a two-element array containing the row- and column index
     * @returns {number[][]} - an array of nodes in the form of two-element arrays
     */
    neighbors(n) {
        let neighbors_to_n = [];
        let negihbors_pos = [[-1,0],[1,0],[0,-1],[0,1]];

        for (let i = 0; i < negihbors_pos.length; i++) {
            let neighbor = [n[0] + negihbors_pos[i][0], n[1] + negihbors_pos[i][1]];
            if (this.inBounds(neighbor) && this.valueAt(neighbor) !== -1) { 
                neighbors_to_n.push(neighbor);
            }
        }
        return neighbors_to_n
    }
    /**
     * Returns the cost of entering m.
     * @param {number[]} n - The node being moved from.
     * @param {number[]} m - The node being moved to.
     * @returns {number} The weight stored at m.
     */
    getWeight(n, m) { //n is used incase we want to update the code with an "inbetween nodes" weight
        return this.valueAt(m);
    }

    identicalNodes(n,m) {
        return n[0] === m[0] && n[1] === m[1];
    }

    key(n) {
        return n[0] + ',' + n[1];
    }

    numberOfNodes() {
        return this.#numCols * this.#numRows;
    }


}


