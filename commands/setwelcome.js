const { SlashCommandBuilder } = require('discord.js');
const { setChannel } = require('../src/configStore');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setwelcome')
    .setDescription('Ustawia kanał wiadomości powitalnych')
    .addChannelOption((opt) => opt.setName('kanał').setDescription('Kanał powitań').setRequired(true)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('kanał');
    setChannel(interaction.guild.id, 'welcome', channel.id);
    await interaction.reply({ content: `👋 Kanał powitań ustawiony na <#${channel.id}>.`, ephemeral: true });
  },
};
