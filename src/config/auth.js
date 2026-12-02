const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-prod";
const TOKEN_TTL_SECONDS = Number(process.env.TOKEN_TTL_SECONDS || 3600);

module.exports = { JWT_SECRET, TOKEN_TTL_SECONDS };
