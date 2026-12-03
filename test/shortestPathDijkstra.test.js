
import { describe, test, assertEquals } from './testUtils.js';
import { WeightedMatrixGraph } from '../src/WeightedMatrixGraph.js';
import { shortestPathDijkstra } from '../src/shortestParthDijkstra.js';

export function runShortestPathDijkstraTests() {
    describe("shortestPathDijkstra");

    test("takes a longer but cheaper detour instead of the fewest steps", () => {
        const g = new WeightedMatrixGraph([
            [1, 9, 1],
            [1, 1, 1]
        ], 2, 3);
        assertEquals(
            shortestPathDijkstra([0, 0], [0, 2], g),
            [[0, 0], [1, 0], [1, 1], [1, 2], [0, 2]]
        );
    });

    test("walls are avoided and weight 0 cells are valid to walk through", () => {
        const g = new WeightedMatrixGraph([
            [0, -1, 0],
            [0,  0, 0]
        ], 2, 3);
        assertEquals(
            shortestPathDijkstra([0, 0], [0, 2], g),
            [[0, 0], [1, 0], [1, 1], [1, 2], [0, 2]]
        );
    });
}
