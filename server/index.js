require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS - izinkan frontend mengakses API
// Untuk development, izinkan semua localhost origins
// Ganti ke domain spesifik saat production
app.use(cors({
    origin: function(origin, callback) {
        // Izinkan request tanpa origin (seperti dari file:// atau curl)
        if (!origin) return callback(null, true);
        
        // Izinkan semua localhost/127.0.0.1 origins saat development
        if (origin.match(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/)) {
            return callback(null, true);
        }
        
        // Tambahkan domain production kamu di sini nanti
        // if (origin === 'https://yourdomain.com') return callback(null, true);
        
        callback(new Error('Not allowed by CORS'));
    },
    methods: ['POST']
}));

app.use(express.json());

// Rate limiting sederhana
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 60000; // 1 menit
const RATE_LIMIT_MAX = 10; // max 10 request per menit per IP

function rateLimit(req, res, next) {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();

    if (!rateLimitMap.has(ip)) {
        rateLimitMap.set(ip, { count: 1, startTime: now });
        return next();
    }

    const record = rateLimitMap.get(ip);

    if (now - record.startTime > RATE_LIMIT_WINDOW) {
        // Reset window
        rateLimitMap.set(ip, { count: 1, startTime: now });
        return next();
    }

    if (record.count >= RATE_LIMIT_MAX) {
        return res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
    }

    record.count++;
    return next();
}

// Endpoint proxy untuk Groq API
app.post('/api/chat', rateLimit, async (req, res) => {
    const { message, systemPrompt } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({ error: 'Message is required' });
    }

    if (message.length > 1000) {
        return res.status(400).json({ error: 'Message too long (max 1000 characters)' });
    }

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4o',
                messages: [
                    { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
                    { role: 'user', content: message.trim() }
                ],
                temperature: 0.7,
                max_tokens: 800
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('OpenAI API error:', data);
            return res.status(response.status).json({ error: 'AI service unavailable' });
        }

        const botMessage = data.choices[0].message.content;
        res.json({ reply: botMessage });
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`API proxy running on http://localhost:${PORT}`);
});
