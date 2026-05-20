require("dotenv").config()

const TelegramBot = require("node-telegram-bot-api")

const token = process.env.BOT_TOKEN

const bot = new TelegramBot(token, {
	polling: true,
})

const userData = {}

// START
bot.onText(/\/start/, async (msg) => {
	const chatId = msg.chat.id

	userData[chatId] = {}

	bot.sendMessage(
		chatId,
		"🎓 Academy botiga xush kelibsiz!\n\nTilni tanlang:",
		{
			reply_markup: {
				inline_keyboard: [
					[
						{ text: "🇺🇿 O'zbek", callback_data: "lang_uz" },
						{ text: "🇷🇺 Русский", callback_data: "lang_ru" },
					],
				],
			},
		},
	)
})

// CALLBACK BUTTONS
bot.on("callback_query", async (query) => {
	const chatId = query.message.chat.id
	const data = query.data

	// LANGUAGE
	if (data === "lang_uz") {
		userData[chatId].lang = "uz"

		return bot.sendMessage(chatId, "Kerakli bo‘limni tanlang 👇", {
			reply_markup: {
				keyboard: [
					["📄 Ariza topshirish"],
					["ℹ️ Biz haqimizda", "📚 Yo'nalishlar"],
					["📞 Bog'lanish", "🔄 Restart"],
				],
				resize_keyboard: true,
			},
		})
	}

	if (data === "lang_ru") {
		userData[chatId].lang = "ru"

		return bot.sendMessage(chatId, "Выберите раздел 👇", {
			reply_markup: {
				keyboard: [
					["📄 Подать заявку"],
					["ℹ️ О нас", "📚 Направления"],
					["📞 Связь", "🔄 Restart"],
				],
				resize_keyboard: true,
			},
		})
	}
})

// TEXT MESSAGES
bot.on("message", async (msg) => {
	const chatId = msg.chat.id
	const text = msg.text

	if (!text) return

	// RESTART
	if (text === "🔄 Restart") {
		userData[chatId] = {}

		return bot.sendMessage(chatId, "Bot qayta ishga tushdi. /start bosing")
	}

	// ABOUT
	if (text === "ℹ️ Biz haqimizda") {
		return bot.sendMessage(chatId, "Biz zamonaviy IT academy hisoblanamiz 🚀")
	}

	// DIRECTIONS
	if (text === "📚 Yo'nalishlar") {
		return bot.sendMessage(
			chatId,
			`
📚 Bizning kurslar:

• Frontend
• Backend
• Grafik Dizayn
• SMM
• Mobil dasturlash
`,
		)
	}

	// CONTACT
	if (text === "📞 Bog'lanish") {
		return bot.sendMessage(
			chatId,
			`
📞 Telefon: +998 90 123 45 67
📍 Manzil: Toshkent
`,
		)
	}

	// APPLICATION START
	if (text === "📄 Ariza topshirish" || text === "📄 Подать заявку") {
		userData[chatId].step = "name"

		return bot.sendMessage(chatId, "Ism familiyangizni kiriting:")
	}

	// STEP NAME
	if (userData[chatId]?.step === "name") {
		userData[chatId].name = text
		userData[chatId].step = "phone"

		return bot.sendMessage(chatId, "Telefon raqamingizni yuboring:")
	}

	// STEP PHONE
	if (userData[chatId]?.step === "phone") {
		userData[chatId].phone = text
		userData[chatId].step = "course"

		return bot.sendMessage(chatId, "Qaysi yo'nalishga qiziqasiz?")
	}

	// STEP COURSE
	if (userData[chatId]?.step === "course") {
		userData[chatId].course = text

		const result = `
🎓 Yangi ariza

👤 Ism: ${userData[chatId].name}
📞 Telefon: ${userData[chatId].phone}
📚 Yo'nalish: ${userData[chatId].course}
`

		// ADMINGA YUBORISH
		bot.sendMessage(process.env.ADMIN_ID, result)

		userData[chatId].step = null

		return bot.sendMessage(chatId, "✅ Arizangiz qabul qilindi!")
	}
})

console.log("Bot ishga tushdi 🚀")
