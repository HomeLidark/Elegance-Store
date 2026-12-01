/* ============================================
   Chat Bot - Front End Only (ردود ثابتة)
============================================ */

const WHATSAPP_NUMBER = '970597514338';
const FACEBOOK_URL = 'https://facebook.com/';

function toggleChat() {
    const win = document.getElementById('chat-window');
    if (!win) return;
    win.classList.toggle('show');

    if (win.classList.contains('show')) {
        const field = document.getElementById('chat-input-field');
        if (field) field.focus();
    }
}

function handleChatKey(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input-field');
    if (!input) return;

    const text = input.value.trim();
    if (!text) return;

    addUserMessage(text);
    input.value = '';

    setTimeout(() => {
        const reply = getBotReply(text);
        addBotMessage(reply);
    }, 600);
}

function quickReply(text) {
    addUserMessage(text);
    setTimeout(() => {
        const reply = getBotReply(text);
        addBotMessage(reply);
    }, 600);
}

function addUserMessage(text) {
    const messages = document.getElementById('chat-messages');
    if (!messages) return;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble user';
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
}

function addBotMessage(html) {
    const messages = document.getElementById('chat-messages');
    if (!messages) return;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot';
    bubble.innerHTML = html;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
}

function getBotReply(text) {
    const t = text.toLowerCase();

    // الأسعار
    if (t.includes('سعر') || t.includes('أسعار') || t.includes('باقات') || t.includes('باقة') || t.includes('كم')) {
        return `عندنا 4 باقات:
        <br>🔹 <strong>البداية</strong> — $19/شهر
        <br>🔹 <strong>الاحترافية</strong> — $49/شهر
        <br>🔹 <strong>الأعمال</strong> — $99/شهر
        <br>🔹 <strong>الترخيص الدائم</strong> — $2,999 دفعة واحدة
        <br><br>للتفاصيل الكاملة <a href="markiting.html" class="chat-transfer-btn">شاهد الباقات</a>`;
    }

    // تجربة مجانية
    if (t.includes('تجربة') || t.includes('مجان') || t.includes('مجاني')) {
        return `نعم! 🎁 عندنا تجربة مجانية لمدة <strong>14 يوم</strong> بدون بطاقة ائتمانية.
        <br><br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('مرحباً، أريد تجربة مجانية')}" target="_blank" class="chat-transfer-btn">فعّل التجربة الآن</a>`;
    }

    // الدعم / التواصل
    if (t.includes('دعم') || t.includes('تواصل') || t.includes('اتصال') || t.includes('واتساب') || t.includes('فيسبوك')) {
        return `يسعدنا تواصلك! 👨‍💼
        <br>• <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" class="chat-transfer-btn">واتساب</a>
        <br>• <a href="${FACEBOOK_URL}" target="_blank" class="chat-transfer-btn">فيسبوك</a>`;
    }

    // الدفع
    if (t.includes('دفع') || t.includes('فيزا') || t.includes('بايبال') || t.includes('تحويل')) {
        return `نقبل الدفع عبر:
        <br>✅ بطاقات الائتمان
        <br>✅ PayPal
        <br>✅ التحويل البنكي
        <br>✅ الدفع المحلي
        <br><br>تواصل معنا للتفاصيل عبر <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" class="chat-transfer-btn">واتساب</a>`;
    }

    // المميزات
    if (t.includes('ميز') || t.includes('مميزات') || t.includes('شو يقدم')) {
        return `النظام يشمل:
        <br>📦 إدارة المخزون
        <br>💳 نقاط البيع (POS)
        <br>🏪 إدارة الفروع
        <br>👥 إدارة الموظفين
        <br>📊 تقارير ذكية
        <br>🚚 إدارة المشتريات
        <br><br><a href="index.html#features" class="chat-transfer-btn">اعرف المزيد</a>`;
    }

    // الترحيب
    if (t.includes('مرحبا') || t.includes('السلام') || t.includes('هلا') || t.includes('هاي')) {
        return `أهلاً وسهلاً 👋 كيف أقدر أساعدك؟
        <br>• اسأل عن الأسعار 💰
        <br>• تجربة مجانية 🎁
        <br>• مميزات النظام ⭐`;
    }

    // رد افتراضي
    return `ممكن أوضحلك أكثر لو تحب 💬
    <br>تقدر تسأل عن:
    <br>• <strong>الأسعار</strong>
    <br>• <strong>التجربة المجانية</strong>
    <br>• <strong>المميزات</strong>
    <br>• أو تواصل مع الدعم مباشرة
    <br><br><a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" class="chat-transfer-btn">واتساب</a>`;
}

/* إغلاق الشات عند الضغط خارجها */
document.addEventListener('click', (e) => {
    const win = document.getElementById('chat-window');
    const btn = document.getElementById('chat-bot-btn');
    if (!win || !btn) return;

    if (win.classList.contains('show') &&
        !win.contains(e.target) &&
        !btn.contains(e.target)) {
        win.classList.remove('show');
    }
});