# 🤖 Discord Bot — Discord.js v14

Bot profesional con slash commands, sistema de tickets, botones y embeds modernos.

---

## 📁 Estructura del proyecto

```
discord-bot/
├── src/
│   ├── index.js                  ← Punto de entrada
│   ├── deploy-commands.js        ← Registrar slash commands
│   ├── commands/
│   │   ├── general/
│   │   │   ├── ping.js
│   │   │   ├── ayuda.js
│   │   │   └── serverinfo.js
│   │   ├── moderation/
│   │   │   ├── ban.js
│   │   │   ├── kick.js
│   │   │   └── clear.js
│   │   └── tickets/
│   │       ├── ticket.js
│   │       └── panel.js
│   ├── events/
│   │   ├── ready.js
│   │   ├── interactionCreate.js
│   │   └── guildMemberAdd.js
│   ├── handlers/
│   │   ├── commandHandler.js
│   │   └── eventHandler.js
│   └── utils/
│       ├── embed.js              ← Fábrica de embeds
│       └── ticketManager.js      ← Lógica de tickets
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Instalación rápida

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd discord-bot
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` con tus valores:

| Variable               | Descripción                                              |
|------------------------|----------------------------------------------------------|
| `DISCORD_TOKEN`        | Token del bot (Portal de Desarrolladores → Bot)          |
| `CLIENT_ID`            | ID de la aplicación                                      |
| `GUILD_ID`             | ID del servidor (para registro instantáneo de comandos)  |
| `TICKETS_CATEGORY_ID`  | ID de la categoría donde se crean los canales de ticket  |
| `SUPPORT_ROLE_ID`      | ID del rol de soporte que puede ver los tickets          |
| `EMBED_COLOR`          | Color hex principal (sin `#`), p. ej. `5865F2`           |
| `TICKET_PREFIX`        | Prefijo del canal de ticket, p. ej. `ticket`             |

### 3. Registrar los slash commands

```bash
npm run deploy
```

> Con `GUILD_ID` configurado los comandos aparecen al instante.
> Sin él, se registran globalmente (puede tardar ≤ 1 hora).

### 4. Iniciar el bot

```bash
npm start          # Producción
npm run dev        # Desarrollo (recarga automática con nodemon)
```

---

## 🎮 Comandos disponibles

### General
| Comando        | Descripción                              |
|----------------|------------------------------------------|
| `/ping`        | Latencia del bot y la API de Discord     |
| `/ayuda`       | Lista todos los comandos disponibles     |
| `/serverinfo`  | Información detallada del servidor       |

### Tickets
| Comando        | Descripción                                         |
|----------------|-----------------------------------------------------|
| `/ticket`      | Abre un ticket de soporte privado                   |
| `/panel`       | Publica un panel con botón de apertura de ticket    |

### Moderación
| Comando           | Descripción                                      |
|-------------------|--------------------------------------------------|
| `/ban`            | Banea a un usuario (con DM y razón)              |
| `/kick`           | Expulsa a un usuario del servidor                |
| `/clear [1-100]`  | Borra mensajes en masa (opcional: por usuario)   |

---

## ➕ Añadir nuevos comandos

1. Crea un archivo `.js` en la carpeta de categoría correspondiente (`commands/general/`, etc.)
2. Exporta un objeto con `data` (SlashCommandBuilder) y `execute`:

```js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  category: 'General',  // Opcional
  cooldown: 5,          // Segundos, opcional

  data: new SlashCommandBuilder()
    .setName('mi-comando')
    .setDescription('Descripción del comando.'),

  async execute(interaction, client) {
    await interaction.reply({ content: '¡Hola!', ephemeral: true });
  },
};
```

3. Vuelve a ejecutar `npm run deploy` para registrar el nuevo comando.

---

## 🎫 Sistema de tickets

- `/ticket` o el botón del panel crea un canal privado `ticket-<usuario>`.
- El canal es visible sólo para el usuario y el rol de soporte.
- El agente puede **Reclamar** el ticket (se notifica en el canal).
- Al **Cerrar**, el canal se elimina tras 5 segundos.
- Se evitan tickets duplicados por usuario.

---

## 🛠️ Requisitos

- **Node.js** >= 18
- **discord.js** ^14.15
- Bot con los intents: `Guilds`, `GuildMembers`, `GuildMessages`, `MessageContent`

---

## 📄 Licencia

MIT — Úsalo libremente, pero da crédito si lo compartes. ✨
