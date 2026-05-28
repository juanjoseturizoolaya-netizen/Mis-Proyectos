// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  utils/ticketManager.js — Lógica del sistema de tickets
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const {
  ChannelType,
  PermissionFlagsBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');
const { Embeds } = require('./embed');

// ── Mapa en memoria: userId → channelId (para evitar duplicados) ──
const openTickets = new Map();

/**
 * Crea un nuevo canal de ticket para el usuario.
 */
async function createTicket(interaction) {
  const { guild, user } = interaction;

  // Evitar abrir tickets dentro de tickets
  const prefix = process.env.TICKET_PREFIX ?? 'ticket';

  if (interaction.channel.name.startsWith(prefix)) {
    return interaction.reply({
      content: '❌ No puedes abrir un ticket dentro de otro ticket.',
      ephemeral: true,
    });
  }

  // Buscar si el usuario ya tiene un ticket abierto
  const existingTicket = guild.channels.cache.find(
    channel =>
      channel.name === `${prefix}-${user.username}`
  );

  if (existingTicket) {
    return interaction.reply({
      embeds: [
        Embeds.warning(
          'Ticket existente',
          `Ya tienes un ticket abierto: ${existingTicket}.\nCiérralo antes de abrir otro.`
        ),
      ],
      ephemeral: true,
    });
  }

  await interaction.deferReply({ ephemeral: true });

  // Obtener categoría y rol de soporte desde .env
  const categoryId    = process.env.TICKETS_CATEGORY_ID;
  const supportRoleId = process.env.SUPPORT_ROLE_ID;

  // Permisos del canal
  const permissionOverwrites = [
    {
      id: guild.id,
      deny: [PermissionFlagsBits.ViewChannel],
    },
    {
      id: user.id,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
        PermissionFlagsBits.AttachFiles,
      ],
    },
  ];

  if (supportRoleId) {
    permissionOverwrites.push({
      id: supportRoleId,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
        PermissionFlagsBits.ManageMessages,
      ],
    });
  }

  // Crear el canal
  const ticketChannel = await guild.channels.create({
    name: `${prefix}-${user.username}`,
    type: ChannelType.GuildText,
    parent: categoryId ?? null,
    topic: `Ticket de ${user.tag} (${user.id})`,
    permissionOverwrites,
  });

  openTickets.set(user.id, ticketChannel.id);

  // ── Mensaje de bienvenida dentro del ticket ──
  const closeRow = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('ticket_close')
      .setLabel('Cerrar ticket')
      .setEmoji('🔒')
      .setStyle(ButtonStyle.Danger),
    new ButtonBuilder()
      .setCustomId('ticket_claim')
      .setLabel('Reclamar')
      .setEmoji('🙋')
      .setStyle(ButtonStyle.Secondary)
  );

  await ticketChannel.send({
    content: supportRoleId ? `<@&${supportRoleId}>` : '',
    embeds: [
      Embeds.ticket(
        `Ticket de ${user.username}`,
        [
          `Hola ${user}! 👋 Bienvenido a tu ticket de soporte.`,
          '',
          '> Describe tu problema con el mayor detalle posible.',
          '> Un miembro del equipo te atenderá pronto.',
          '',
          `🕐 Abierto el <t:${Math.floor(Date.now() / 1000)}:F>`,
        ].join('\n'),
        { thumbnail: user.displayAvatarURL({ dynamic: true }) }
      ),
    ],
    components: [closeRow],
  });

  // Responder al usuario con el enlace
  await interaction.editReply({
    embeds: [
      Embeds.success(
        'Ticket creado',
        `Tu ticket fue creado en ${ticketChannel}.\n¡Te atenderemos pronto!`
      ),
    ],
  });
}

/**
 * Cierra un ticket (borra el canal o lo archiva).
 */
async function closeTicket(interaction) {
  const { channel, user, guild } = interaction;

  // Verificar que este canal sea un ticket
  const prefix = process.env.TICKET_PREFIX ?? 'ticket';
  if (!channel.name.startsWith(prefix)) {
    return interaction.reply({
      embeds: [Embeds.error('Error', 'Este canal no es un ticket.')],
      ephemeral: true,
    });
  }

  await interaction.deferReply();

  // Mensaje de cierre
  await interaction.editReply({
    embeds: [
      Embeds.warning(
        'Cerrando ticket…',
        `Ticket cerrado por ${user}.\nEste canal se eliminará en **5 segundos**.`
      ),
    ],
  });

  // Limpiar del mapa
  for (const [uid, cid] of openTickets.entries()) {
    if (cid === channel.id) { openTickets.delete(uid); break; }
  }

  // Eliminar el canal después de 5 s
  setTimeout(() => channel.delete().catch(() => {}), 5000);
}

/**
 * Reclama un ticket (el agente de soporte lo asigna a sí mismo).
 */
async function claimTicket(interaction) {
  const { channel, user } = interaction;

  await channel.send({
    embeds: [
      Embeds.info(
        'Ticket reclamado',
        `${user} ha tomado este ticket. ¡Estarás atendido pronto!`
      ),
    ],
  });

  await interaction.reply({ content: '✅ Has reclamado este ticket.', ephemeral: true });
}

module.exports = { createTicket, closeTicket, claimTicket, openTickets };
