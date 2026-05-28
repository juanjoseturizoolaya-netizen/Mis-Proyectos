// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  events/interactionCreate.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { Events } = require('discord.js');
const { Embeds } = require('../utils/embed');
const { closeTicket, claimTicket, createTicket } = require('../utils/ticketManager');

module.exports = {
  name: Events.InteractionCreate,
  once: false,

  async execute(interaction, client) {
    // ── Slash Commands ──────────────────────────────────────
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);

      if (!command) {
        return interaction.reply({
          embeds: [Embeds.error('Comando desconocido', 'No encontré ese comando.')],
          ephemeral: true,
        });
      }

      // ── Cooldown ──────────────────────────────────────────
      if (command.cooldown) {
        const key = `${interaction.user.id}-${command.data.name}`;
        const now = Date.now();

        if (client.cooldowns.has(key)) {
          const expiry = client.cooldowns.get(key) + command.cooldown * 1000;
          if (now < expiry) {
            const remaining = ((expiry - now) / 1000).toFixed(1);
            return interaction.reply({
              embeds: [
                Embeds.warning(
                  'Espera un momento',
                  `Debes esperar **${remaining}s** antes de usar \`/${command.data.name}\` otra vez.`
                ),
              ],
              ephemeral: true,
            });
          }
        }

        client.cooldowns.set(key, now);
        setTimeout(() => client.cooldowns.delete(key), command.cooldown * 1000);
      }

      // ── Ejecutar ──────────────────────────────────────────
      try {
        await command.execute(interaction, client);
      } catch (error) {
        console.error(`❌  [${command.data.name}]`, error);

        const errEmbed = Embeds.error(
          'Error inesperado',
          'Ocurrió un error al ejecutar el comando. Inténtalo más tarde.'
        );

        if (interaction.replied || interaction.deferred) {
          await interaction.followUp({ embeds: [errEmbed], ephemeral: true });
        } else {
          await interaction.reply({ embeds: [errEmbed], ephemeral: true });
        }
      }

      return;
    }

    // ── Botones ─────────────────────────────────────────────
    if (interaction.isButton()) {
      const { customId } = interaction;

      if (customId === 'ticket_close')       return closeTicket(interaction);
      if (customId === 'ticket_claim')       return claimTicket(interaction);
      if (customId === 'ticket_open_panel')  return createTicket(interaction);

      // Botones sin manejador registrado
      console.warn(`⚠️  Botón no manejado: ${customId}`);
    }
  },
};
