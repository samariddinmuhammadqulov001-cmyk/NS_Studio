const path = require('path');
const fs   = require('fs');
const express = require('express');

const app  = express();
const PORT = process.env.PORT || 5000;
const templates = path.join(__dirname, 'templates');
const DB_FILE   = path.join(__dirname, 'database.json');

app.use(express.json({ limit: '15mb' }));
app.use('/static', express.static(path.join(__dirname, 'static')));

/* ─────────────────────────────────────────────────────────────────
   TELEGRAM SOZLAMALARI
   token  = bot token (BotFather dan)
   chatId = SIZNING shaxsiy chat ID'ingiz
             → Telegram'da @getmyid_bot ga /start yuboring
             → Yoki: https://api.telegram.org/bot<TOKEN>/getUpdates
               javobda "chat":{"id": 123456789} — shu raqam
   ───────────────────────────────────────────────────────────────── */
const TG_TOKEN   = '8679644180:AAH7YrhN7pjySjUQnPdRWjf5C3ahbOe_l9s';
const TG_CHAT_ID = 7257466766; // ← BU YERGA O'Z CHAT ID'INGIZNI YOZING

function getTelegramCredentials() {
    // 1. Environment variables (Render, Railway, Heroku uchun)
    if (process.env.TELEGRAM_TOKEN && process.env.TELEGRAM_CHAT_ID) {
        return {
            token:  String(process.env.TELEGRAM_TOKEN),
            chatId: String(process.env.TELEGRAM_CHAT_ID),
        };
    }
    // 2. telegram.env.json (local ishlab chiqish uchun)
    try {
        const p = path.join(__dirname, 'telegram.env.json');
        if (fs.existsSync(p)) {
            const j = JSON.parse(fs.readFileSync(p, 'utf8'));
            if (j.token && j.chatId) {
                return { token: String(j.token), chatId: String(j.chatId) };
            }
        }
    } catch (e) {
        console.error('telegram.env.json xatosi:', e.message);
    }
    // 3. Yuqoridagi konstanta qiymatlar
    return { token: TG_TOKEN, chatId: TG_CHAT_ID };
}

/* ─────────────────────────────────────────────────────────────────
   ASOSIY YUBORISH FUNKSIYASI
   ───────────────────────────────────────────────────────────────── */
async function deliverTelegramOrder(res, payload) {
    const { firstName, lastName, phone, page, message, service, photoBase64 } = payload;
    const { token, chatId } = getTelegramCredentials();

    if (!token || !chatId) {
        return res.status(503).json({
            ok: false, error: 'telegram_not_configured',
            hint: 'token yoki chatId yo\'q'
        });
    }

    const fn = (firstName || '').toString().trim();
    const ln = (lastName  || '').toString().trim();
    const ph = (phone     || '').toString().trim();

    if (!fn || !ph) {
        return res.status(400).json({ ok: false, error: 'missing_fields' });
    }

    const now = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' });
    const lines = [
        '🆕 ━━━━━━━━━━━━━━━━━━━━━',
        '📦 YANGI BUYURTMA — N&S Studio',
        '━━━━━━━━━━━━━━━━━━━━━━',
        `📄 Sahifa : ${(page    || '-').toString()}`,
        `🧩 Xizmat : ${(service || '-').toString()}`,
        '━━━━━━━━━━━━━━━━━━━━━━',
        `👤 Mijoz  : ${fn} ${ln}`,
        `📞 Telefon: ${ph}`,
    ];
    if (message) lines.push(`📝 Izoh   : ${message}`);
    lines.push(`🕐 Vaqt  : ${now}`);
    lines.push('━━━━━━━━━━━━━━━━━━━━━━');

    const text = lines.join('\n');

    try {
        const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ chat_id: chatId, text }),
        });
        const tgData = await tgRes.json();
        if (!tgData.ok) throw new Error(tgData.description);

        // Dizayn rasmi bor bo'lsa yuborish (Vizitka, Logo, Bukva konstruktorlari)
        if (photoBase64 && typeof photoBase64 === 'string') {
            const b64 = photoBase64.replace(/^data:image\/\w+;base64,/, '');
            const buf = Buffer.from(b64, 'base64');
            if (buf.length > 0 && buf.length < 12 * 1024 * 1024) {
                const form = new FormData();
                form.append('chat_id', chatId);
                form.append('photo',   new Blob([buf]), 'dizayn.jpg');
                form.append('caption', `🖼 Dizayn: ${fn} ${ln}`);
                await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
                    method: 'POST', body: form,
                });
            }
        }

        return res.json({ ok: true });
    } catch (e) {
        console.error('Telegram xatosi:', e.message);
        return res.status(502).json({
            ok:     false,
            error:  'telegram_api_error',
            detail: e.message,
            hint:   '@getmyid_bot dan to\'g\'ri chatId ni oling va TG_CHAT_ID ga yozing',
        });
    }
}

/* ─────────────────────────────────────────────────────────────────
   HTML ROUTES
   ───────────────────────────────────────────────────────────────── */
const sendHtml = (f) => (req, res) => res.sendFile(path.join(templates, f));

app.get('/',                   sendHtml('index.html'));
app.get('/register',           sendHtml('register.html'));
app.get('/order',              sendHtml('order.html'));
app.get('/gallery',            sendHtml('gallery.html'));
app.get('/service-bukva',      sendHtml('service-bukva.html'));
app.get('/service-logo',       sendHtml('service-logo.html'));
app.get('/service-vizitka',    sendHtml('service-vizitka.html'));
app.get('/service-details',    sendHtml('service-details.html'));
app.get('/service-orakal',     sendHtml('service-orakal.html'));
app.get('/service-taklifnoma', sendHtml('service-taklifnoma.html'));

/* Eski havolalar: /templates/*.html → to'g'ri marshrut */
const LEGACY_HTML = {
    'index.html': '/',
    'register.html': '/register',
    'order.html': '/order',
    'gallery.html': '/gallery',
    'service-details.html': '/service-details',
    'service-orakal.html': '/service-orakal',
    'service-taklifnoma.html': '/service-taklifnoma',
    'service-vizitka.html': '/service-vizitka',
    'service-logo.html': '/service-logo',
    'service-bukva.html': '/service-bukva',
};
app.get('/templates/:file', (req, res) => {
    const target = LEGACY_HTML[req.params.file];
    if (target) return res.redirect(301, target);
    res.status(404).send('Sahifa topilmadi');
});

/* ─────────────────────────────────────────────────────────────────
   API ROUTES
   ───────────────────────────────────────────────────────────────── */
app.post('/api/register', (req, res) => {
    let users = [];
    if (fs.existsSync(DB_FILE)) {
        try { users = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
        catch (_) { users = []; }
    }
    users.push({ ...req.body, createdAt: new Date().toISOString() });
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
    res.status(200).json({ message: "Ma'lumotlar saqlandi" });
});

app.delete('/api/logout', (req, res) => {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
    res.status(200).json({ message: "Barcha foydalanuvchilar o'chirildi" });
});

app.post('/api/telegram-order', (req, res) =>
    deliverTelegramOrder(res, req.body || {}));

app.post('/send_order', (req, res) => {
    const b = req.body || {};
    return deliverTelegramOrder(res, {
        firstName: b.firstName || b.name,
        lastName:  b.lastName  || '',
        phone:     b.phone,
        page:      '/order',
        service:   b.service,
        message:   b.details || b.message,
    });
});

app.post('/send_full_order', (req, res) => {
    const b = req.body || {};
    const parts = (b.name || '').split(/\s+/);
    return deliverTelegramOrder(res, {
        firstName: parts[0] || '-',
        lastName:  parts.slice(1).join(' ') || '-',
        phone:     b.phone,
        page:      b.page || 'buyurtma',
        service:   b.service,
        message:   `O'lcham: ${b.size} | To'lov: ${b.payment}`,
    });
});

app.listen(PORT, () => {
    const { token, chatId } = getTelegramCredentials();
    console.log(`✅  N&S Studio: http://localhost:${PORT}`);
    console.log(`📨  Telegram token : ${token  ? token.slice(0,15)+'...' : '❌ YO\'Q'}`);
    console.log(`📨  Telegram chatId: ${chatId || '❌ YO\'Q'}`);
});