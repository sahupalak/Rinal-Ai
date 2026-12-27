
async function run(prompt) {
  try {
const response = await fetch("https://rinal-ai.onrender.com/api/chat", {
        method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI response failed");
    }

    return data.reply;
  } catch (error) {
    console.error("AI Error:", error);
    throw error;
  }
}

export default run;
