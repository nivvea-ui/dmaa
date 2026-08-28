const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Wycisza użytkownika (timeout)')
    .addUserOption((opt) => opt.setName('użytkownik').setDescription('Kogo wyciszyć').setRequired(true))
    .addIntegerOption((opt) => opt.setName('czas').setDescription('Czas w minutach (do 40320)').setMinValue(1).setMaxValue(40320).setRequired(true))
    .addStringOption((opt) => opt.setName('powód').setDescription('Powód wyciszenia').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getMember('użytkownik');
    const minutes = interaction.options.getInteger('czas');
    const reason = interaction.options.getString('powód') || 'Brak powodu';

    if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers)) {
      return interaction.reply({ content: '❌ Nie mam uprawnień Moderate Members.', ephemeral: true });
    }

    if (!target) return interaction.reply({ content: '❌ Nie znaleziono takiego użytkownika.', ephemeral: true });

    try {
      await target.timeout(minutes * 60 * 1000, reason);

      const embed = new EmbedBuilder()
        .setColor(0xf39c12)
        .setTitle('🔇 Wyciszono')
        .setDescription(`**${target.user.tag}** wyciszony na **${minutes}** min.`)
        .addFields({ name: 'Powód', value: reason });

      await interaction.reply({ embeds: [embed] });
    } catch {
      await interaction.reply({ content: '❌ Nie udało się wyciszyć tego użytkownika (może ma wyższą rolę?).', ephemeral: true });
    }
  },
};
