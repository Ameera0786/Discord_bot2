const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "../../data/players.json");

// Ensure data directory and file exist
function ensureDB() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify({}), "utf-8");
}

function loadDB() {
  ensureDB();
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
  } catch {
    return {};
  }
}

function saveDB(data) {
  ensureDB();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// Get or create a player record
function getPlayer(userId) {
  const db = loadDB();
  if (!db[userId]) {
    db[userId] = {
      tokens: 0,
      lastFight: null,
      inventory: {},   // { "eyes-of-naruto": [ { ...itemData } ], ... }
      equipped: {}     // { "eyes-of-naruto": "mangekyou", ... }
    };
    saveDB(db);
  }
  return db[userId];
}

function savePlayer(userId, playerData) {
  const db = loadDB();
  db[userId] = playerData;
  saveDB(db);
}

module.exports = { getPlayer, savePlayer };
