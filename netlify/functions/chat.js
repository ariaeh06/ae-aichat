import fetch from "node-fetch";

export async function handler(event, context) {
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
    }

    const { message } = JSON.parse(event.body);

    // کلید API از Environment Variable گرفته می‌شود
    const API_KEY = process.env.GROK_API_KEY;

    try {
        const response = await fetch("https://api.openai.com/v1/responses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "grok-1",
                input: message
            })
        });

        const data = await response.json();
        const reply = data.output?.[0]?.content?.[0]?.text || "متاسفم، پاسخی موجود نیست.";

        return { statusCode: 200, body: JSON.stringify({ reply }) };
    } catch (error) {
        return { statusCode: 500, body: JSON.stringify({ reply: "خطا در اتصال به Grok" }) };
    }
}
