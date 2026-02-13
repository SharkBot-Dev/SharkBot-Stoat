import type { Client, Message } from "revolt.js";
import { commands } from "../temp/commands.js";

export default {
    name: 'messageCreate',
    async execute(message: Message, client: Client) {
        const prefix = "!";
        if (!message.content.startsWith(prefix) || message.author?.bot) return;

        const args = message.content.slice(prefix.length).trim().split(/ +/);
        const commandName = args.shift()?.toLowerCase();

        const command = commands.get(commandName);
        if (!command) return;

        try {
            await command.execute(client, message, args);
        } catch (error) {
            console.error(error);
        }
    }
};