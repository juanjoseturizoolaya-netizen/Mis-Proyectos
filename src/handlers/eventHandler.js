// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  handlers/eventHandler.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const fs   = require('fs');
const path = require('path');

/**
 * Carga todos los eventos desde src/events/*.js y los registra
 * en el cliente usando .on() o .once() según `event.once`.
 */
function loadEvents(client) {
  const eventsPath  = path.join(__dirname, '..', 'events');
  const eventFiles  = fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'));

  let loaded = 0;

  for (const file of eventFiles) {
    const event = require(path.join(eventsPath, file));

    if (!event?.name || !event?.execute) {
      console.warn(`⚠️  [Events] ${file} no tiene 'name' o 'execute'. Saltando.`);
      continue;
    }

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }

    loaded++;
  }

  console.log(`✅  [Events] ${loaded} eventos registrados.`);
}

module.exports = { loadEvents };
