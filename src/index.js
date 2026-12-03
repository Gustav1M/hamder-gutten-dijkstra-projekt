/**
 * @module index
 * @description Entry point for the weighted shortest path npm package.
 *
 * Exports the core building blocks for finding the cheapest path in a
 * weighted grid, for example in computer games:
 * - {@link module:WeightedMatrixGraph WeightedMatrixGraph} — a grid graph
 *   backed by a 2D matrix where every cell has a weight. A weight of -1 is a
 *   wall, and 0 or higher is the cost of stepping onto the cell.
 * - {@link module:shortestPathDijkstra shortestPathDijkstra} — Dijkstra's
 *   algorithm for finding the cheapest path in a weighted graph.
 *
 * Example usage:
 * ```js
 *   import { WeightedMatrixGraph, shortestPathDijkstra } from 'shortest-path-dijkstra';
 *
 *   // -1 = wall, 0 or higher = cost of stepping onto the cell
 *   const grid = [
 *       [ 0, -1,  0],
 *       [ 0,  5,  0],
 *       [-1,  0,  0]
 *   ];
 *   const graph = new WeightedMatrixGraph(grid, 3, 3);
 *   const path = shortestPathDijkstra([0, 0], [2, 2], graph);
 * ```
 */

export { WeightedMatrixGraph } from './WeightedMatrixGraph.js';
export { shortestPathDijkstra } from './shortestPathDijkstra.js';
