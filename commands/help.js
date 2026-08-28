const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Lista wszystkich komend bota'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0x9b59b6)
      .setTitle('📖 Pomoc — DMAA Bot')
      .setDescription('Lista komend slash:')
      .addFields(
        { name: 'ℹ️ Podstawowe', value: '`/ping` `/help` `/info` `/avatar`', inline: false },
        { name: '🛠️ Moderacja', value: '`/kick` `/ban` `/timeout` `/clear` `/mute`', inline: false },
        { name: '👋 Welcome/Goodbye', value: '`/setwelcome` `/setgoodbye`', inline: false }
      )
      .setFooter({ text: 'Wszystkie komendy: użyj "/" na czacie' });

    await interaction.reply({ embeds: [embed] });
  },
};
