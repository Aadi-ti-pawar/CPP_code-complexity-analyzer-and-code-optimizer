<<<<<<< HEAD
# Code Complexity Analyzer - DAA Project 🚀

## 📋 Project Overview
An advanced **Code Complexity Analyzer** built using Design and Analysis of Algorithms (DAA) concepts. Analyzes time/space complexity of code in **C, C++, Python, and Java**, and provides intelligent optimization suggestions with optimized code output.

**Final Year BTech Project** | **Course: Design and Analysis of Algorithms**

---

## 🎯 Key Features

### Core Functionality
- ⏱️ **Time Complexity Analysis** - Detects O(1) to O(2^n) complexities
- 💾 **Space Complexity Analysis** - Memory usage analysis
- 📊 **Cyclomatic Complexity** - Code complexity metrics
- 🎯 **Algorithm Pattern Detection** - Identifies sorting, searching, DP, graphs, etc.
- 💡 **Smart Optimization Suggestions** - Ranked by priority (HIGH/MEDIUM/LOW)
- ✨ **Optimized Code Generation** - Generates improved code with comments
- 📤 **File Upload Support** - Upload .cpp, .c, .py, .java files
- 🔍 **Real-time Analysis** - Instant results

### Supported Languages
- C++ (.cpp, .cc, .cxx)
- C (.c, .h)
- Python (.py)
- Java (.java)

---

## 📚 DAA Concepts Implemented

### Backend (C++ & Node.js)
1. **Dynamic Programming** - Memoization for repeated pattern analysis
2. **Graph Theory** - Control Flow Graph (CFG) for complexity analysis
3. **Greedy Algorithms** - Optimization suggestion selection
4. **Divide and Conquer** - Code parsing and analysis
5. **String Matching** - Pattern recognition (KMP/Boyer-Moore concepts)
6. **Tree Traversal** - Abstract Syntax Tree (AST) analysis
7. **Backtracking** - Finding optimal code patterns
8. **LRU Cache** - Performance optimization with caching
9. **Topological Sort** - Dependency analysis
10. **Hash Tables** - Fast pattern lookup

### Algorithm Detection
- Sorting Algorithms (Bubble, Quick, Merge, etc.)
- Searching Algorithms (Binary Search, Linear Search)
- Graph Algorithms (BFS, DFS, Dijkstra)
- Dynamic Programming patterns
- Greedy approaches
- Divide & Conquer techniques

---

## 📁 Project Structure

```
CPP-COMPLEXITY-ANALYZER/
│
├── backend/
│   ├── complexity_analyzer.cpp    # C++ analysis engine (Advanced DAA logic)
│   ├── package.json              # Node.js dependencies
│   └── server.js                 # Express.js REST API server
│
├── examples/                     # Sample code files for testing
│   ├── bubble_sort.cpp           # O(n²) sorting example
│   ├── dijkstra.cpp              # O(E log V) graph algorithm
│   └── fibonacci.py              # O(2^n) recursive example
│
├── public/                       # Frontend files
│   ├── app.js                    # React application (optional)
│   └── index.html                # Main web interface
│
├── README.md                     # Project documentation (this file)
└── test.js                       # Automated test suite
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for REST API
- **C++** - Core complexity analysis engine (optional)
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** (via CDN) - UI framework
- **Tailwind CSS** (via CDN) - Styling
- **Babel** (via CDN) - JSX transformation

### Tools
- **npm** - Package manager
- **g++** - C++ compiler (optional)

---

## ⚙️ Installation & Setup

### Prerequisites
```bash
# Check if Node.js is installed
node --version    # Should be v14.0.0 or higher
npm --version     # Should be v6.0.0 or higher

# (Optional) Check C++ compiler
g++ --version     # For C++ engine compilation
```

### Step 1: Navigate to Backend Directory
```bash
cd CPP-COMPLEXITY-ANALYZER/backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- `express` - Web server framework
- `cors` - Cross-origin support
- `body-parser` - Request body parsing

### Step 3: (Optional) Compile C++ Engine
```bash
# If you want to use the advanced C++ analyzer
npm run build:cpp

# Or manually:
g++ -std=c++17 -O2 complexity_analyzer.cpp -o complexity_analyzer
```

---

## 🚀 How to Run

### Method 1: Quick Start (Recommended)
```bash
# From the backend directory
cd backend
npm start
```

**Output:**
```
🚀 Code Complexity Analyzer Server running on port 5000
📊 DAA Concepts Implemented:
   - LRU Cache for performance
   - Pattern matching algorithms
   - Graph-based complexity analysis
   - Greedy optimization selection
```

### Method 2: Development Mode (Auto-reload)
```bash
cd backend
npm run dev    # Uses nodemon for auto-restart on file changes
```

### Method 3: Access the Application
Open your browser and navigate to:
```
http://localhost:5000
```

---

## 🎮 How to Use

### Option 1: Upload Code File
1. Click **"Upload File"** button
2. Select a `.cpp`, `.c`, `.py`, or `.java` file
3. Code auto-loads in the editor
4. Click **"Analyze Code"**
5. View results in 3 tabs:
   - **Analysis** - Complexity metrics
   - **Optimizations** - Suggestions
   - **Optimized** - Improved code

### Option 2: Paste Code Manually
1. Select language (C++, C, Python, Java)
2. Paste your code in the text area
3. Click **"Analyze Code"**
4. Get instant results

### Option 3: Try Examples
1. Click on quick example buttons:
   - Bubble Sort O(n²)
   - Binary Search O(log n)
   - Fibonacci O(2^n)
   - Dijkstra O(E log V)
2. Code loads automatically
3. Analyze to see complexity breakdown

---

## 📊 Example Usage

### Input Code:
```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i] == arr[j]) {
            count++;
        }
    }
}
```

### Analysis Output:
```
Time Complexity: O(n²)
Space Complexity: O(1)
Cyclomatic Complexity: 3
Loop Count: 2
Max Nesting Depth: 2

Optimizations:
[HIGH] Use hash tables (unordered_map) to reduce lookup time from O(n) to O(1)
[HIGH] Apply dynamic programming with memoization
[MEDIUM] Reduce nested loops using preprocessing

Bottlenecks:
• Nested loops detected at depth 2
```

---

## 🧪 Testing

### Run Test Suite
```bash
# From root directory
node test.js
```

### Test Cases Included:
- Bubble Sort - O(n²)
- Binary Search - O(log n)
- Fibonacci Recursive - O(2^n)
- Linear Search - O(n)
- Matrix Multiplication - O(n³)
- Merge Sort - O(n log n)
- Dynamic Programming - O(n)
- Two Sum with Hash Map - O(n)
- Constant Time Operations - O(1)
- Graph BFS Traversal - O(V+E)

**Expected Output:**
```
🚀 Starting Code Complexity Analyzer Tests...

Test 1/10: Bubble Sort - O(n²)
✅ TEST PASSED

Test 2/10: Binary Search - O(log n)
✅ TEST PASSED

...

TEST SUMMARY
Total Tests: 10
Passed: 10
Failed: 0
Success Rate: 100%

🎉 ALL TESTS PASSED! 🎉
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### 1. Health Check
```http
GET /api/health
```
**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0"
}
```

### 2. Analyze Code
```http
POST /api/analyze
Content-Type: application/json
```
**Request Body:**
```json
{
  "code": "for (int i = 0; i < n; i++) { ... }",
  "language": "cpp"
}
```
**Response:**
```json
{
  "timeComplexity": "O(n²)",
  "spaceComplexity": "O(1)",
  "cyclomaticComplexity": 5,
  "optimizations": [...],
  "optimizedCode": "...",
  "algorithmPatterns": ["Sorting Algorithm"],
  "metrics": {
    "loopCount": 2,
    "maxNesting": 2,
    "hasRecursion": false,
    "lineCount": 10
  },
  "bottlenecks": ["Nested loops at depth 2"],
  "cached": false
}
```

### 3. Get Supported Languages
```http
GET /api/languages
```

### 4. Get Example Code
```http
GET /api/examples
```

### Example cURL Request:
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)",
    "language": "python"
  }'
```

---

## 📖 Project Workflow

```
User Input (Code)
      ↓
Frontend (React)
      ↓
API Request (POST /api/analyze)
      ↓
Backend (Express.js)
      ↓
LRU Cache Check
      ↓
Code Analysis Engine
   ├─ Tokenization
   ├─ CFG Generation (Graph Theory)
   ├─ Loop Detection (DP)
   ├─ Pattern Matching (String Algorithms)
   └─ Complexity Calculation
      ↓
Optimization Suggestions (Greedy Selection)
      ↓
Optimized Code Generation
      ↓
JSON Response
      ↓
Frontend Display (3 Tabs)
```

---

## 🎓 Academic Value

### Learning Outcomes:
1. ✅ Practical implementation of 10+ DAA concepts
2. ✅ Real-world algorithm analysis
3. ✅ Full-stack development experience
4. ✅ REST API design
5. ✅ Code optimization techniques
6. ✅ Performance analysis

### Applicable For:
- Final Year BTech Projects
- Algorithm Analysis Assignments
- Interview Preparation Tool
- Code Review Helper
- Learning Resource

---

## 🐛 Troubleshooting

### Issue 1: Port 5000 Already in Use
```bash
# Find and kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9

# Or change port in server.js:
const PORT = 3000;  // Change to any available port
```

### Issue 2: Module Not Found
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue 3: CORS Error
Ensure `cors` is enabled in `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

### Issue 4: React Not Loading
Clear browser cache or use incognito mode. CDN links should load automatically.

---

## 📝 File Descriptions

| File | Purpose |
|------|---------|
| `backend/server.js` | Express API server with LRU cache |
| `backend/complexity_analyzer.cpp` | C++ analysis engine (advanced) |
| `backend/package.json` | Node.js dependencies |
| `public/index.html` | Main web interface |
| `public/app.js` | React components (optional) |
| `examples/*.cpp` | Sample C++ code for testing |
| `examples/*.py` | Sample Python code |
| `test.js` | Automated test suite |
| `README.md` | This documentation |

---

## 🚀 Deployment (Optional)

### Deploy to Heroku:
```bash
# Create Procfile
echo "web: node backend/server.js" > Procfile

# Deploy
heroku login
heroku create cpp-complexity-analyzer
git push heroku main
```

### Deploy to Vercel:
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## 🤝 Contributing

This is an academic project. If you want to improve it:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

MIT License - Free for educational and commercial use

---

## 👨‍💻 Author

**[Your Name]**
- Course: Design and Analysis of Algorithms
- Degree: BTech Computer Science
- Year: Final Year
- Institution: [Your College Name]

---

## 🙏 Acknowledgments

- DAA Course Instructor: [Professor Name]
- Concepts: CLRS (Introduction to Algorithms)
- Technologies: React, Node.js, Express, Tailwind CSS
- Inspiration: Code analysis tools like Big-O Cheat Sheet

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Run `node test.js` to verify setup
3. Check browser console for errors (F12)
4. Verify backend is running: `http://localhost:5000/api/health`

---

## 🎯 Quick Commands Reference

```bash
# Install dependencies
cd backend && npm install

# Start server
cd backend && npm start

# Run tests
node test.js

# Compile C++ (optional)
cd backend && npm run build:cpp

# Development mode
cd backend && npm run dev
```

---

**Last Updated:** January 2025  
**Version:** 1.0.0  
**Status:** Production Ready ✅

---

## 🌟 Star this project if it helped you!

Made with ❤️ for learning DAA concepts
=======
# CPP_code-complexity-analyzer-and-code-optimizer
C++ Code Complexity Analyzer and Code Optimizer analyzes C++ programs to estimate time and space complexity using Big-O notation. It detects inefficient loops and redundant computations and suggests optimizations to improve performance and code quality without executing the code.
 3ec96476631f64af29ec929213c34dff92f8b4df
