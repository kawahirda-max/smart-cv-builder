#!/bin/bash
# Smart CV Builder — Start both servers
# Engineered by Suleiman Nabhan

echo ""
echo "🚀 Starting Smart CV Builder..."
echo "================================"

# Check node
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org"
  exit 1
fi

ROOT="$(cd "$(dirname "$0")" && pwd)"

# Install backend deps if needed
if [ ! -d "$ROOT/backend/node_modules" ]; then
  echo "📦 Installing backend dependencies..."
  cd "$ROOT/backend" && npm install --silent
fi

# Install frontend deps if needed
if [ ! -d "$ROOT/frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  cd "$ROOT/frontend" && npm install --silent
fi

echo ""
echo "✅ Starting backend on http://localhost:5000"
cd "$ROOT/backend" && node server.js &
BACKEND_PID=$!

sleep 1

echo "✅ Starting frontend on http://localhost:3000"
cd "$ROOT/frontend" && npm start &
FRONTEND_PID=$!

echo ""
echo "================================"
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend:  http://localhost:5000"
echo "🔐 Admin:    http://localhost:3000/admin/login"
echo "   Username: admin | Password: admin123"
echo "================================"
echo ""
echo "Press Ctrl+C to stop all servers."

# Wait and cleanup
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM
wait
