const inputPrompt = require("../models/input-prompt")
const openai = require("../config/openai");

module.exports = {

    async sendText(req, res) {
        const client = openai.configuration();
        const inputModel = new inputPrompt(req.body);

        try {
            const response = await client.chat.completions.create(
                openai.textCompletion(
                    "me de nomes de artigos sobre Node.js"
                )
            );

            return res.status(200).json({
                success: true,
                data: response.choices[0].message.content
            });

        } catch (error) {

            console.error(error);

            return res.status(400).json({
                success: false,
                error: error.message || "There was an issue on server"
            });

        }

    }

};