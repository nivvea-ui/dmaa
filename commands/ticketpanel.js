const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { buildPanelEmbed } = require('../src/ticketSystem');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ticketpanel')
    .setDescription('Tworzy panel ticketów z kategoriami')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const panel = buildPanelEmbed(interaction.guild.name);
    await interaction.reply({ ...panel });
  },
};
