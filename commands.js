const { REST } = require("@discordjs/rest");
const { Routes } = require("discord-api-types/v10");
const config = require("./config.json");

const commands = [
{
 name: "timeout",
 description: "Timeout user",
 options: [
  { name:"user", type:6, description:"Target", required:true },
  { name:"minutes", type:4, description:"Minutes", required:true },
  { name:"reason", type:3, description:"Reason", required:false }
 ]
},
{
 name:"warn",
 description:"Warn user",
 options:[
  {name:"user",type:6,required:true},
  {name:"reason",type:3}
 ]
},
{
 name:"meme",
 description:"Random meme"
}
];

const rest = new REST({ version:"10" }).setToken(config.token);

rest.put(Routes.applicationCommands(config.clientId),{ body:commands })
.then(()=>console.log("Slash commands registered"))
.catch(console.error);
