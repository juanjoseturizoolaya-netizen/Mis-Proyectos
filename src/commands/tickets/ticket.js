// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/tickets/ticket.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { SlashCommandBuilder } = require('discord.js');
const { createTicket } = require('../../utils/ticketManager');

module.exports = {
  category: 'Tickets',
  cooldown: 30,

  data: new SlashCommandBuilder()
    .setName('ticket')
    .setDescription('Abre un ticket de soporte privado con el equipo.'),

  async execute(interaction) {
    await createTicket(interaction);
  },
};
