// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  handlers/commandHandler.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const fs   = require('fs');
const path = require('path');

/**
 * Carga todos los archivos de comandos en client.commands.
 * Estructura esperada: src/commands/**\/*.js
 */
function loadCommands(client) {
  const commandsPath = path.join(__dirname, '..', 'commands');
  const commandFolders = fs.readdirSync(commandsPath);

  let loaded = 0;

  for (const folder of commandFolders) {
    const folderPath = path.join(commandsPath, folder);
    if (!fs.statSync(folderPath).isDirectory()) continue;

    const commandFiles = fs
      .readdirSync(folderPath)
      .filter(f => f.endsWith('.js'));

    for (const file of commandFiles) {
      const command = require(path.join(folderPath, file));

      if (!command?.data || !command?.execute) {
        console.warn(`⚠️  [Commands] ${file} no tiene 'data' o 'execute'. Saltando.`);
        continue;
      }

      client.commands.set(command.data.name, command);
      loaded++;
    }
  }

  console.log(`✅  [Commands] ${loaded} comandos cargados.`);
}

module.exports = { loadCommands };
