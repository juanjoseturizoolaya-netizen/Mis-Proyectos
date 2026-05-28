// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/general/ping.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { SlashCommandBuilder } = require('discord.js');
const { Embeds } = require('../../utils/embed');

module.exports = {
  cooldown: 5,

  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Muestra la latencia del bot y la API de Discord.'),

  async execute(interaction, client) {
    // Primer reply para medir el round-trip
    const sent = await interaction.reply({
      embeds: [Embeds.info('Midiendo…', '🏓 Calculando latencia…')],
      fetchReply: true,
    });

    const roundTrip = sent.createdTimestamp - interaction.createdTimestamp;
    const wsLatency = client.ws.ping;

    const color =
      wsLatency < 100 ? 'success' :
      wsLatency < 250 ? 'warning' : 'error';

    const statusIcon =
      wsLatency < 100 ? '🟢' :
      wsLatency < 250 ? '🟡' : '🔴';

    await interaction.editReply({
      embeds: [
        Embeds[color](
          'Pong! 🏓',
          `${statusIcon} El bot está respondiendo correctamente.`,
          {
            fields: [
              { name: '📡 Latencia API', value: `\`${roundTrip}ms\``, inline: true },
              { name: '💓 Heartbeat WS', value: `\`${wsLatency}ms\``, inline: true },
              { name: '⏱️ Uptime',       value: `<t:${Math.floor((Date.now() - client.uptime) / 1000)}:R>`, inline: true },
            ],
          }
        ),
      ],
    });
  },
};
