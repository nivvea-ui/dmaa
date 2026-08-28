require('dotenv').config();

const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandsPath = path.join(__dirname, '..', 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter((f) => f.endsWith('.js'));
for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  commands.push(command.data.toJSON());
}

// Client ID = pierwsza część tokenu (base64) zdekodowana do liczby
function getClientId() {
  if (process.env.CLIENT_ID) return process.env.CLIENT_ID;
  const first = process.env.BOT_TOKEN.split('.')[0];
  return Buffer.from(first, 'base64').toString('utf8');
}

const rest = new REST({ version: '10' }).setToken(process.env.BOT_TOKEN);

(async () => {
  try {
    console.log(`Rejestruję ${commands.length} komend slash...`);
    const clientId = getClientId();

    if (process.env.GUILD_ID) {
      await rest.put(Routes.applicationGuildCommands(clientId, process.env.GUILD_ID), {
        body: commands,
      });
      console.log(`Komendy zarejestrowane dla serwera (GUILD_ID ${process.env.GUILD_ID}).`);
    } else {
      await rest.put(Routes.applicationCommands(clientId), {
        body: commands,
      });
      console.log('Komendy zarejestrowane globalnie (bez GUILD_ID).');
    }
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
})();
