const { EmbedBuilder } = require('discord.js');
const { getChannel } = require('../src/configStore');

module.exports = {
  name: 'guildMemberRemove',
  async execute(member) {
    const channelId = getChannel(member.guild.id, 'goodbye');
    if (!channelId) return;

    const channel = member.guild.channels.cache.get(channelId);
    if (!channel) return;

    try {
      const name = member.user ? member.user.tag : member.id;
      const avatar = member.user ? member.user.displayAvatarURL({ size: 256 }) : null;

      const embed = new EmbedBuilder()
        .setColor(0xe74c3c)
        .setTitle('👋 Żegnamy!')
        .setDescription(`**${name}** opuścił serwer.`)
        .setFooter({ text: member.guild.name });

      if (avatar) embed.setThumbnail(avatar);

      await channel.send({ embeds: [embed] });
    } catch (error) {
      console.error('Błąd goodbye:', error);
    }
  },
};
