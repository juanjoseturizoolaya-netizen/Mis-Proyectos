// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/tickets/panel.js — Panel de tickets persistente
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');
const { createEmbed } = require('../../utils/embed');

module.exports = {
  category: 'Tickets',

  data: new SlashCommandBuilder()
    .setName('panel')
    .setDescription('Publica el panel de tickets en este canal.')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const embed = createEmbed({
      type: 'ticket',
      title: '🎫  Sistema de Soporte',
      description: [
        '> ¿Necesitas ayuda? ¡Estamos aquí para ti!',
        '',
        '**¿Cómo funciona?**',
        '1️⃣  Haz clic en **Abrir Ticket** a continuación.',
        '2️⃣  Se creará un canal privado entre tú y el equipo.',
        '3️⃣  Describe tu problema con detalle.',
        '4️⃣  Un agente te atenderá lo antes posible.',
        '',
        '⚠️  *No abuses del sistema de tickets.*',
      ].join('\n'),
      fields: [
        { name: '⏰ Tiempo de respuesta',  value: 'Generalmente < 24 h', inline: true },
        { name: '🌐 Idioma',               value: 'Español / Inglés',    inline: true },
      ],
      footer: 'Panel de soporte',
    });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('ticket_open_panel')
        .setLabel('Abrir Ticket')
        .setEmoji('🎫')
        .setStyle(ButtonStyle.Primary)
    );

    await interaction.channel.send({ embeds: [embed], components: [row] });
    await interaction.reply({ content: '✅ Panel publicado.', ephemeral: true });
  },
};
