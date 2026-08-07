// `cors`/socket.io treat `origin: undefined` as "allow any origin", not
// "allow none" — fail closed instead when CLIENT_URL isn't configured.
const corsOrigin = process.env.CLIENT_URL || false;

module.exports = corsOrigin;
