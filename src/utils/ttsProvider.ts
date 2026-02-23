export const generateSpeech = async (text: string = "", voice = "alloy") => {
  const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${import.meta.env["VITE_OPENAI_KEY"]}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: "tts-1", input: text, voice }),
  });
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
