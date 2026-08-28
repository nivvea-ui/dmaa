const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('info')
    .setDescription('Informacje o bocie i serwerze'),
  async execute(interaction) {
    const { client } = interaction;
    const guild = interaction.guild;

    const embed = new EmbedBuilder()
      .setColor(0x9b59b6)
      .setTitle('🤖 Informacje')
      .addFields(
        { name: 'Bot', value: client.user.username, inline: true },
        { name: 'Serwer', value: guild.name, inline: true },
        { name: 'Członkowie', value: `${guild.memberCount}`, inline: true },
        { name: 'Kanały', value: `${guild.channels.cache.size}`, inline: true },
        { name: 'Role', value: `${guild.roles.cache.size}`, inline: true },
        { name: 'Utworzony', value: guild.createdAt.toLocaleDateString('pl-PL'), inline: true }
      )
      .setThumbnail(client.user.displayAvatarURL());

    await interaction.reply({ embeds: [embed] });
  },
};
