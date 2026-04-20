const { Client, Collection, EmbedBuilder } = require("discord.js");
const client = new Client({ intents: 3276799 });
const {QuickDB} = require("quick.db");
const db = new QuickDB();
module.exports = db;

client.commands = new Collection();
client.config = require('./config').clients;
client.footer = "Karmakekette";
client.snipeMap = new Collection();

(async () => { 
  client.prefix = await db.get("prefix") || "+";
  client.color = await db.get("color") || "#0037ff"; 
  client.template = new EmbedBuilder().setColor(client.color);
})();

require('./src/Structure/Handler/Events')(client);
require('./src/Structure/Handler/Commands')(client);

client.login(client.config.token);

// Start localhost server on port 5050
const express = require('express');
const app = express();
const port = process.env.PORT || 5050;

app.get('/', (req, res) => {
  res.json({
    status: 'Discord Bot is running!',
    bot: client.user ? client.user.tag : 'Bot not ready yet',
    port: port
  });
});

app.listen(port, 'localhost', () => {
  console.log(`Localhost server running on http://localhost:${port}`);
});

client.on("messageCreate", async (message) => {
  if (message.content == ";emit memberJoin") {
        const member = message.member;
        client.emit("guildMemberAdd", member);
    }
})


process.on('unhandledRejection', (reason, promise) => {
  console.error(promise, reason);
});

process.on("uncaughtException", (err, origin) => {
  console.error(err, origin);
});

process.on('uncaughtExceptionMonitor', (err, origin) => {
  console.error(err, origin);
}); 