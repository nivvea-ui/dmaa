const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Szybkie wyciszenie użytkownika na 60 minut')
    .addUserOption((opt) => opt.setName('użytkownik').setDescription('Kogo wyciszyć').setRequired(true))
    .addStringOption((opt) => opt.setName('powód').setDescription('Powód').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getMember('użytkownik');
    const reason = interaction.options.getString('powód') || 'Brak powodu';

    if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers)) {
      return interaction.reply({ content: '❌ Nie mam uprawnień Moderate Members.', ephemeral: true });
    }

    if (!target) return interaction.reply({ content: '❌ Nie znaleziono takiego użytkownika.', ephemeral: true });

    try {
      await target.timeout(60 * 60 * 1000, reason);
      await interaction.reply({ content: `🔇 **${target.user.tag}** wyciszony na **60** minut. Powód: ${reason}` });
    } catch {
      await interaction.reply({ content: '❌ Nie udało się wyciszyć tego użytkownika.', ephemeral: true });
    }
  },
};
