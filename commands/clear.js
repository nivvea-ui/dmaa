const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Czyści wiadomości na kanale')
    .addIntegerOption((opt) => opt.setName('ilość').setDescription('Liczba wiadomości do usunięcia (1-100)').setMinValue(1).setMaxValue(100).setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const amount = interaction.options.getInteger('ilość');
    const channel = interaction.channel;

    if (channel.type === ChannelType.DM) {
      return interaction.reply({ content: '❌ Tej komendy nie można użyć na DM.', ephemeral: true });
    }

    if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.ManageMessages)) {
      return interaction.reply({ content: '❌ Nie mam uprawnień Manage Messages.', ephemeral: true });
    }

    try {
      const deleted = await channel.bulkDelete(amount, true);
      const embed = new EmbedBuilder()
        .setColor(0x3498db)
        .setTitle('🧹 Posprzątane')
        .setDescription(`Usunięto **${deleted.size}** wiadomości.`);

      await interaction.reply({ embeds: [embed] });
      setTimeout(() => interaction.deleteReply().catch(() => {}), 5000);
    } catch {
      await interaction.reply({ content: '❌ Wymazano zbyt stare wiadomości lub brak uprawnień. Spróbuj usunąć mniej / użyj na tym kanale.', ephemeral: true });
    }
  },
};
