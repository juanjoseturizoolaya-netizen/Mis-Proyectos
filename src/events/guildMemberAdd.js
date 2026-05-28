// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  events/guildMemberAdd.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { Events } = require('discord.js');
const { createEmbed } = require('../utils/embed');

module.exports = {
  name: Events.GuildMemberAdd,
  once: false,

  async execute(member) {
    // Busca un canal llamado "bienvenidas" o "welcome"
    const welcomeChannel =
      member.guild.channels.cache.find(c =>
        ['bienvenidas', 'welcome', 'bienvenidos'].includes(c.name.toLowerCase())
      );

    if (!welcomeChannel) return;

    const embed = createEmbed({
      type:  'success',
      title: `👋  ¡Bienvenido, ${member.user.username}!`,
      description: [
        `> Eres el miembro **#${member.guild.memberCount}** del servidor.`,
        '',
        '📌 Lee las reglas antes de participar.',
        '🎫 Usa **/ticket** si necesitas soporte.',
        '🤝 ¡Disfruta tu estadía!',
      ].join('\n'),
      thumbnail: member.user.displayAvatarURL({ dynamic: true, size: 256 }),
      fields: [
        {
          name: '📅 Cuenta creada',
          value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`,
          inline: true,
        },
        {
          name: '🏠 Servidor',
          value: member.guild.name,
          inline: true,
        },
      ],
    });

    welcomeChannel.send({ embeds: [embed] }).catch(console.error);
  },
};
