const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '..', 'bot-config.json');

function getConfig() {
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch {
    return { channels: {} };
  }
}

function setChannel(guildId, key, channelId) {
  const cfg = getConfig();
  if (!cfg.channels) cfg.channels = {};
  if (!cfg.channels[guildId]) cfg.channels[guildId] = {};
  cfg.channels[guildId][key] = channelId;
  fs.writeFileSync(configPath, JSON.stringify(cfg, null, 2));
}

function getChannel(guildId, key) {
  const cfg = getConfig();
  return cfg.channels?.[guildId]?.[key] || null;
}

module.exports = { getConfig, setChannel, getChannel, configPath };
