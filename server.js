const http = require('http');
const httpProxy = require('http-proxy');

// Create a proxy server targeting your blocked Aeza VPS
const proxy = httpProxy.createProxyServer({
    target: 'https://79.137.202.87:443',
    ssl: { rejectUnauthorized: false },
    ws: true // Enable WebSocket support for our VLESS stream
});

const server = http.createServer((req, res) => {
    proxy.web(req, res);
});

// Handle WebSocket upgrade tunnels cleanly
server.on('upgrade', (req, socket, head) => {
    proxy.ws(req, socket, head);
});

server.listen(process.env.PORT || 3000);
