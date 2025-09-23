// server.ts - Next.js Standalone + Socket.IO
import { setupSocket } from '@/lib/socket';
import { createServer } from 'http';
import { Server } from 'socket.io';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';
const currentPort = 8080;
const hostname = 'localhost';

// Custom server with Socket.IO integration
async function createCustomServer() {
  try {
    console.log('🚀 Starting server...');
    
    // Create Next.js app
    const nextApp = next({ 
      dev,
      hostname,
      port: currentPort,
      dir: process.cwd(),
      conf: {
        typescript: {
          ignoreBuildErrors: true,
        },
        eslint: {
          ignoreDuringBuilds: true,
        },
        experimental: {
          serverActions: {
            allowedOrigins: ['localhost:8080'],
          },
        },
        output: 'standalone',
        trailingSlash: false,
        images: {
          domains: ['localhost'],
          unoptimized: false,
        },
      }
    });

    console.log('📦 Preparing Next.js app...');
    await nextApp.prepare();
    const handle = nextApp.getRequestHandler();

    // Create HTTP server that will handle both Next.js and Socket.IO
    const server = createServer(async (req, res) => {
      try {
        // Skip socket.io requests from Next.js handler
        if (req.url?.startsWith('/api/socketio')) {
          return;
        }
        
        // Set default headers
        res.setHeader('X-Powered-By', 'Deutsch Lernen');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        
        await handle(req, res);
      } catch (error) {
        console.error('Request handling error:', error);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.end('Internal Server Error');
        }
      }
    });

    // Setup Socket.IO
    const io = new Server(server, {
      path: '/api/socketio',
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
        credentials: true
      },
      transports: ['websocket', 'polling']
    });

    setupSocket(io);

    // Start the server with error handling for port conflicts
    server.listen(currentPort, hostname, () => {
      console.log(`> Ready on http://${hostname}:${currentPort}`);
      console.log(`> Socket.IO server running at ws://${hostname}:${currentPort}/api/socketio`);
      console.log(`> Environment: ${dev ? 'Development' : 'Production'}`);
    }).on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${currentPort} is already in use. Trying to find an available port...`);
        // Try to find an available port
        const availablePort = currentPort + 1;
        console.log(`Trying port ${availablePort}...`);
        server.listen(availablePort, hostname, () => {
          console.log(`> Ready on http://${hostname}:${availablePort}`);
          console.log(`> Socket.IO server running at ws://${hostname}:${availablePort}/api/socketio`);
          console.log(`> Environment: ${dev ? 'Development' : 'Production'}`);
        });
      } else {
        console.error('Server error:', error);
        process.exit(1);
      }
    });

    // Handle server errors
    server.on('error', (error) => {
      console.error('Server error:', error);
    });

    // Handle process termination
    process.on('SIGTERM', () => {
      console.log('SIGTERM received, shutting down gracefully');
      server.close(() => {
        console.log('Process terminated');
        process.exit(0);
      });
    });

  } catch (err) {
    console.error('Server startup error:', err);
    process.exit(1);
  }
}

// Start the server
createCustomServer();
