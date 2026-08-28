const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('Pokazuje awatar użytkownika')
    .addUserOption((opt) => opt.setName('użytkownik').setDescription('Kogo awatar (domyślnie Ty)').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik') || interaction.user;

    const embed = new EmbedBuilder()
      .setColor(0x9b59b6)
      .setTitle(`🖼️ Awatar: ${user.tag}`)
      .setImage(user.displayAvatarURL({ size: 512 }));

    await interaction.reply({ embeds: [embed] });
  },
};
