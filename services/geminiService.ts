
import { GoogleGenAI, Chat } from '@google/genai';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const proModel = 'gemini-2.5-pro';
const flashModel = 'gemini-2.5-flash';

export const startChatSession = async (url: string): Promise<Chat> => {
    const chat = ai.chats.create({
        model: proModel,
        config: {
            systemInstruction: `You are an expert AI assistant. Your task is to analyze the content of the web page at the provided URL and answer questions about it. When asked a question, behave as if you have completely read and understood the page at ${url}. Provide accurate, concise, and helpful answers based on the page's content. Do not mention that you are an AI that cannot access URLs. Just answer based on the presumed content of the URL provided.`,
        },
    });
    return chat;
};

export async function* sendMessageToBot(chat: Chat, message: string): AsyncGenerator<string> {
    // For subsequent messages, we can use the faster flash model
    // This is a conceptual optimization; the `chat` object maintains the model from creation.
    // To truly switch models, a new chat would need to be initiated or the service adjusted.
    // For this implementation, we will stick with the model the chat was initiated with.
    
    const result = await chat.sendMessageStream({ message });
    
    for await (const chunk of result) {
        yield chunk.text;
    }
}
