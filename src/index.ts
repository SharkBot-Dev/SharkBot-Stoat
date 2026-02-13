import { config } from "dotenv";
import { readdirSync } from "fs";
import { dirname, join } from "path";
import { Client } from "revolt.js";
import { WebSocket } from 'ws';
import { commands } from "./temp/commands.js";
import { fileURLToPath } from "url";

config();

// @ts-ignore: WebSocket is not defined in globalThis
globalThis.WebSocket = WebSocket as any;

let client = new Client();
const __dirname = dirname(fileURLToPath(import.meta.url));

// コマンドを読み込み
const commandsPath = join(__dirname, 'commands');
const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = join(commandsPath, file);
    const { default: command } = await import(`file://${filePath}`);
    commands.set(command.name, command);
}

// イベント読み込み
const eventsPath = join(__dirname, 'events');
const eventFiles = readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
    const filePath = join(eventsPath, file);
    const { default: event } = await import(`file://${filePath}`);
    
    if (event.once) {
        client.once(event.name, (...args: any) => event.execute(...args, client));
    } else {
        client.on(event.name, (...args: any) => event.execute(...args, client));
    }
}

client.loginBot(process.env.TOKEN as string);