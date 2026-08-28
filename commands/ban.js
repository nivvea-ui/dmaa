const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Banuje użytkownika')
    .addUserOption((opt) => opt.setName('użytkownik').setDescription('Kogo zbanować').setRequired(true))
    .addStringOption((opt) => opt.setName('powód').setDescription('Powód bana').setRequired(false))
    .addIntegerOption((opt) => opt.setName('dni').setDescription('Usuń wiadomości z ostatnich X dni').setMinValue(0).setMaxValue(7).setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('użytkownik');
    const reason = interaction.options.getString('powód') || 'Brak powodu';
    const days = interaction.options.getInteger('dni') || 0;

    if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.BanMembers)) {
      return interaction.reply({ content: '❌ Nie mam uprawnień Ban Members.', ephemeral: true });
    }

    try {
      await interaction.guild.members.ban(target, { reason, deleteMessageSeconds: days * 86400 });

      const embed = new EmbedBuilder()
        .setColor(0xe74c3c)
        .setTitle('🔨 Zbanowano')
        .setDescription(`**${target.tag}** został zbanowany.`)
        .addFields(
          { name: 'Powód', value: reason, inline: true },
          { name: 'Usunięto wiadomości z', value: `${days} dni`, inline: true }
        );

      await interaction.reply({ embeds: [embed] });
    } catch {
      await interaction.reply({ content: '❌ Nie udało się zbanować tego użytkownika.', ephemeral: true });
    }
  },
};
