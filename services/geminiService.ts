
import { GoogleGenAI } from "@google/genai";
import type { GenerateImagesResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateDreamImages(prompt: string): Promise<string[]> {
  try {
    const response: GenerateImagesResponse = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `A surreal, dream-like, artistic interpretation of the following: "${prompt}". High quality, ethereal, vibrant colors.`,
      config: {
        numberOfImages: 4,
        outputMimeType: 'image/png',
        aspectRatio: '1:1',
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("Image generation returned no results.");
    }
    
    return response.generatedImages.map(img => img.image.imageBytes);

  } catch (error) {
    console.error("Error generating images with Gemini:", error);
    throw new Error("Failed to generate images. Please try again later.");
  }
}
