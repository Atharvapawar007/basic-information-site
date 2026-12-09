
import { createServer } from 'http';
import { readFileSync } from 'fs';

const home = readFileSync('./index.html', 'utf8');
const about = readFileSync('./about.html', 'utf8');
const contact = readFileSync('./contact-me.html', 'utf8');
const error = readFileSync('./404.html', 'utf8');

const server = createServer((req, res) => {

    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
        res.end(home);
    }
    else if (req.url === '/about') {
        res.end(about);
    }
    else if (req.url === '/contact') {
        res.end(contact);
    }
    else {
        res.statusCode = 404;
        res.end(error);
    }

});

server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});
