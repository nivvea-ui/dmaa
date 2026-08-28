const { SlashCommandBuilder } = require('discord.js');
const { setChannel } = require('../src/configStore');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setgoodbye')
    .setDescription('Ustawia kanał wiadomości pożegnalnych')
    .addChannelOption((opt) => opt.setName('kanał').setDescription('Kanał pożegnań').setRequired(true)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('kanał');
    setChannel(interaction.guild.id, 'goodbye', channel.id);
    await interaction.reply({ content: `👋 Kanał pożegnań ustawiony na <#${channel.id}>.`, ephemeral: true });
  },
};
