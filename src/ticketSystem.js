const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits } = require('discord.js');

// ── Kategorie i kolory ticketa ────────────────────────────────────
const TICKET_CATEGORIES = [
  { id: 'support',  label: 'Wsparcie techniczne', emoji: '🛠️', color: 0x3498db, desc: 'Problemy techniczne, ustawienia, pomoc.' },
  { id: 'report',   label: 'Zgłoszenie / skarga',  emoji: '🚩', color: 0xe74c3c, desc: 'Zgłoś gracza lub naruszenie zasad.' },
  { id: 'billing',  label: 'Współpraca / kontakt', emoji: '💼', color: 0x2ecc71, desc: 'Współpraca, reklama, administracja.' },
  { id: 'general',  label: 'Inne pytania',         emoji: '❓', color: 0xf39c12, desc: 'Wszystko inne – pytaj śmiało.' },
];

const TICKET_CATEGORY_NAME = 'TICKETS';
const PREFIX = 'tk_';

// Kto może zarządzać ticketami (dodatkowo poza autorem): role o uprawnieniach administracyjnych
async function isStaff(member) {
  return member.permissions.has(PermissionFlagsBits.ManageChannels);
}

// ── Panel ticketa (embed + przyciski) ─────────────────────────────
function buildPanelEmbed(guildName) {
  const embed = new EmbedBuilder()
    .setColor(0x9b59b6)
    .setTitle('🎫 System Ticketów')
    .setDescription('Wybierz kategorię poniżej, aby otworzyć zgłoszenie. Nasz personel odpowie najszybciej, jak to możliwe.')
    .setFooter({ text: guildName });

  const rows = [];
  let row = new ActionRowBuilder();
  TICKET_CATEGORIES.forEach((cat, i) => {
    row.addComponents(
      new ButtonBuilder()
        .setCustomId(`${PREFIX}open_${cat.id}`)
        .setStyle(ButtonStyle.Secondary)
        .setLabel(cat.label)
        .setEmoji(cat.emoji)
    );
    if ((i + 1) % 2 === 0) {
      rows.push(row);
      row = new ActionRowBuilder();
    }
  });
  if (row.components.length > 0) rows.push(row);

  return { embeds: [embed], components: rows };
}

// ── Utwórz kanał ticketa ──────────────────────────────────────────
async function createTicket(interaction, category) {
  const cat = TICKET_CATEGORIES.find((c) => c.id === category);
  if (!cat) {
    return interaction.reply({ content: '❌ Nieznana kategoria.', ephemeral: true });
  }

  const guild = interaction.guild;
  const member = interaction.member;

  // Znajdź kategorię folderu TICKETS (albo utwórz)
  let categoryChannel = guild.channels.cache.find(
    (c) => c.type === ChannelType.GuildCategory && c.name.toUpperCase() === TICKET_CATEGORY_NAME
  );
  if (!categoryChannel) {
    try {
      categoryChannel = await guild.channels.create({
        name: TICKET_CATEGORY_NAME,
        type: ChannelType.GuildCategory,
        reason: 'Kategoria ticketów',
      });
    } catch {
      // brak uprawnień do tworzenia – spróbuj bez kategorii
      categoryChannel = null;
    }
  }

  // Nie otwieraj drugiego otwartego ticketa tej samej osoby
  const existing = guild.channels.cache.find(
    (c) => c.type === ChannelType.GuildText && c.name === `ticket-${member.user.username.toLowerCase()}` && !c.deleted
  );
  if (existing) {
    return interaction.reply({ content: `❌ Masz już otwartego ticketa: <#${existing.id}>`, ephemeral: true });
  }

  let channel;
  try {
    channel = await guild.channels.create({
      name: `ticket-${member.user.username.toLowerCase()}`,
      type: ChannelType.GuildText,
      parent: categoryChannel || undefined,
      topic: `Ticket: ${cat.label} | Użytkownik: ${member.user.tag}`,
      reason: `Utworzono ticket (${cat.label})`,
      permissionOverwrites: [
        {
          id: guild.id,
          deny: [PermissionFlagsBits.ViewChannel],
        },
        {
          id: member.id,
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory],
        },
      ],
    });
  } catch (error) {
    return interaction.reply({ content: '❌ Nie mogę utworzyć kanału. Sprawdź uprawnienia bota (View Channel / Manage Channels).', ephemeral: true });
  }

  const welcome = new EmbedBuilder()
    .setColor(cat.color)
    .setTitle(`${cat.emoji} ${cat.label}`)
    .setDescription(`Cześć <@${member.id}>!\nOpisz swój problem / pytanie, a personel zaraz się odezwie.\n\n**Kategoria:** ${cat.label}\n**Pomoc:** użyj \`/ticket-close\` aby zamknąć ticket.`)
    .setFooter({ text: guild.name });

  await channel.send({
    content: `<@${member.id}>`,
    embeds: [welcome],
    components: [
      new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId(`${PREFIX}close`).setStyle(ButtonStyle.Danger).setLabel('Zamknij ticket').setEmoji('🔒'),
        new ButtonBuilder().setCustomId(`${PREFIX}add`).setStyle(ButtonStyle.Primary).setLabel('Dodaj osobę').setEmoji('➕')
      ),
    ],
  });

  await interaction.reply({ content: `✅ Otwarto ticket: <#${channel.id}>`, ephemeral: true });
}

// ── Zamknij kanał ticketa ─────────────────────────────────────────
async function closeTicket(interaction) {
  const channel = interaction.channel;
  const staff = await isStaff(interaction.member);
  if (!staff || !channel.name.startsWith('ticket-')) {
    return interaction.reply({ content: '❌ Tylko personel może zamknąć ticket (lub użyj komendy na kanale ticketa).', ephemeral: true });
  }

  await interaction.reply({ content: '🔒 Zamykanie ticketa za chwilę...', ephemeral: true });
  setTimeout(() => channel.delete('Ticket zamknięty').catch(() => {}), 1500);
}

// ── Dodaj osobę do ticketa (przez przycisk) ───────────────────────
async function addPersonPrompt(interaction) {
  const staff = await isStaff(interaction.member);
  if (!staff) {
    return interaction.reply({ content: '❌ Tylko personel może dodawać osoby.', ephemeral: true });
  }
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId(`${PREFIX}del_this`).setStyle(ButtonStyle.Danger).setLabel('Usuń mnie').setEmoji('🚫')
  );
  await interaction.reply({
    content: 'Ten ticket jest widoczny dla personelu. Jeśli chcesz dodać konkretną osobę/rolę, użyj `/ticket-add`.',
    ephemeral: true,
    components: [row],
  });
}

module.exports = {
  TICKET_CATEGORIES,
  TICKET_CATEGORY_NAME,
  PREFIX,
  buildPanelEmbed,
  createTicket,
  closeTicket,
  addPersonPrompt,
  isStaff,
};
