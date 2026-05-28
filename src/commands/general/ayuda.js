// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  commands/general/ayuda.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const {
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');
const { createEmbed } = require('../../utils/embed');

module.exports = {
  cooldown: 10,

  data: new SlashCommandBuilder()
    .setName('ayuda')
    .setDescription('Muestra todos los comandos disponibles del bot.'),

  async execute(interaction, client) {
    const commands = client.commands;

    // Agrupar por carpeta/categoría
    const categories = {};
    for (const [, cmd] of commands) {
      const cat = cmd.category ?? 'General';
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(`\`/${cmd.data.name}\` — ${cmd.data.description}`);
    }

    const fields = Object.entries(categories).map(([cat, cmds]) => ({
      name: `📂 ${cat}`,
      value: cmds.join('\n'),
      inline: false,
    }));

    const embed = createEmbed({
      type: 'primary',
      title: '📖  Centro de Ayuda',
      description: [
        '> Aquí encontrarás todos los comandos disponibles.',
        '> Usa `/` en el chat para ver sugerencias en tiempo real.',
      ].join('\n'),
      fields,
      thumbnail: client.user.displayAvatarURL(),
    });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel('Soporte')
        .setEmoji('🔗')
        .setStyle(ButtonStyle.Link)
        .setURL('https://discord.gg/soporte'), // Cambia por tu servidor
      new ButtonBuilder()
        .setLabel('GitHub')
        .setEmoji('🐙')
        .setStyle(ButtonStyle.Link)
        .setURL('https://github.com/tu-usuario/tu-repo')
    );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};
