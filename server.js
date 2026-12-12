const { PeerServer } = require('peer');

const port = parseInt(process.env.PORT || '9000', 10);

PeerServer({
  port,
  path: '/',
  allow_discovery: false,
  proxied: true
});

console.log('Listening on ' + port);
