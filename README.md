# Weighted Shortest Path

A small JavaScript library for finding the cheapest path through a grid where every cell has a cost. It uses Dijkstra's algorithm and a priority queue, and it works on grids with walls.

## Introduction

Weighted Shortest Path finds the cheapest route between two cells in a 2D grid. Each cell has a weight, which is the cost of stepping onto it:

- `-1` is a wall that cannot be entered
- `0` or higher is a walkable cell, where the number is the cost of entering it

Unlike a plain breadth-first search, which only counts steps, the library can choose a longer route if it is cheaper overall. This is useful for things like terrain, where a road is cheap and a swamp is expensive.

The library exports:

- `WeightedMatrixGraph`: a grid graph with weights on the cells
- `shortestPathDijkstra(s, t, g)`: finds the cheapest path from `s` to `t` in a graph `g`

Links:

- Demo: https://gustav1m.github.io/hamder-gutten-dijkstra-projekt/
- Tower Defence game that uses the library:  [https://github.com/Gustav1M/tower-defence-alexander-projekt2]
- API documentation  [https://gustav1m.github.io/hamder-gutten-dijkstra-projekt/docs/index.html](docs/index.html)
## Installation

Install directly from GitHub:

```bash
npm install github:Gustav1M/hamder-gutten-dijkstra-projekt
```


The library is an ES module, so use `import` (not `require`) and make sure your project has `"type": "module"` in `package.json`, or run it in the browser with `<script type="module">`.

## How to use

```javascript
import { WeightedMatrixGraph, shortestPathDijkstra } from 'YOUR-PACKAGE-NAME';

// -1 = wall, 0 or higher = cost of stepping onto the cell
const grid = [
    [ 0, -1,  0],
    [ 0,  5,  0],
    [-1,  0,  0]
];

const graph = new WeightedMatrixGraph(grid, 3, 3);
const path = shortestPathDijkstra([0, 0], [2, 2], graph);

console.log(path);
// [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]]
```

Nodes are `[row, column]` arrays. The result is an array of nodes from the start to the terminal (both included). If there is no route, the result is an empty array `[]`.

### Notes

- The cost of a path is the sum of the weights of every cell you step **onto**. The starting cell is not counted.
- Movement is up, down, left and right. There is no diagonal movement.
- Weights must not be negative, except `-1`, which means a wall.

### Using your own graph

`shortestPathDijkstra` does not depend on grids. It works on any graph object that provides these methods:

| Method | Description |
| --- | --- |
| `key(n)` | A unique string or number for node `n` |
| `identicalNodes(a, b)` | `true` if `a` and `b` are the same node |
| `neighbors(n)` | The nodes reachable from `n` in one step |
| `getWeight(n, m)` | The non-negative cost of stepping from `n` to `m` |
| `numberOfNodes()` | The total number of nodes in the graph |

## Running the tests

The tests run in the browser. Open [tests.html](test/tests.html) to run them.

## Contributors

- Gustav ([@Gustav1M](https://github.com/Gustav1M))
- Alexander ([@Alexandervaar](https://github.com/Alexandervaar))