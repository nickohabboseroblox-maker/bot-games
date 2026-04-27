require("dotenv").config();
const { 
  Client, 
  GatewayIntentBits, 
  Events 
} = require("discord.js");

// ===== CONFIG =====
const PREFIX = "!";
const CRIADOR = "MKzynnh";

// ===== CLIENT =====
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

// ===== READY =====
client.once(Events.ClientReady, (c) => {
  console.log("━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`🤖 Bot Online: ${c.user.tag}`);
  console.log(`👑 Criador: ${CRIADOR}`);
  console.log(`📡 Servidores: ${c.guilds.cache.size}`);
  console.log("⚡ Status: 2026 FULL MODE");
  console.log("━━━━━━━━━━━━━━━━━━━━━━");
});

// ===== ANTI CRASH =====
process.on("unhandledRejection", (err) => {
  console.log("❌ Erro (Promise):", err);
});

process.on("uncaughtException", (err) => {
  console.log("❌ Erro crítico:", err);
});

// ===== COMANDOS =====
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // ===== PING =====
  if (command === "ping") {
    return message.reply(`🏓 Pong! Latência: ${client.ws.ping}ms`);
  }

  // ===== OI =====
  if (command === "oi") {
    return message.reply(`👋 Olá ${message.author.username}!`);
  }

  // ===== INFO =====
  if (command === "info") {
    return message.reply(
      `🤖 Bot: ${client.user.tag}\n👑 Criador: ${CRIADOR}\n📡 Ping: ${client.ws.ping}ms`
    );
  }
});

// ===== LOGIN =====
client.login(process.env.TOKEN);