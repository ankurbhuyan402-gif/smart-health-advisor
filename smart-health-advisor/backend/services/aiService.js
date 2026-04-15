import fs from 'fs';
import OpenAI from 'openai';

let openai;

export const initializeOpenAI = () => {
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  } else {
    console.warn("OPENAI_API_KEY is not set. AI Features will mock data.");
  }
};

const getSystemPrompt = (healthProfile) => {
  let profileContext = '';
  if (healthProfile) {
    profileContext = `The user has the following health profile: Weight: ${healthProfile.weight}kg, Height: ${healthProfile.height}cm, BP: ${healthProfile.bloodPressure}, Sugar: ${healthProfile.sugarLevel}, Diseases: ${healthProfile.diseases?.join(', ') || 'None'}, Activity Level: ${healthProfile.activityLevel}.`;
  }

  return `You are a professional dietitian and food analyzer API.
${profileContext}
Analyze the food provided to you. Return a JSON object EXACTLY in this format, with no markdown formatting around it:
{
  "foodName": "Name of the food",
  "calories": 100,
  "protein": 5,
  "carbs": 20,
  "fats": 2,
  "benefits": ["benefit 1", "benefit 2"],
  "risks": ["risk 1 (specifically tailored to user health profile)", "risk 2"],
  "recommendedQuantity": "1 plate or 200g (tailor to user if possible)",
  "bestTimeToConsume": "Morning/Afternoon/Night"
}`;
};

export const analyzeFoodWithAI = async (text, imagePath, healthProfile) => {
  if (!openai) {
    console.warn("Using mocked AI response!");
    return {
      foodName: text || "Mocked Food",
      calories: 250,
      protein: 10,
      carbs: 30,
      fats: 8,
      benefits: ["Provides energy", "Good taste"],
      risks: ["High in sugar (Warning due to your profile)"],
      recommendedQuantity: "100g",
      bestTimeToConsume: "Morning"
    };
  }

  try {
    let messages = [
      { role: "system", content: getSystemPrompt(healthProfile) }
    ];

    if (imagePath) {
      // If there's an image, we need to convert it to base64
      const base64Image = fs.readFileSync(imagePath, { encoding: 'base64' });
      const extension = imagePath.split('.').pop();
      messages.push({
        role: "user",
        content: [
          { type: "text", text: text || "What food is this and what is its nutritional value?" },
          { type: "image_url", image_url: { url: `data:image/${extension};base64,${base64Image}` } }
        ]
      });
    } else {
      messages.push({
        role: "user",
        content: text
      });
    }

    const response = await openai.chat.completions.create({
      model: imagePath ? "gpt-4o" : "gpt-4o-mini",
      messages: messages,
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content);
    return result;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error('Failed to analyze food via AI');
  }
};
