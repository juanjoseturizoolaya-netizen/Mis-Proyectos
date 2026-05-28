// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  index.js — Punto de entrada principal
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
require('dotenv').config();

const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { loadCommands }  = require('./handlers/commandHandler');
const { loadEvents }    = require('./handlers/eventHandler');

// ── Crear el cliente ─────────────────────────────────────────
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel, Partials.Message],
});

// ── Colecciones ──────────────────────────────────────────────
client.commands  = new Collection(); // slash commands
client.cooldowns = new Collection(); // anti-spam por usuario

// ── Cargar handlers ──────────────────────────────────────────
loadCommands(client);
loadEvents(client);

// ── Login ────────────────────────────────────────────────────
client.login(process.env.DISCORD_TOKEN).catch(err => {
  console.error('❌  Error al iniciar sesión:', err.message);
  process.exit(1);
});
