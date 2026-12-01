/**
 * we start with simpply copying and pasting the shortest ShortestPathASN bfs and working from there.
 * 
 * we have taking the privilege to copy the following also from shortestShortestPathASNbfs because its was a rather good despriction.
 * 
 * 
 * The type of a node is not fixed here: it is defined by the graph type of g, so any node representation is allowed as long as the graph supports it.
 * 
 * @template TNode
 * @param {TNode} s - Start node
 * @param {TNode} t - Terminal node
 * @param {object} g  - Graph object with the methods numberOfNodes(), key(), identicalNodes() and neighbors(), getWeight.
 * @returns {TNode[]} An array of nodes forming the shortest ShortestPathASN from s to t,
 *   Returns an empty array if no ShortestPathASN from s to t exists.
 */

import { PriorityQueue } from "./PriorityQueue.js";


//der skal mulighvis bruges export forand functionen

export function shortestPathDijkstra(s,t,g) {
    let costOfReachingNode = new Map();
    let comingFromNode = new Map();
    let completedNodes = new Set();
    let priorityQueue = new PriorityQueue(4*g.numberOfNodes()+1);

    costOfReachingNode.set(g.key(s),0);
    priorityQueue.enqueue(s, 0);



   
    while (!priorityQueue.isEmpty()){
        const n = priorityQueue.dequeue();
        const nKey = g.key(n);

        if (completedNodes.has(nKey)) continue;
        completedNodes.add(nKey);

        if (g.identicalNodes(n,t)) {
            const path = [t];
            let m = t;

            while (!g.identicalNodes(m,s)){
                m = comingFromNode.get(g.key(m));
                path.push(m);

            }
            return path.reverse();
        }


// opdaterer billigste kendte pris til hver nabo (hvis vi har fundet en billigere vej)
        for (const m of g.neighbors(n)) {
            const mKey = g.key(m);
            if (completedNodes.has(mKey)) continue;

            const newCost = costOfReachingNode.get(nKey) + g.getWeight(n,m);
            if (newCost < (costOfReachingNode.get(mKey) ?? Infinity)) {
                costOfReachingNode.set(mKey, newCost);
                comingFromNode.set(mKey, n);
                priorityQueue.enqueue(m, newCost);

            }

        }

    }    
return [];
}



// link for alexander if he needs help understanding
// https://claude.ai/chat/3463d965-cf50-47d1-b2e1-dadb43562266

