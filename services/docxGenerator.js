const fs = require("fs")
const path = require("path")

const { Document, Packer, Paragraph, TextRun } = require("docx")

async function createResumeDocx(data) {
	const doc = new Document({
		sections: [
			{
				children: [
					new Paragraph({
						children: [
							new TextRun({
								text: "ADM Academy Resume",
								bold: true,
								size: 32,
							}),
						],
					}),

					...Object.entries(data).map(
						([key, value]) =>
							new Paragraph({
								children: [
									new TextRun({
										text: `${key}: ${value}`,
									}),
								],
							}),
					),
				],
			},
		],
	})

	const buffer = await Packer.toBuffer(doc)

	const fileName = `resume-${Date.now()}.docx`

	const filePath = path.join(__dirname, "..", "uploads", fileName)

	fs.writeFileSync(filePath, buffer)

	return filePath
}

module.exports = {
	createResumeDocx,
}
