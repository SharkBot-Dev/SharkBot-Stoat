import type { Client } from "revolt.js";

export default {
    name: 'ready',
    async execute(client: Client) {
        console.log("起動しました。")
    }
};