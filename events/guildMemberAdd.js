const { EmbedBuilder } = require('discord.js');
const { getChannel } = require('../src/configStore');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    const channelId = getChannel(member.guild.id, 'welcome');
    if (!channelId) return;

    const channel = member.guild.channels.cache.get(channelId);
    if (!channel) return;

    try {
      const memberCount = member.guild.memberCount;

      const embed = new EmbedBuilder()
        .setColor(0x2ecc71)
        .setTitle('👋 Witamy na serwerze!')
        .setDescription(`Witaj, <@${member.id}>! Miło cię widzieć.`)
        .addFields({ name: 'Członek nr', value: `${memberCount}`, inline: true })
        .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
        .setFooter({ text: member.guild.name });

      await channel.send({ content: `<@${member.id}>`, embeds: [embed] });
    } catch (error) {
      console.error('Błąd welcome:', error);
    }
  },
};
