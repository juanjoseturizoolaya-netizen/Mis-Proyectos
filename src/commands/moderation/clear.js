// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/moderation/clear.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { Embeds } = require('../../utils/embed');

module.exports = {
  category: 'Moderación',

  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Borra mensajes del canal actual.')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption(opt =>
      opt.setName('cantidad')
        .setDescription('Número de mensajes a borrar (1–100).')
        .setMinValue(1).setMaxValue(100)
        .setRequired(true)
    )
    .addUserOption(opt =>
      opt.setName('usuario')
        .setDescription('Filtrar mensajes de un usuario específico.')
        .setRequired(false)
    ),

  async execute(interaction) {
    const cantidad = interaction.options.getInteger('cantidad');
    const target   = interaction.options.getUser('usuario');

    await interaction.deferReply({ ephemeral: true });

    const messages = await interaction.channel.messages.fetch({ limit: 100 });
    let toDelete = [...messages.values()].filter(m => {
      // Discord solo permite bulkDelete mensajes < 14 días
      const age = Date.now() - m.createdTimestamp;
      return age < 14 * 24 * 60 * 60 * 1000;
    });

    if (target) toDelete = toDelete.filter(m => m.author.id === target.id);
    toDelete = toDelete.slice(0, cantidad);

    if (!toDelete.length) {
      return interaction.editReply({
        embeds: [Embeds.warning('Sin mensajes', 'No hay mensajes recientes para borrar.')],
      });
    }

    const deleted = await interaction.channel.bulkDelete(toDelete, true);

    await interaction.editReply({
      embeds: [
        Embeds.success(
          'Mensajes eliminados',
          `Se borraron **${deleted.size}** mensaje(s)${target ? ` de ${target}` : ''}.`
        ),
      ],
    });
  },
};
