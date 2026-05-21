function getMainMenu(lang = "uz") {
	return {
		reply_markup: {
			keyboard: [
				["📚 Yo'nalishlar"],
				["ℹ️ Biz haqimizda"],
				["📞 Bog'lanish"],
				["🌐 Tilni o'zgartirish"],
				["🔄 Restart"],
			],
			resize_keyboard: true,
		},
	}
}

function getBackKeyboard() {
	return {
		reply_markup: {
			keyboard: [["⬅️ Orqaga"]],
			resize_keyboard: true,
		},
	}
}

function getCoursesKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["🚗 Avtomobil kuzovini bo'yoqlash operatori"],
				["📊 Buxgalteriya hisobi"],
				["🔧 Avtomobil yig'ish operatori"],
				["⚡ Sanoat payvandchisi"],
				["🛠 Texnik xizmat ko'rsatish"],
				["✅ Sifat nazorati inspektori"],
				["📦 Materiallarni qabul qilish operatori"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getCourseActionsKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["ℹ️ Yo'nalish haqida"],
				["📝 Resume/CV to'ldirish"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getLanguageKeyboard() {
	return {
		reply_markup: {
			keyboard: [["🇺🇿 O'zbek", "🇷🇺 Русский"]],
			resize_keyboard: true,
		},
	}
}

function getGenderKeyboard() {
	return {
		reply_markup: {
			keyboard: [["Erkak", "Ayol"]],
			resize_keyboard: true,
		},
	}
}
function getFamilyKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Uylangan / Turmush qurgan"],
				["Uylanmagan / Turmush qurmagan"],
				["Beva / Beva ayol"],
				["Ajrashgan"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}
function getEducationKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["O'rta"],
				["O'rta-maxsus"],
				["Oliy"],
				["Tugallanmagan oliy"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}
function getUzbekLevelKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Boshlang'ich"],
				["O'rtacha (tushunaman)"],
				["Yaxshi"],
				["Erkin gaplasha olaman"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getRussianLevelKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Начальный"],
				["Средний (понимаю)"],
				["Хороший"],
				["Свободно говорю"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}
function getExperienceKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Yo'q"],
				["1 yildan kam"],
				["1-3 yil"],
				["3-5 yil"],
				["5+ yil"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getSalaryKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["3-5 mln"],
				["5-8 mln"],
				["8-12 mln"],
				["12+ mln"],
				["Kelishiladi"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getDisabledDetailKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Yengil (1-guruh)"],
				["O‘rtacha (2-guruh)"],
				["Og‘ir (3-guruh)"],
				["Doimiy yordam kerak"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getCriminalDetailKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Oldin sudlangan"],
				["Jarima bo‘lgan"],
				["Shartli hukm"],
				["Yopilgan ish"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getStudentDetailKeyboard() {
	return {
		reply_markup: {
			keyboard: [
				["Kunduzgi"],
				["Sirtqi"],
				["Kechki"],
				["Online"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

function getChildrenKeyboard() {
	return {
		reply_markup: {
			keyboard: [["1 ta"], ["2 ta"], ["3 ta"], ["4+"], ["⬅️ Orqaga"]],
			resize_keyboard: true,
		},
	}
}
function getYesNoKeyboard() {
	return {
		reply_markup: {
			keyboard: [["✅ Ha"], ["❌ Yo'q"], ["⬅️ Orqaga"]],
			resize_keyboard: true,
		},
	}
}

function getConfirmKeyboard() {
	return {
		reply_markup: {
			keyboard: [["✅ Tasdiqlash"], ["⬅️ Orqaga"]],
			resize_keyboard: true,
		},
	}
}
const getSourceKeyboard = () => {
	return {
		reply_markup: {
			keyboard: [
				["📢 Telegram"],
				["📱 Instagram"],
				["🌐 Sayt"],
				["👨‍💼 Do'stlar orqali"],
				["🏢 Ishxona"],
				["📄 Boshqa"],
				["⬅️ Orqaga"],
			],
			resize_keyboard: true,
		},
	}
}

module.exports = {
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
}
