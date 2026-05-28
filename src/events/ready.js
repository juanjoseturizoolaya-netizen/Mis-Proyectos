// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  events/ready.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const { Events, ActivityType } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,

  execute(client) {
    console.log(`\n🚀  Bot en línea como ${client.user.tag}`);
    console.log(`📊  Servidores: ${client.guilds.cache.size}`);
    console.log(`👥  Usuarios:   ${client.users.cache.size}\n`);

    // Rotar actividades cada 30 segundos
    const activities = [
      { name: '/ayuda para empezar',  type: ActivityType.Playing   },
      { name: 'los tickets del día',  type: ActivityType.Watching  },
      { name: 'tu servidor crecer',   type: ActivityType.Watching  },
      { name: '/ticket para soporte', type: ActivityType.Listening },
    ];

    let i = 0;
    const setActivity = () => {
      client.user.setActivity(activities[i % activities.length]);
      i++;
    };

    setActivity();
    setInterval(setActivity, 30_000);
  },
};
