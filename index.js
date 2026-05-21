require("dotenv").config()

const TelegramBot = require("node-telegram-bot-api")
const fs = require("fs")
const path = require("path")

const { uz } = require("./locales/uz")
const { ru } = require("./locales/ru")

const {
	getMainMenu,
	getBackKeyboard,
	getCoursesKeyboard,
	getCourseActionsKeyboard,
	getLanguageKeyboard,
	getGenderKeyboard,
	getYesNoKeyboard,
	getConfirmKeyboard,
	getFamilyKeyboard,
	getEducationKeyboard,
	getUzbekLevelKeyboard,
	getRussianLevelKeyboard,
	getExperienceKeyboard,
	getSalaryKeyboard,
	getSourceKeyboard,
	getDisabledDetailKeyboard,
	getCriminalDetailKeyboard,
	getStudentDetailKeyboard,
	getChildrenKeyboard,
} = require("./keyboards/menu")

const { createResumeDocx } = require("./services/docxGenerator")
const { resumeQuestions } = require("./services/resumeFlow")

const token = process.env.BOT_TOKEN

const bot = new TelegramBot(token, {
	polling: true,
})

const userData = {}

const usersFile = path.join(__dirname, "data", "users.json")

if (!fs.existsSync(usersFile)) {
	fs.writeFileSync(usersFile, JSON.stringify([]))
}

const usersDb = JSON.parse(fs.readFileSync(usersFile))

const courses = [
	"🚗 Avtomobil kuzovini bo'yoqlash operatori",
	"📊 Buxgalteriya hisobi",
	"🔧 Avtomobil yig'ish operatori",
	"⚡ Sanoat payvandchisi",
	"🛠 Texnik xizmat ko'rsatish",
	"✅ Sifat nazorati inspektori",
	"📦 Materiallarni qabul qilish operatori",
]

function getLang(chatId) {
	return userData[chatId]?.lang === "ru" ? ru : uz
}

function saveUserApplication(chatId, course) {
	usersDb.push({
		chatId,
		course,
	})

	fs.writeFileSync(usersFile, JSON.stringify(usersDb, null, 2))
}

// function hasApplied(chatId) {
// 	return usersDb.find((u) => u.chatId === chatId)
// }

bot.setMyCommands([
	{
		command: "start",
		description: "Botni ishga tushirish",
	},
])

bot.onText(/\/start/, async (msg) => {
	const chatId = msg.chat.id

	userData[chatId] = {}

	return bot.sendMessage(
		chatId,
		`👋🏻 Xush kelibsiz!

🤖 Men "ADM Academy"ning rasmiy botiman.

✨ Siz uchun quyidagi imkoniyatlar mavjud:

• ADM Academy va ta’lim yo‘nalishlari haqida ma’lumot olish;

• Mavjud yo‘nalishlar va vakansiyalar bilan tanishish;

• Resume/CV to‘ldirish va ariza yuborish;

• O‘quv va ish jarayonlari haqida ma’lumot olish.

🚀 ADM Academy — bilim, malaka va professional rivojlanish markazi!

📚 Kelajagingizni biz bilan birga quring!

🇺🇿 Tilni tanlang / 🇷🇺 Выберите язык`,
		getLanguageKeyboard(),
	)
})

bot.on("message", async (msg) => {
	const chatId = msg.chat.id
	const text = msg.text

	if (!userData[chatId]) {
		userData[chatId] = {}
	}

	const t = getLang(chatId)

	// TIL
	if (text === "🇺🇿 O'zbek") {
		userData[chatId].lang = "uz"

		return bot.sendMessage(chatId, t.welcome, getMainMenu("uz"))
	}

	if (text === "🇷🇺 Русский") {
		userData[chatId].lang = "ru"

		return bot.sendMessage(chatId, ru.welcome, getMainMenu("ru"))
	}

	// TILNI O'ZGARTIRISH
	if (text === "🌐 Tilni o'zgartirish" || text === "🌐 Изменить язык") {
		return bot.sendMessage(
			chatId,
			"🇺🇿 Tilni tanlang / 🇷🇺 Выберите язык",
			getLanguageKeyboard(),
		)
	}

	// RESTART
	if (text === "🔄 Restart") {
		userData[chatId] = {
			lang: userData[chatId]?.lang || "uz",
		}

		return bot.sendMessage(chatId, t.restart, getMainMenu())
	}

	// ORQAGA
	if (text === "⬅️ Orqaga" || text === "⬅️ Назад") {
		userData[chatId].step = null

		return bot.sendMessage(chatId, t.back, getMainMenu())
	}

	// BIZ HAQIMIZDA
	if (text === "ℹ️ Biz haqimizda" || text === "ℹ️ О нас") {
		return bot.sendMessage(chatId, t.about, getBackKeyboard())
	}

	// BOG'LANISH
	if (text === "📞 Bog'lanish" || text === "📞 Контакты") {
		return bot.sendMessage(chatId, t.contact, getBackKeyboard())
	}

	// YO'NALISHLAR
	if (text === "📚 Yo'nalishlar" || text === "📚 Направления") {
		userData[chatId].step = null
		userData[chatId].selectedCourse = null

		return bot.sendMessage(chatId, t.selectCourse, getCoursesKeyboard())
	}

	if (text === "ℹ️ Yo'nalish haqida" || text === "ℹ️ О направлении") {
		if (!userData[chatId].selectedCourse) {
			return bot.sendMessage(
				chatId,
				"Avval yo'nalish tanlang 📚",
				getCoursesKeyboard(),
			)
		}

		return bot.sendMessage(
			chatId,
			`${t.courseInfo}\n\n${userData[chatId].selectedCourse}`,
			getBackKeyboard(),
		)
	}

	// COURSE
	if (courses.includes(text)) {
		userData[chatId].selectedCourse = text

		return bot.sendMessage(
			chatId,
			`${t.selectedCourse}\n\n${text}`,
			getCourseActionsKeyboard(),
		)
	}

	// YO'NALISH HAQIDA
	if (text === "ℹ️ Yo'nalish haqida" || text === "ℹ️ О направлении") {
		return bot.sendMessage(
			chatId,
			`${t.courseInfo}\n\n${userData[chatId].selectedCourse}`,
			getBackKeyboard(),
		)
	}

	// CV
	if (text === "📝 Resume/CV to'ldirish" || text === "📝 Заполнить резюме") {
		// if (hasApplied(chatId)) {
		// 	return bot.sendMessage(chatId, t.alreadyApplied)
		// }

		userData[chatId].resume = {}
		userData[chatId].step = 0

		const q = resumeQuestions[0]

		return bot.sendMessage(
			chatId,
			`${q.label}

${q.example || ""}`,
			getBackKeyboard(),
		)
	}
	if (typeof userData[chatId]?.step === "number") {
		const currentStep = userData[chatId].step
		const question = resumeQuestions[currentStep]

		const yesNoKeys = ["children", "student", "criminal", "disabled"]

		// default value
		let answer = text

		if (yesNoKeys.includes(question.key)) {
			if (text === "❌ Yo'q" || text === "❌ Нет") {
				answer = "Yo'q"
			}

			if (text === "✅ Ha" || text === "✅ Да") {
				answer = "Ha"
			}
		}

		// save answer
		userData[chatId].resume[question.key] = answer

		// special children case
		if (question.key === "children" && answer === "Ha") {
			userData[chatId].step++
			return bot.sendMessage(
				chatId,
				"Nechta farzandingiz bor?",
				getChildrenKeyboard(),
			)
		}

		// NORMAL STEP INCREMENT (ONLY ONCE)
		userData[chatId].step++

		const nextQuestion = resumeQuestions[userData[chatId].step]

		if (!nextQuestion) {
			userData[chatId].step = "confirm"

			const data = userData[chatId].resume

			const labels = {
				name: "👤 Ism",
				surname: "👤 Familiya",
				address: "🏡 Manzil",
				phone: "📱 Telefon",
				birthDate: "📅 Tug'ilgan sana",
				gender: "👨‍💼/👩‍🦰 Jins",
				family: "🔅 Oila holati",
				children: "👶 Farzandlar",
				student: "🎓 Student",
				education: "🌐 Ma'lumot",
				uzbekLevel: "🇺🇿 O'zbek tili",
				russianLevel: "🇷🇺 Rus tili",
				experience: "💼 Tajriba",
				criminal: "⚖️ Sudlanganlik",
				salary: "💸 Maosh",
				disabled: "♿️ Nogironlik",
				source: "❓ Manba",
			}

			const reviewText = resumeQuestions
				.map((q) => {
					let value = data[q.key] || "❌ kiritilmagan"
					const label = labels[q.key] || q.label
					return `${label}: ${value}`
				})
				.join("\n")

			return bot.sendMessage(
				chatId,
				`📄 MA'LUMOTLARNI TEKSHIRING\n\n${reviewText}\n\n💼 Yo'nalish: ${userData[chatId].selectedCourse}\n\nTasdiqlaysizmi?`,
				getConfirmKeyboard(),
			)
		}

		let keyboard = getBackKeyboard()

		if (nextQuestion.key === "gender") keyboard = getGenderKeyboard()
		if (nextQuestion.key === "family") keyboard = getFamilyKeyboard()
		if (nextQuestion.key === "education") keyboard = getEducationKeyboard()
		if (nextQuestion.key === "uzbekLevel") keyboard = getUzbekLevelKeyboard()
		if (nextQuestion.key === "russianLevel")
			keyboard = getRussianLevelKeyboard()
		if (nextQuestion.key === "experience") keyboard = getExperienceKeyboard()
		if (nextQuestion.key === "salary") keyboard = getSalaryKeyboard()
		if (nextQuestion.key === "source") keyboard = getSourceKeyboard()

		if (yesNoKeys.includes(nextQuestion.key)) {
			keyboard = getYesNoKeyboard()
		}

		return bot.sendMessage(
			chatId,
			`${nextQuestion.label}\n${nextQuestion.example || ""}`,
			keyboard,
		)
	}

	// TASDIQLASH
	if (text === "✅ Tasdiqlash" || text === "✅ Подтвердить") {
		if (userData[chatId].step !== "confirm") return

		const filePath = await createResumeDocx({
			...userData[chatId].resume,
			course: userData[chatId].selectedCourse,
		})

		await bot.sendDocument(process.env.ADMIN_ID, filePath, {
			caption: "📄 Yangi Resume/CV",
		})

		saveUserApplication(chatId, userData[chatId].selectedCourse)

		userData[chatId].step = null

		return bot.sendMessage(chatId, t.success, getMainMenu())
	}
})

console.log("Bot ishga tushdi 🚀")
