// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/general/serverinfo.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { SlashCommandBuilder, ChannelType } = require('discord.js');
const { createEmbed } = require('../../utils/embed');

module.exports = {
  cooldown: 10,

  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Muestra información detallada del servidor.'),

  async execute(interaction) {
    const { guild } = interaction;
    await guild.fetch(); // Refrescar datos

    const textChannels  = guild.channels.cache.filter(c => c.type === ChannelType.GuildText).size;
    const voiceChannels = guild.channels.cache.filter(c => c.type === ChannelType.GuildVoice).size;
    const roles         = guild.roles.cache.size - 1; // Sin @everyone
    const emojis        = guild.emojis.cache.size;

    const verificationLevels = ['Ninguno', 'Bajo', 'Medio', 'Alto', 'Muy alto'];

    const embed = createEmbed({
      type: 'info',
      title: `🏠  ${guild.name}`,
      description: guild.description ?? '*Sin descripción.*',
      thumbnail: guild.iconURL({ dynamic: true, size: 256 }),
      image: guild.bannerURL({ size: 1024 }) ?? null,
      fields: [
        { name: '🆔 ID',              value: `\`${guild.id}\``,                                        inline: true  },
        { name: '👑 Dueño',           value: `<@${guild.ownerId}>`,                                    inline: true  },
        { name: '🌍 Región',          value: guild.preferredLocale,                                    inline: true  },
        { name: '👥 Miembros',        value: `\`${guild.memberCount}\``,                               inline: true  },
        { name: '💬 Canales texto',   value: `\`${textChannels}\``,                                    inline: true  },
        { name: '🔊 Canales voz',     value: `\`${voiceChannels}\``,                                   inline: true  },
        { name: '🎭 Roles',           value: `\`${roles}\``,                                           inline: true  },
        { name: '😄 Emojis',          value: `\`${emojis}\``,                                          inline: true  },
        { name: '🛡️ Verificación',    value: verificationLevels[guild.verificationLevel] ?? 'Otro',    inline: true  },
        { name: '📅 Creado',          value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>`,     inline: false },
        { name: '🚀 Boosts',          value: `\`${guild.premiumSubscriptionCount ?? 0}\` (Nivel ${guild.premiumTier})`, inline: true },
      ],
    });

    await interaction.reply({ embeds: [embed] });
  },
};
