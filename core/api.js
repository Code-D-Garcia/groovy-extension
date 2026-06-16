import { CONFIG } from '../config.js';

chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "TRACK_CHANGE") {
        sync(msg.payload);
    }
});

const sync = async (payload) => {
    try {
        await fetch(CONFIG.SERVER_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": CONFIG.API_KEY
            },
            body: JSON.stringify(payload)
        });
    } catch (e) {}
};
