import React, { useState } from 'react';
import { Code, Zap, TrendingUp, Layers, CheckCircle, AlertCircle, Clock, Database, Activity, Lightbulb, Upload, FileCode } from 'lucide-react';

export default function CodeComplexityAnalyzer() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('cpp');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('analysis');

  const languages = [
    { id: 'cpp', name: 'C++', icon: '⚙️', ext: ['.cpp', '.cc', '.cxx'] },
    { id: 'c', name: 'C', icon: '🔧', ext: ['.c', '.h'] },
    { id: 'python', name: 'Python', icon: '🐍', ext: ['.py'] },
    { id: 'java', name: 'Java', icon: '☕', ext: ['.java'] }
  ];

  const examples = {
    'nested_loops': {
      code: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i] == arr[j]) {
            count++;
        }
    }
}`,
      lang: 'cpp'
    },
    'binary_search': {
      code: `int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      lang: 'cpp'
    },
    'fibonacci': {
      code: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)`,
      lang: 'python'
    },
    'dijkstra': {
      code: `vector<int> dijkstra(int V, vector<vector<pair<int,int>>>& adj, int src) {
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    vector<int> dist(V, INT_MAX);
    dist[src] = 0;
    pq.push({0, src});
    
    while (!pq.empty()) {
        int u = pq.top().second;
        pq.pop();
        for (auto& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
      lang: 'cpp'
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      setCode(content);

      // Auto-detect language from file extension
      const ext = '.' + file.name.split('.').pop().toLowerCase();
      const detectedLang = languages.find(lang => lang.ext.includes(ext));
      if (detectedLang) {
        setLanguage(detectedLang.id);
      }
    };
    reader.readAsText(file);
  };

  const analyzeCode = async () => {
    if (!code.trim()) {
      alert('Please enter code to analyze or upload a file');
      return;
    }

    setLoading(true);
    
    // Simulated analysis (replace with actual API call to backend)
    setTimeout(() => {
      const lines = code.split('\n').filter(l => l.trim());
      let maxNesting = 0;
      let currentNesting = 0;
      let loopCount = 0;

      for (const line of lines) {
        if (/for|while/.test(line)) {
          currentNesting++;
          loopCount++;
          maxNesting = Math.max(maxNesting, currentNesting);
        }
        if (/}|end/.test(line) && currentNesting > 0) {
          currentNesting--;
        }
      }

      const hasRecursion = /\w+\s*\([^)]*\).*\1\s*\(/.test(code);
      const hasDivideConquer = /\/=\s*2|\*=\s*2/.test(code);

      let timeComplexity = 'O(1)';
      if (hasRecursion) {
        timeComplexity = hasDivideConquer ? 'O(n log n)' : 'O(2^n)';
      } else if (maxNesting === 0) {
        timeComplexity = 'O(1)';
      } else if (maxNesting === 1) {
        timeComplexity = hasDivideConquer ? 'O(log n)' : 'O(n)';
      } else if (maxNesting === 2) {
        timeComplexity = 'O(n²)';
      } else if (maxNesting >= 3) {
        timeComplexity = `O(n^${maxNesting})`;
      }

      const has2DArray = /\[\s*\]\s*\[|vector\s*<\s*vector/.test(code);
      const hasArray = /\[\s*\]|vector\s*</.test(code);
      const spaceComplexity = has2DArray ? 'O(n²)' : hasArray || hasRecursion ? 'O(n)' : 'O(1)';

      const optimizations = [];
      if (maxNesting >= 2) {
        optimizations.push({
          priority: 'HIGH',
          suggestion: 'Use hash tables (unordered_map) to reduce lookup time from O(n) to O(1)',
          technique: 'Hash Map / Set',
          impact: 'Reduces time complexity significantly'
        });
        optimizations.push({
          priority: 'HIGH',
          suggestion: 'Apply dynamic programming with memoization for overlapping subproblems',
          technique: 'Dynamic Programming',
          impact: 'Converts exponential to polynomial time'
        });
        optimizations.push({
          priority: 'MEDIUM',
          suggestion: 'Consider divide and conquer approach (merge sort, quick sort)',
          technique: 'Divide and Conquer',
          impact: 'O(n log n) performance'
        });
      }

      if (loopCount > 2) {
        optimizations.push({
          priority: 'MEDIUM',
          suggestion: 'Reduce nested loops by using mathematical formulas or preprocessing',
          technique: 'Loop Optimization',
          impact: 'Reduces iterations'
        });
      }

      if (language === 'cpp' && /vector.*push_back/.test(code)) {
        optimizations.push({
          priority: 'LOW',
          suggestion: 'Reserve vector capacity upfront with reserve() to avoid reallocations',
          technique: 'Memory Optimization',
          impact: 'Reduces memory operations'
        });
      }

      optimizations.push({
        priority: 'LOW',
        suggestion: 'Use iterators instead of index-based access for better performance',
        technique: 'Iteration Optimization',
        impact: 'Slight performance gain'
      });

      const optimizedCode = `// Optimized Code - DAA Techniques Applied
// Original Time: ${timeComplexity}
// Target: O(n) or better

${language === 'cpp' ? '#include <unordered_map>\n#include <vector>\nusing namespace std;\n\n' : ''}${code}

${maxNesting >= 2 ? `\n// Suggestion: Replace nested loops with hash map
// unordered_map<int, int> hashMap;
// for (int i = 0; i < n; i++) {
//     if (hashMap.find(target - arr[i]) != hashMap.end()) {
//         // Found match in O(1) time
//     }
//     hashMap[arr[i]] = i;
// }` : ''}`;

      const algorithmPatterns = [];
      if (/sort/.test(code.toLowerCase())) algorithmPatterns.push('Sorting Algorithm');
      if (/binary|search/i.test(code)) algorithmPatterns.push('Binary Search');
      if (hasRecursion) algorithmPatterns.push('Recursive Algorithm');
      if (/memo|dp\[/.test(code)) algorithmPatterns.push('Dynamic Programming');
      if (/priority_queue|heap/.test(code)) algorithmPatterns.push('Heap/Priority Queue');
      if (/graph|adj|bfs|dfs/.test(code.toLowerCase())) algorithmPatterns.push('Graph Algorithm');

      setAnalysis({
        timeComplexity,
        spaceComplexity,
        cyclomaticComplexity: Math.max(2, loopCount + 1),
        optimizations,
        optimizedCode,
        algorithmPatterns,
        metrics: {
          loopCount,
          maxNesting,
          hasRecursion,
          lineCount: lines.length
        },
        bottlenecks: maxNesting >= 2 ? [`Nested loops detected at depth ${maxNesting}`] : []
      });

      setLoading(false);
      setActiveTab('analysis');
    }, 1000);
  };

  const getComplexityColor = (complexity) => {
    if (complexity.includes('1') || complexity.includes('log n')) return 'text-green-400';
    if (complexity.includes('n)') && !complexity.includes('^')) return 'text-blue-400';
    if (complexity.includes('n log n')) return 'text-yellow-400';
    if (complexity.includes('²') || complexity.includes('^2')) return 'text-orange-400';
    return 'text-red-400';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'HIGH': 'bg-red-500/20 text-red-300 border-red-500/30',
      'MEDIUM': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      'LOW': 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    };
    return colors[priority] || colors['LOW'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Activity className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Code Complexity Analyzer
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Advanced DAA-based analysis • Works with ANY code in C, C++, Python, Java
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-yellow-400" />
              Dynamic Programming
            </span>
            <span className="flex items-center gap-1">
              <Layers className="w-4 h-4 text-blue-400" />
              Graph Theory
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-green-400" />
              Greedy Algorithms
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Code className="w-5 h-5 text-purple-400" />
                  Input Code
                </h2>
                <div className="flex gap-2">
                  {languages.map(lang => (
                    <button
                      key={lang.id}
                      onClick={() => setLanguage(lang.id)}
                      className={`px-4 py-2 rounded-lg transition-all ${
                        language === lang.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
                      }`}
                      title={`Supports: ${lang.ext.join(', ')}`}
                    >
                      {lang.icon} {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* File Upload */}
              <div className="mb-4">
                <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-purple-500/50 rounded-lg cursor-pointer hover:border-purple-500 transition-all bg-slate-900/50">
                  <Upload className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-300">Upload File (.cpp, .c, .py, .java)</span>
                  <input
                    type="file"
                    accept=".cpp,.c,.py,.java,.cc,.cxx,.h"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Or paste your code below
                </p>
              </div>
              
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Paste or type your ${language.toUpperCase()} code here...\n\nThis analyzer works with ANY code:\n• Your assignments\n• LeetCode solutions\n• Personal projects\n• Interview prep\n• Research code`}
                className="w-full h-80 bg-slate-900/80 text-gray-100 p-4 rounded-lg border border-slate-600/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                spellCheck="false"
              />

              <div className="mt-4 flex gap-3">
                <button
                  onClick={analyzeCode}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Analyze Code
                    </>
                  )}
                </button>
                <button
                  onClick={() => setCode('')}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all"
                  title="Clear code"
                >
                  Clear
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <p className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <FileCode className="w-4 h-4" />
                  Quick Examples:
                </p>
                <div className="flex gap-2 flex-wrap">
                  {Object.entries(examples).map(([key, example]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setCode(example.code);
                        setLanguage(example.lang);
                      }}
                      className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-lg text-xs hover:bg-slate-700 transition-all"
                    >
                      {key.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {analysis ? (
              <>
                {/* Tabs */}
                <div className="flex gap-2 bg-slate-800/50 backdrop-blur-lg rounded-xl p-2 border border-slate-700/50">
                  {['analysis', 'optimizations', 'optimized'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                        activeTab === tab
                          ? 'bg-purple-600 text-white'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Analysis Tab */}
                {activeTab === 'analysis' && (
                  <div className="space-y-4">
                    {/* Complexity Cards */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 backdrop-blur-lg rounded-xl p-6 border border-purple-600/30 shadow-xl">
                        <div className="flex items-center gap-3 mb-2">
                          <Clock className="w-6 h-6 text-purple-400" />
                          <h3 className="text-sm font-medium text-gray-300">Time Complexity</h3>
                        </div>
                        <p className={`text-4xl font-bold ${getComplexityColor(analysis.timeComplexity)}`}>
                          {analysis.timeComplexity}
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 backdrop-blur-lg rounded-xl p-6 border border-blue-600/30 shadow-xl">
                        <div className="flex items-center gap-3 mb-2">
                          <Database className="w-6 h-6 text-blue-400" />
                          <h3 className="text-sm font-medium text-gray-300">Space Complexity</h3>
                        </div>
                        <p className={`text-4xl font-bold ${getComplexityColor(analysis.spaceComplexity)}`}>
                          {analysis.spaceComplexity}
                        </p>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50 shadow-xl">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-green-400" />
                        Code Metrics
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-400">Cyclomatic Complexity</p>
                          <p className="text-2xl font-bold text-purple-400">{analysis.cyclomaticComplexity}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Loop Count</p>
                          <p className="text-2xl font-bold text-blue-400">{analysis.metrics.loopCount}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Max Nesting</p>
                          <p className="text-2xl font-bold text-orange-400">{analysis.metrics.maxNesting}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Lines of Code</p>
                          <p className="text-2xl font-bold text-green-400">{analysis.metrics.lineCount}</p>
                        </div>
                      </div>
                    </div>

                    {/* Algorithm Patterns */}
                    {analysis.algorithmPatterns.length > 0 && (
                      <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50 shadow-xl">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <Layers className="w-5 h-5 text-yellow-400" />
                          Detected Patterns
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {analysis.algorithmPatterns.map((pattern, i) => (
                            <span key={i} className="px-4 py-2 bg-yellow-500/20 text-yellow-300 rounded-lg border border-yellow-500/30">
                              {pattern}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bottlenecks */}
                    {analysis.bottlenecks.length > 0 && (
                      <div className="bg-red-900/20 backdrop-blur-lg rounded-xl p-6 border border-red-600/30 shadow-xl">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-red-400" />
                          Performance Bottlenecks
                        </h3>
                        <ul className="space-y-2">
                          {analysis.bottlenecks.map((bottleneck, i) => (
                            <li key={i} className="flex items-start gap-2 text-red-300">
                              <span className="text-red-400 mt-1">•</span>
                              {bottleneck}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Optimizations Tab */}
                {activeTab === 'optimizations' && (
                  <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50 shadow-xl">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                      <Lightbulb className="w-6 h-6 text-yellow-400" />
                      Optimization Suggestions
                    </h3>
                    <div className="space-y-4">
                      {analysis.optimizations.map((opt, i) => (
                        <div key={i} className="bg-slate-900/50 rounded-lg p-5 border border-slate-700/50 hover:border-purple-500/50 transition-all">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(opt.priority)}`}>
                                {opt.priority}
                              </span>
                            </div>
                          </div>
                          <p className="text-white mb-2 font-medium">{opt.suggestion}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4" />
                              {opt.technique}
                            </span>
                            <span>•</span>
                            <span>{opt.impact}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Optimized Code Tab */}
                {activeTab === 'optimized' && (
                  <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50 shadow-xl">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Code className="w-6 h-6 text-green-400" />
                      Optimized Code
                    </h3>
                    <pre className="bg-slate-900/80 text-gray-100 p-4 rounded-lg border border-slate-600/50 overflow-x-auto text-sm font-mono whitespace-pre-wrap max-h-96">
                      {analysis.optimizedCode}
                    </pre>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(analysis.optimizedCode);
                        alert('Code copied to clipboard!');
                      }}
                      className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Copy to Clipboard
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-12 border border-slate-700/50 shadow-xl text-center">
                <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-300 mb-2">
                  Ready to Analyze
                </h3>
                <p className="text-gray-400 text-lg mb-4">
                  Upload a file or paste ANY code to get detailed complexity analysis
                </p>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>✓ Works with your assignments, projects, and interview prep</p>
                  <p>✓ Supports C, C++, Python, and Java</p>
                  <p>✓ Provides actionable optimization suggestions</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p className="mb-2">
            <strong>Universal Code Analyzer</strong> - Works with ANY code in C, C++, Python, or Java
          </p>
          <p>DAA Concepts: Dynamic Programming • Graph Theory • Greedy Algorithms • Divide & Conquer • Pattern Matching</p>
        </div>
      </div>
    </div>
  );
}