const http = require('http');
const server = http.createServer((req, res) => {
    res.end('Hello World');
});
server.listen(3001, () => {
    console.log('Test server running on 3001');
});
