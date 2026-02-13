import type { Client, Message } from "revolt.js";

export default {
    name: 'ping',
    async execute(client: Client, message: Message, args: string[]) {
        const startTime = Date.now();
        const msg = await message.reply("Pinging...");
        if (!msg) return;

        const apiLatency = Date.now() - startTime;

        await msg.edit({
            content: `🏓 Pingを計測しました。\n- API Latency: ${apiLatency}ms`
        });
    }
};