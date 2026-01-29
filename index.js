const { Client, GatewayIntentBits, PermissionsBitField } = require("discord.js");
const fetch = require("node-fetch");
const AntiSpam = require("discord-anti-spam");
const config = require("./config.json");

const client = new Client({
 intents:[
  GatewayIntentBits.Guilds,
  GatewayIntentBits.GuildMessages,
  GatewayIntentBits.MessageContent,
  GatewayIntentBits.GuildMembers
 ]
});

// ===== ANTI SPAM =====
const antiSpam = new AntiSpam({
 warnThreshold: 3,
 muteThreshold: 5,
 kickThreshold: 7,
 banThreshold: 10,
 maxInterval: 2000,
 warnMessage: "{user}, stop spamming.",
 muteMessage: "**Muted for spam.**",
 kickMessage: "**Kicked for spam.**",
 banMessage: "**Banned for spam.**",
 maxDuplicatesWarning: 3,
 maxDuplicatesKick: 5,
 maxDuplicatesBan: 7,
 exemptPermissions: ["ADMINISTRATOR"]
});

client.once("ready",()=>{
 console.log("GameDev Ayaan Mod ONLINE");
 client.user.setActivity("Moderating Servers");
});

// ===== WELCOME DM =====
client.on("guildMemberAdd", async member=>{
 try{
  await member.send(
`Welcome to **${member.guild.name}** 👋

Rules:
• No spam
• No NSFW
• Respect everyone

Enjoy your stay 😈`
  );
 }catch(e){}
});

// ===== SLASH COMMANDS =====
client.on("interactionCreate",async i=>{
 if(!i.isChatInputCommand()) return;

 if(i.commandName==="meme"){
  const r=await fetch("https://meme-api.com/gimme");
  const d=await r.json();
  return i.reply(d.url);
 }

 if(i.commandName==="timeout"){
  if(!i.member.permissions.has(PermissionsBitField.Flags.ModerateMembers))
   return i.reply({content:"No perms",ephemeral:true});

  const user=i.options.getMember("user");
  const mins=i.options.getInteger("minutes");
  const reason=i.options.getString("reason")||"No reason";

  await user.timeout(mins*60000,reason);
  i.reply(`Timed out ${user.user.username}`);
 }

 if(i.commandName==="warn"){
  const u=i.options.getUser("user");
  const r=i.options.getString("reason")||"No reason";
  i.reply(`${u.username} warned: ${r}`);
 }
});

// ===== PREFIX COMMANDS + ANTISPAM =====
client.on("messageCreate",async m=>{
 if(m.author.bot) return;

 antiSpam.message(m);

 if(!m.content.startsWith(config.prefix)) return;

 const args=m.content.slice(1).split(" ");
 const cmd=args.shift();

 if(cmd==="timeout"){
  if(!m.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) return;

  const member=m.mentions.members.first();
  const mins=parseInt(args[1]);
  const reason=args.slice(2).join(" ")||"No reason";

  if(!member||!mins) return;

  member.timeout(mins*60000,reason);
  m.reply("User timed out.");
 }

 if(cmd==="warn"){
  const u=m.mentions.users.first();
  const r=args.slice(1).join(" ")||"No reason";
  if(u) m.reply(`${u.username} warned: ${r}`);
 }
});

client.login(config.token);
