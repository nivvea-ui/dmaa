const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Pokazuje opóźnienie (latencję) bota'),
  async execute(interaction) {
    const sent = await interaction.reply({ content: 'Ping...', fetchReply: true });
    const latency = sent.createdTimestamp - interaction.createdTimestamp;
    const apiLatency = Math.round(interaction.client.ws.ping);

    const embed = new EmbedBuilder()
      .setColor(0x9b59b6)
      .setTitle('🏓 Pong!')
      .addFields(
        { name: 'Opóźnienie bota', value: `${latency} ms`, inline: true },
        { name: 'API Discord', value: `${apiLatency} ms`, inline: true }
      );

    await interaction.editReply({ content: null, embeds: [embed] });
  },
};
