const FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSeh0MwDsbh3gVbv9dgz3INtHjf-bIChbhpxQFQM23Ywj2pDzA/viewform?usp=header";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET") return new Response("CEO Recruitment Bot is running ✅");
    if (request.method !== "POST" || url.pathname !== "/webhook") return new Response("Not Found", { status: 404 });

    const secret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (!secret || secret !== env.WEBHOOK_SECRET) return new Response("Unauthorized", { status: 401 });

    let update;
    try { update = await request.json(); } catch { return new Response("Invalid JSON", { status: 400 }); }
    const msg = update.message;
    if (!msg?.text) return new Response("OK");

    const chatId = msg.chat.id;
    const command = msg.text.trim().split(/\s+/)[0].split("@")[0];

    if (command === "/start") {
      await sendMessage(env.BOT_TOKEN, chatId,
        "👋 Welcome to CEO Recruitment Examination!\n\nPlease use the command /exam to begin your examination.\n\nGood luck! 🍀");
    } else if (command === "/exam") {
      const text = `<b>👑 CEO Recruitment Application</b>\n\nWe are now accepting applications for the Chief Executive Officer (CEO) position. If you have leadership skills, dedication, vision, and a passion for building a strong organization, we invite you to apply.\n\n📋 <b>Apply here:</b>\n${FORM_LINK}\n\n<i>Lead with vision. Build with purpose.</i>`;
      await sendMessage(env.BOT_TOKEN, chatId, text, { parse_mode: "HTML", disable_web_page_preview: false });
    } else if (command === "/help") {
      await sendMessage(env.BOT_TOKEN, chatId, "🤖 CEO Recruitment Bot\n\n/start - Start the bot\n/exam - CEO recruitment application\n/help - Help");
    }
    return new Response("OK");
  }
};


async function sendMessage(token, chatId, text, extra = {}) {
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, ...extra })
  });
  if (!response.ok) console.error("Telegram API error:", await response.text());
}
