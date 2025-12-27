#include <iostream>
#include <vector>
#include <queue>
#include <climits>
using namespace std;
// Function to implement Dijkstra's Algorithm
void dijkstra(int src, vector<vector<pair<int, int>>> &graph, int V) {
   vector<int> dist(V, INT_MAX); // Distance array initialized to infinity
   dist[src] = 0;
   // Min-heap to store {distance, vertex}
   priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
   pq.push({0, src});
   while (!pq.empty()) {
       int u = pq.top().second; // Extract vertex with minimum distance
       pq.pop();
       for (auto &neighbor : graph[u]) {
           int v = neighbor.first;
           int weight = neighbor.second;
           // Relaxation step
           if (dist[u] + weight < dist[v]) {
               dist[v] = dist[u] + weight;
               pq.push({dist[v], v});
           }
       }
   }
   // Print shortest distances from source
   cout << "Vertex\tDistance from Source\n";
   for (int i = 0; i < V; i++) {
       cout << i << "\t" << dist[i] << "\n";
   }
}
int main() {
   int V = 9; // Number of vertices
   vector<vector<pair<int, int>>> graph(V);
   // Add edges (u, v, weight)
   graph[0].push_back({1, 4});
   graph[0].push_back({7, 8});
   graph[1].push_back({2, 8});
   graph[1].push_back({7, 11});
   graph[2].push_back({3, 7});
   graph[2].push_back({8, 2});
   graph[2].push_back({5, 4});
   graph[3].push_back({4, 9});
   graph[3].push_back({5, 14});
   graph[4].push_back({5, 10});
   graph[5].push_back({6, 2});
   graph[6].push_back({7, 1});
   graph[6].push_back({8, 6});
   graph[7].push_back({8, 7});
   dijkstra(0, graph, V); // Call Dijkstra's algorithm with source vertex 0
   return 0;
}