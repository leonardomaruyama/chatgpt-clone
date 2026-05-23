// import OpenAI from "openai";
// const client = new OpenAI();
// const response = await client.responses.create({
//     model: "gpt-5.5",
//     input: "Write a one-sentence bedtime story about a unicorn."
// });

// console.log(response.output_text);

const OpenAI = require("openai");

module.exports = class OpenAIConfig {

    static configuration() {

        return new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

    }

    static textCompletion(prompt) {

        return {
            model: "gpt-5-mini",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        };

    }

}