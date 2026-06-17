import mongoose from 'mongoose';

const captionSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  mood: { type: String, required: true },
  platform: { type: String, required: true },
  captions: [
    {
      text: { type: String, required: true },
      variation: { type: Number, required: true },
    },
  ],
  hashtags: [{ type: String }],
  mediaUrl: { type: String }, // Stores ImageKit URL or Base64 fallback
  createdAt: { type: Date, default: Date.now }
});
const captionModel = mongoose.models.caption || mongoose.model('caption',captionSchema)
export default captionModel;
