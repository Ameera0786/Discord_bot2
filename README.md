# 🎰 Gacha Bot for Discord

A fight-to-earn gacha Discord bot built with **discord.js** and **JSON file storage**.

---

## 📋 Commands

| Command | Description |
|---|---|
| `/fight` | Battle a random mob and earn tokens (30s cooldown) |
| `/spin [pool]` | Spend tokens to spin a gacha pool |
| `/inventory` | View all your collected items |
| `/profile` | See your equipped items and total power multiplier |
| `/rates [pool]` | View drop rates and multipliers for a pool |

---

## ⚙️ Setup

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- A Discord account and server

### 2. Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **New Application** → give it a name
3. Go to the **Bot** tab → click **Add Bot**
4. Under **Token** → click **Reset Token** and copy it
5. Under **Privileged Gateway Intents**, enable whatever you need (none required for slash commands)
6. Go to **OAuth2 → URL Generator**:
   - Scopes: `bot`, `applications.commands`
   - Bot Permissions: `Send Messages`, `Use Slash Commands`
7. Copy the generated URL and open it to invite the bot to your server

### 3. Install & Configure

```bash
# Clone or download this project, then:
cd gacha-bot
npm install

# Copy the env template
cp .env.example .env
```

Edit `.env`:
```
DISCORD_TOKEN=your_actual_bot_token
CLIENT_ID=your_application_id   # Found on the General Information page
```

### 4. Run the Bot

```bash
node src/index.js
```

The bot will automatically register all slash commands on first startup. It may take up to **1 hour** for commands to appear globally in Discord (usually much faster).

---

## 🎮 How to Play

1. **Earn tokens** — Use `/fight` to battle mobs. Different mobs drop different token amounts. There's a 30-second cooldown between fights.

2. **Spin a gacha** — Use `/spin` and pick a pool. Each pool costs a certain amount of tokens. You'll receive a random item with a rarity and multiplier.

3. **Inventory system** — All your items are saved. If you get a duplicate or a worse item, it goes to your inventory but your best item stays equipped automatically.

4. **Check your power** — Use `/profile` to see all your equipped items and your combined power multiplier.

---

## 🛠️ Customization

### Adding New Gacha Pools

Edit `src/data/gachaPools.js` and add a new entry to `GACHA_POOLS`:

```js
"my-new-pool": {
  displayName: "My New Pool",
  emoji: "🌟",
  spinCost: 60,
  description: "Some cool description",
  items: [
    { id: "item_a", name: "Item A", emoji: "🔴", multiplier: 1.5, rarity: "Common",    weight: 40 },
    { id: "item_b", name: "Item B", emoji: "🌟", multiplier: 8.0, rarity: "Legendary", weight: 2  },
    // ...
  ]
}
```

Rarity options: `Common`, `Rare`, `Epic`, `Legendary`

### Changing Fight Cooldown

In `src/data/gachaPools.js`:
```js
const FIGHT_COOLDOWN_MS = 60 * 1000; // 60 seconds
```

### Adding New Mobs

In `src/data/gachaPools.js`, add to the `MOBS` array:
```js
{ name: "Phoenix", emoji: "🔥", minTokens: 90, maxTokens: 150, difficulty: "hard" }
```

---

## 📁 File Structure

```
gacha-bot/
├── src/
│   ├── index.js              # Bot entry point
│   ├── commands/
│   │   ├── fight.js          # /fight command
│   │   ├── spin.js           # /spin command
│   │   ├── inventory.js      # /inventory command
│   │   ├── profile.js        # /profile command
│   │   └── rates.js          # /rates command
│   ├── data/
│   │   └── gachaPools.js     # All gacha pools & mob definitions
│   └── utils/
│       ├── db.js             # JSON read/write helpers
│       └── gacha.js          # Roll logic & helper functions
├── data/
│   └── players.json          # Auto-created, stores all player data
├── .env                      # Your secrets (not committed)
├── .env.example
├── package.json
└── README.md
```

---

## 💾 Data Storage

All player data is saved to `data/players.json` automatically. **Back this file up** if you want to preserve player progress.

Each player entry looks like:
```json
{
  "123456789": {
    "tokens": 250,
    "lastFight": 1700000000000,
    "inventory": {
      "eyes-of-naruto": [
        { "id": "sharingan", "name": "Sharingan", "multiplier": 1.5, ... }
      ]
    },
    "equipped": {
      "eyes-of-naruto": "sharingan"
    }
  }
}
```
