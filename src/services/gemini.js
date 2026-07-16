import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the API with an environment variable if available
// For the demo, we'll gracefully fallback to mocked responses if no key is present.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null;

if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

// Simulated latency for mock responses
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock responses based on keywords for demonstration without API Key
const mockFanResponses = [
  { keywords: ["food", "eat", "hungry"], response: "There are several dining options near your section. For quick bites, the 'Goal Post Grill' is 2 minutes away. For vegan options, try 'Green Pitch' near Gate C." },
  { keywords: ["bathroom", "restroom", "toilet"], response: "The nearest restrooms are located straight down the hall, to your left just past the merchandise stand. They are fully accessible." },
  { keywords: ["transport", "train", "bus", "leave"], response: "After the match, the Metro Line 3 will have express trains running every 5 minutes. The nearest exit for the Metro is Gate South. Expected queue time is 15 minutes." },
  { keywords: ["translate", "spanish"], response: "¡Hola! ¿En qué puedo ayudarte hoy en el estadio? (Hello! How can I help you at the stadium today?)" },
  { keywords: ["wheelchair", "accessible"], response: "Wheelchair accessible seating is located on the lower concourse, blocks A1 to A5. Elevators are available at every major gate." }
];

export const generateFanResponse = async (prompt) => {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const systemInstruction = "You are the FIFA 2026 Stadium Genie, a helpful, friendly, and concise assistant for fans at the stadium. Answer questions about navigation, food, transport, and general info.";
      const result = await model.generateContent(`${systemInstruction}\n\nFan asks: ${prompt}`);
      return result.response.text();
    } catch (error) {
      console.error("GenAI Error, falling back to mock:", error);
    }
  }

  // Graceful Mock Fallback
  await delay(1200); // Simulate network latency
  const lowerPrompt = prompt.toLowerCase();
  
  for (const mock of mockFanResponses) {
    if (mock.keywords.some(keyword => lowerPrompt.includes(keyword))) {
      return mock.response;
    }
  }
  
  return "I'm the Stadium Genie! I can help you find food, restrooms, the best transport options, or translate phrases. How can I assist you today?";
};

// Staff Mock Data
export const generateStaffInsights = async (stadiumData) => {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `Analyze this stadium data and provide 3 concise operational insights/alerts: ${JSON.stringify(stadiumData)}`;
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
       console.error("GenAI Error, falling back to mock:", error);
    }
  }

  await delay(1500);
  return `Insight 1: High crowd density detected at Gate North. Consider opening overflow turnstiles.
Insight 2: Concession Stand B is running low on water bottles. Dispatch resupply team.
Insight 3: Metro Line 3 reported a 5-minute delay; expect slight congestion at the South Exit post-match.`;
};
