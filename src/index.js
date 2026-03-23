require("dotenv").config();
const { Client, GatewayIntentBits, Collection, REST, Routes } = require("discord.js");
const fs = require("fs");
const path = require("path");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

// ── Load commands ──────────────────────────────────────────
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith(".js"));

for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    client.commands.set(command.data.name, command);
}

// ── Auto-register slash commands on startup ────────────────
client.once("ready", async () => {
    console.log(`✅ Logged in as ${client.user.tag}`);

    const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
    const commandData = [...client.commands.values()].map(c => c.data.toJSON());

    try {
        console.log("⏳ Registering slash commands...");
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commandData }
        );
        console.log(`✅ Registered ${commandData.length} commands globally.`);
    } catch (err) {
        console.error("❌ Failed to register commands:", err);
    }
});

// ── Handle interactions ────────────────────────────────────
client.on("interactionCreate", async interaction => {
    try {
        // Slash commands
        if (interaction.isChatInputCommand()) {
            const command = client.commands.get(interaction.commandName);
            if (!command) return;
            await command.execute(interaction);
        }

        // Select menus
        if (interaction.isStringSelectMenu()) {
            if (interaction.customId === "spin_select") {
                const spinCommand = client.commands.get("spin");
                await spinCommand.handleSelect(interaction);
            }
        }
    } catch (err) {
        console.error("Interaction error:", err);
        const msg = { content: "❌ An error occurred. Please try again.", ephemeral: true };
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(msg);
        } else {
            await interaction.reply(msg);
        }
    }
});

client.login(process.env.DISCORD_TOKEN);