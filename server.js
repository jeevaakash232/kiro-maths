const http = require('http');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config();

// Import AI solver
const { initializeAI, solveWithAI, isAIAvailable } = require('./ai-solver');

const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Initialize AI on startup
let aiEnabled = false;
initializeAI().then(enabled => {
    aiEnabled = enabled;
    if (!aiEnabled) {
        console.log('⚠️  Starting without AI support');
    }
});

const server = http.createServer(async (req, res) => {
    console.log(`${req.method} ${req.url}`);
    
    // API endpoint for AI solving
    if (req.url === '/api/solve-ai' && req.method === 'POST') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                const { question, language } = data;
                
                if (!isAIAvailable()) {
                    res.writeHead(503, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                        success: false,
                        error: 'AI service not available. Please add GEMINI_API_KEY to .env file'
                    }));
                    return;
                }
                
                console.log('📝 Question:', question);
                const solution = await solveWithAI(question, language);
                
                if (solution) {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                        success: true,
                        solution: solution
                    }));
                } else {
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                        success: false,
                        error: 'Failed to get AI response'
                    }));
                }
            } catch (error) {
                console.error('Error:', error);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    success: false,
                    error: error.message
                }));
            }
        });
        return;
    }
    
    // Check AI status endpoint
    if (req.url === '/api/ai-status' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            aiEnabled: isAIAvailable()
        }));
        return;
    }
    
    // Serve static files
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }
    
    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code, 'utf-8');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('✓ Math Learning Assistant running at http://localhost:' + PORT + '/');
    console.log('='.repeat(50));
    if (aiEnabled) {
        console.log('🤖 AI Mode: ENABLED (Google Gemini)');
        console.log('✨ Can solve complex problems with AI!');
    } else {
        console.log('⚠️  AI Mode: DISABLED');
        console.log('📝 To enable: Add GEMINI_API_KEY to .env file');
        console.log('🔗 Get key: https://makersuite.google.com/app/apikey');
    }
    console.log('='.repeat(50));
    console.log('Press Ctrl+C to stop the server');
});

