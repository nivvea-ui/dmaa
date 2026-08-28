const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

// ── Edytowalny cennik ─────────────────────────────────────────────
const PRODUCTS = [
  { name: '🥉 Bronze', price: '5 PLN / miesiąc', desc: 'Podstawowe funkcje, wsparcie e-mail' },
  { name: '🥈 Silver', price: '10 PLN / miesiąc', desc: 'Wszystkie funkcje + priorytetowe wsparcie' },
  { name: '🥇 Gold', price: '20 PLN / miesiąc', desc: 'Wszystko + dedykowany kanał, ekskluzywne aktualizacje' },
  { name: '👑 VIP', price: '40 PLN / miesiąc', desc: 'Limitowana edycja, personalizacja, 24/7 wsparcie' },
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('products')
    .setDescription('Pokazuje cennik / katalog produktów'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0x9b59b6)
      .setTitle('🛒 Katalog produktów')
      .setDescription('Wybierz pakiet, a następnie otwórz ticket:\n\n👉 Wpisz `/ticketpanel` na serwerze i kliknij **kategorię „Współpraca / kontakt”** lub napisz do nas bezpośrednio.')
      .setFooter({ text: interaction.guild.name });

    for (const p of PRODUCTS) {
      embed.addFields({ name: `${p.name} — ${p.price}`, value: p.desc, inline: false });
    }

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
