const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Wyrzuca użytkownika z serwera')
    .addUserOption((opt) => opt.setName('użytkownik').setDescription('Kogo wyrzucić').setRequired(true))
    .addStringOption((opt) => opt.setName('powód').setDescription('Powód wyrzucenia').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('użytkownik');
    const reason = interaction.options.getString('powód') || 'Brak powodu';

    if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.KickMembers)) {
      return interaction.reply({ content: '❌ Nie mam uprawnień Kick Members.', ephemeral: true });
    }

    try {
      await interaction.guild.members.kick(target, reason);

      const embed = new EmbedBuilder()
        .setColor(0xe74c3c)
        .setTitle('👢 Wyrzucono')
        .setDescription(`**${target.tag}** został wyrzucony.`)
        .addFields({ name: 'Powód', value: reason });

      await interaction.reply({ embeds: [embed] });
    } catch {
      await interaction.reply({ content: '❌ Nie udało się wyrzucić tego użytkownika.', ephemeral: true });
    }
  },
};
