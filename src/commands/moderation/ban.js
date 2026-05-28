// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/moderation/ban.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { Embeds } = require('../../utils/embed');

module.exports = {
  category: 'Moderación',

  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Banea a un usuario del servidor.')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption(opt =>
      opt.setName('usuario')
        .setDescription('Usuario a banear.')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('razon')
        .setDescription('Razón del ban.')
        .setRequired(false)
    )
    .addIntegerOption(opt =>
      opt.setName('dias')
        .setDescription('Días de mensajes a borrar (0–7).')
        .setMinValue(0).setMaxValue(7)
        .setRequired(false)
    ),

  async execute(interaction) {
    const target = interaction.options.getMember('usuario');
    const razon  = interaction.options.getString('razon') ?? 'Sin razón especificada.';
    const dias   = interaction.options.getInteger('dias') ?? 0;

    if (!target) {
      return interaction.reply({
        embeds: [Embeds.error('Usuario no encontrado', 'No pude encontrar a ese usuario en el servidor.')],
        ephemeral: true,
      });
    }

    // Jerarquía
    if (target.roles.highest.position >= interaction.member.roles.highest.position) {
      return interaction.reply({
        embeds: [Embeds.error('Sin permisos', 'No puedes banear a alguien con igual o mayor rango que tú.')],
        ephemeral: true,
      });
    }

    // DM antes del ban
    await target.user.send({
      embeds: [
        Embeds.error(
          `Has sido baneado de ${interaction.guild.name}`,
          `**Razón:** ${razon}\n**Moderador:** ${interaction.user.tag}`
        ),
      ],
    }).catch(() => {}); // Ignorar si los DMs están cerrados

    await target.ban({ reason: `${interaction.user.tag}: ${razon}`, deleteMessageDays: dias });

    await interaction.reply({
      embeds: [
        Embeds.success(
          'Usuario baneado',
          `**${target.user.tag}** fue baneado correctamente.`,
          {
            fields: [
              { name: '📝 Razón',      value: razon,                   inline: true },
              { name: '🔨 Moderador',  value: `${interaction.user}`,   inline: true },
            ],
          }
        ),
      ],
    });
  },
};
