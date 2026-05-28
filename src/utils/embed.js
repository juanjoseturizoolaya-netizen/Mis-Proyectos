// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  utils/embed.js — Fábrica de embeds modernos y consistentes
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { EmbedBuilder } = require('discord.js');

// Paleta de colores del bot
const Colors = {
  PRIMARY:  parseInt(process.env.EMBED_COLOR ?? '5865F2', 16),
  SUCCESS:  0x57F287,
  WARNING:  0xFEE75C,
  ERROR:    0xED4245,
  INFO:     0x5DADE2,
  TICKET:   0x9B59B6,
};

/**
 * Crea un embed base con footer y timestamp automáticos.
 * @param {object} opts
 * @param {'primary'|'success'|'warning'|'error'|'info'|'ticket'} [opts.type]
 * @param {string}  opts.title
 * @param {string}  [opts.description]
 * @param {Array}   [opts.fields]
 * @param {string}  [opts.thumbnail]
 * @param {string}  [opts.image]
 * @param {string}  [opts.footer]
 * @param {boolean} [opts.timestamp]
 */
function createEmbed({
  type        = 'primary',
  title,
  description,
  fields      = [],
  thumbnail,
  image,
  footer      = '🤖 Discord Bot v14',
  timestamp   = true,
} = {}) {
  const color = Colors[type.toUpperCase()] ?? Colors.PRIMARY;

  const embed = new EmbedBuilder()
    .setColor(color)
    .setTitle(title ?? null)
    .setFooter({ text: footer });

  if (description) embed.setDescription(description);
  if (fields.length) embed.addFields(fields);
  if (thumbnail)    embed.setThumbnail(thumbnail);
  if (image)        embed.setImage(image);
  if (timestamp)    embed.setTimestamp();

  return embed;
}

// Atajos semánticos
const Embeds = {
  success: (title, description, extra = {}) =>
    createEmbed({ type: 'success', title: `✅  ${title}`, description, ...extra }),

  error: (title, description, extra = {}) =>
    createEmbed({ type: 'error', title: `❌  ${title}`, description, ...extra }),

  warning: (title, description, extra = {}) =>
    createEmbed({ type: 'warning', title: `⚠️  ${title}`, description, ...extra }),

  info: (title, description, extra = {}) =>
    createEmbed({ type: 'info', title: `ℹ️  ${title}`, description, ...extra }),

  ticket: (title, description, extra = {}) =>
    createEmbed({ type: 'ticket', title: `🎫  ${title}`, description, ...extra }),

  primary: (title, description, extra = {}) =>
    createEmbed({ type: 'primary', title, description, ...extra }),
};

module.exports = { createEmbed, Embeds, Colors };
