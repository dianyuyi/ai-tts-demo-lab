import axios from 'axios';

// 1. Claude API (Anthropic)
export const fetchClaudeScript = async (prompt: string) => {
  const res = await axios.post('https://api.anthropic.com/v1/messages', {
    model: "claude-3-5-sonnet-20240620",
    messages: [{ role: "user", content: prompt }]
  }, { headers: { 'x-api-key': import.meta?.env['VITE_CLAUDE_KEY'] } });
  return res.data.content[0].text;
};

// 2. ChatGPT API (OpenAI)
export const fetchGPT4Script = async (prompt: string) => {
  const res = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: "gpt-4-turbo",
    messages: [{ role: "user", content: prompt }]
  }, { headers: { Authorization: `Bearer ${import.meta?.env['VITE_OPENAI_KEY']}` } });
  return res.data.choices[0].message.content;
};

// 3. Gemini API (Google)
export const fetchGeminiScript = async (prompt: string) => {
  const res = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${import.meta.env['VITE_GEMINI_KEY']}`, {
    contents: [{ parts: [{ text: prompt }] }]
  });
  return res.data.candidates[0].content.parts[0].text;
};