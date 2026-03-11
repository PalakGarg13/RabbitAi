const axios = require("axios");

exports.generateSummary = async (data) => {

const prompt = `
Analyze this sales dataset and give a short executive summary.

${JSON.stringify(data).slice(0,2000)}
`;

try {

const response = await axios.post(
"https://api.groq.com/openai/v1/chat/completions",
{
model: "llama3-8b-8192",
messages: [
{
role: "user",
content: prompt
}
]
},
{
headers: {
"Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
"Content-Type": "application/json"
}
}
);

return response.data.choices[0].message.content;

} catch(error) {

console.error("Groq API error:", error.response?.data || error.message);
throw error;

}

};