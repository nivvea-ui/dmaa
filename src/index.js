require('dotenv').config();

const { Client, GatewayIntentBits, Collection, InteractionCreate, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

// ── Wczytaj komendy z folderu /commands ──────────────────────────
const commandsPath = path.join(__dirname, '..', 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter((f) => f.endsWith('.js'));
for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  client.commands.set(command.data.name, command);
}

// ── Wczytaj eventy z folderu /events ─────────────────────────────
const eventsPath = path.join(__dirname, '..', 'events');
const eventFiles = fs.readdirSync(eventsPath).filter((f) => f.endsWith('.js'));
for (const file of eventFiles) {
  const eventFile = require(path.join(eventsPath, file));
  if (eventFile.once) {
    client.once(eventFile.name, (...args) => eventFile.execute(...args));
  } else {
    client.on(eventFile.name, (...args) => eventFile.execute(...args));
  }
}

// ── Obsługa interakcji (slash commands) ──────────────────────────
client.on(InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    const errEmbed = new EmbedBuilder()
      .setColor(0xe74c3c)
      .setTitle('⚠️ Błąd')
      .setDescription('Wystąpił problem podczas wykonywania komendy.');
    await interaction.reply({ embeds: [errEmbed], ephemeral: true }).catch(() => {});
  }
});

// ── Obsługa przycisków (tickety) ──────────────────────────────────
const ticketSys = require('./ticketSystem');

client.on(InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;
  const id = interaction.customId;

  if (id.startsWith(ticketSys.PREFIX + 'open_')) {
    await ticketSys.createTicket(interaction, id.replace(ticketSys.PREFIX + 'open_', ''));
  } else if (id === ticketSys.PREFIX + 'close') {
    await ticketSys.closeTicket(interaction);
  } else if (id === ticketSys.PREFIX + 'add') {
    await ticketSys.addPersonPrompt(interaction);
  } else if (id === ticketSys.PREFIX + 'del_this') {
    await interaction.message.delete().catch(() => {});
  }
});

// ── Mały serwer HTTP, żeby UptimeRobot mógł trzymać bota przy życiu ──
const http = require('http');
const port = process.env.PORT || 3000;
http
  .createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Bot DMAA działa!\n');
  })
  .listen(port, () => {
    console.log(`Web server nasłuchuje na porcie ${port} (dla UptimeRobot)`);
  });

// ── Self-ping: bot sam podtrzymuje usługę przy życiu ──────────────
// Aby to działało, ustaw na Renderze zmienną środowiskową RENDER_URL
// (np. https://dmaa-bot.onrender.com). Bot co 4 minuty pinguje ten adres,
// dzięki czemu Render nie "usypia" darmowej usługi.
const pingUrl = process.env.RENDER_URL;
if (pingUrl) {
  const INTERVAL_MS = 4 * 60 * 1000; // co 4 minuty
  // Użyj odpowiedniego modułu (http lub https) w zależności od protokołu URL
  const lib = pingUrl.startsWith('https') ? require('https') : require('http');
  const ping = () => {
    try {
      lib
        .get(pingUrl, (res) => res.resume())
        .on('error', (e) => console.log(`Self-ping błąd: ${e.message}`));
      console.log(`Self-ping do ${pingUrl} o ${new Date().toLocaleTimeString('pl-PL')}`);
    } catch (e) {
      console.log(`Self-ping błąd: ${e.message}`);
    }
  };
  ping();
  setInterval(ping, INTERVAL_MS);
  console.log(`Self-ping aktywny (co 4 min) na: ${pingUrl}`);
} else {
  console.log('Brak RENDER_URL — self-ping wyłączony. Ustaw go, aby bot nie zasypiał.');
}

client.login(process.env.BOT_TOKEN);
