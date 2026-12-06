
export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const API_KEY = "sk-worm-e8ff0bc2f554d83e0351e9d2e2c7feb68a3d2997e7715556";
        const API_URL = "https://tuangpt.top/v1/chat/completions";
        const MODEL = "wormgpt";

        if (API_KEY === "sk-worm-e8ff0bc2f554d83e0351e9d2e2c7feb68a3d2997e7715556") {
            return res.status(500).json({
                error: "Bạn chưa nhập API key"
            });
        }

        const { messages } = req.body || {};

        if (!Array.isArray(messages)) {
            return res.status(400).json({
                error: "Messages không hợp lệ"
            });
        }

        const formattedMessages = messages.map(m => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content ?? m.text ?? "")
        }));

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: MODEL,
                messages: formattedMessages,
                stream: false,
                temperature: 0.7
            })
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.error?.message || "AI API request failed"
            });
        }

        const reply = data.choices?.[0]?.message?.content;

        if (!reply) {
            return res.status(502).json({
                error: "AI không trả về nội dung"
            });
        }

        return res.status(200).json({ reply });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Server error: " + error.message
        });
    }
}
