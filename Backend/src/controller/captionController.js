import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import ImageKit from 'imagekit';
import Caption from '../model/Caption.model.js'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Initialize ImageKit conditionally
let imagekit = null;
if (process.env.IMAGEKIT_PUBLIC_KEY && process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_URL_ENDPOINT) {
  imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
  });
}

const responseSchema = z.object({
  captions: z.array(
    z.object({
      text: z.string(),
      variation: z.number()
    })
  ).length(3),
  hashtags: z.array(z.string())
});

export const generateCaption = async (req, res) => {
  try {
    const { topic, mood, platform, length } = req.body;
    let contents = [
      `Generate social media captions for ${platform}. Topic: ${topic}. Mood: ${mood}. Length: ${length}. Return exactly 3 variations and relevant hashtags.`
    ];

    let uploadedMediaUrl = null;

    if (req.file) {
      const base64Data = req.file.buffer.toString("base64");
      
      // Send to Gemini
      contents.push("Analyze the attached media to incorporate relevant details into the captions.");
      contents.push({
        inlineData: { data: base64Data, mimeType: req.file.mimetype }
      });

      // Upload to ImageKit (or fallback to base64 string)
      if (imagekit) {
        try {
          const imageKitResponse = await imagekit.upload({
            file: base64Data,
            fileName: req.file.originalname,
            folder: "/ai_caption_generator",
          });
          uploadedMediaUrl = imageKitResponse.url;
        } catch (ikError) {
          console.warn("ImageKit failed, using data URI fallback");
          uploadedMediaUrl = `data:${req.file.mimetype};base64,${base64Data}`;
        }
      } else {
        uploadedMediaUrl = `data:${req.file.mimetype};base64,${base64Data}`;
      }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', 
      contents: contents,
      config: {
        responseMimeType: 'application/json',
        responseSchema: zodToJsonSchema(responseSchema),
      }
    });

    const aiData = JSON.parse(response.text);

    const newRecord = new Caption({
      topic, mood, platform,
      captions: aiData.captions, 
      hashtags: aiData.hashtags,
      mediaUrl: uploadedMediaUrl
    });
    
    await newRecord.save();
    res.status(200).json({ success: true, data: newRecord });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ success: false, message: "Failed to generate caption." });
  }
};

 export const getHistory = async (req, res) => {
  try {
    const history = await Caption.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch history." });
  }
};

 export const deleteHistory = async (req, res) => {
  try {
    await Caption.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete record." });
  }
};

