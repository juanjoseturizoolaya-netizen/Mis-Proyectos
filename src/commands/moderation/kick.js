// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/moderation/kick.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { Embeds } = require('../../utils/embed');

module.exports = {
  category: 'Moderación',

  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Expulsa a un usuario del servidor.')
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption(opt =>
      opt.setName('usuario')
        .setDescription('Usuario a expulsar.')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('razon')
        .setDescription('Razón de la expulsión.')
        .setRequired(false)
    ),

  async execute(interaction) {
    const target = interaction.options.getMember('usuario');
    const razon  = interaction.options.getString('razon') ?? 'Sin razón especificada.';

    if (!target) {
      return interaction.reply({
        embeds: [Embeds.error('Usuario no encontrado', 'No encontré a ese usuario en el servidor.')],
        ephemeral: true,
      });
    }

    if (target.roles.highest.position >= interaction.member.roles.highest.position) {
      return interaction.reply({
        embeds: [Embeds.error('Sin permisos', 'No puedes expulsar a alguien con igual o mayor rango.')],
        ephemeral: true,
      });
    }

    await target.user.send({
      embeds: [
        Embeds.warning(
          `Fuiste expulsado de ${interaction.guild.name}`,
          `**Razón:** ${razon}\n**Moderador:** ${interaction.user.tag}`
        ),
      ],
    }).catch(() => {});

    await target.kick(`${interaction.user.tag}: ${razon}`);

    await interaction.reply({
      embeds: [
        Embeds.success(
          'Usuario expulsado',
          `**${target.user.tag}** fue expulsado del servidor.`,
          {
            fields: [
              { name: '📝 Razón',     value: razon,                 inline: true },
              { name: '🥾 Moderador', value: `${interaction.user}`, inline: true },
            ],
          }
        ),
      ],
    });
  },
};
