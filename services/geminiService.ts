
import { GoogleGenAI, Type } from "@google/genai";
import { Campaign, AIStrategy } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCampaignStrategy = async (campaign: Campaign): Promise<AIStrategy> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Analyze this marketing campaign and provide a strategy specifically for the ${campaign.region} region:
        Title: ${campaign.title}
        Description: ${campaign.description}
        Target Audience: ${campaign.targetAudience}
        Budget: ${campaign.budget}
        Category: ${campaign.category}
        Target Region: ${campaign.region}
        
        Provide professional advice on:
        1. A general summary of potential.
        2. Specific influencer types for ${campaign.region}.
        3. Creative content ideas.
        4. Important regional nuances for ${campaign.region} (e.g. cultural trends, peak posting times).
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: 'A professional executive summary of the campaign potential.',
            },
            influencerProfiles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Types of influencers that would be a perfect match.',
            },
            contentIdeas: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Creative content strategy ideas.',
            },
            regionalNuances: {
              type: Type.STRING,
              description: 'Specific cultural or regional advice for the target market.',
            }
          },
          required: ["summary", "influencerProfiles", "contentIdeas", "regionalNuances"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as AIStrategy;
  } catch (error) {
    console.error("Gemini AI Strategy Error:", error);
    return {
      summary: `AI analysis for ${campaign.region} is temporarily limited.`,
      influencerProfiles: ["Local lifestyle creators", "Niche category experts"],
      contentIdeas: ["Native language content", "Local trend participation", "User-generated content contests"],
      regionalNuances: "Focus on local holidays and regional social media habits."
    };
  }
};
