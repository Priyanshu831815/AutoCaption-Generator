import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Loader2, Upload } from 'lucide-react';

 const Home = ()=> {
  const [formData, setFormData] = useState({ topic: '', mood: 'Casual', platform: 'Instagram', length: 'Short' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = new FormData();
    data.append('topic', formData.topic);
    data.append('mood', formData.mood);
    data.append('platform', formData.platform);
    data.append('length', formData.length);
    if (file) data.append('media', file);

    try {
      const response = await axios.post('http://localhost:3000/api/generate-caption', data);
      navigate('/results', { state: { result: response.data.data } });
    } catch (error) {
      console.error(error);
      alert("Error generating caption. Please check server connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
      <h1 className="text-3xl font-bold mb-6 text-center">New Caption</h1>
      <form onSubmit={handleGenerate} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2">What is your post about?</label>
          <input required type="text" placeholder="e.g., Started learning MERN Stack..."
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setFormData({ ...formData, topic: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Platform</label>
            <select className="w-full p-3 rounded-lg border border-gray-300" onChange={(e) => setFormData({ ...formData, platform: e.target.value })}>
              {['Instagram', 'LinkedIn', 'Twitter/X', 'Facebook'].map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Mood</label>
            <select className="w-full p-3 rounded-lg border border-gray-300" onChange={(e) => setFormData({ ...formData, mood: e.target.value })}>
              {['Motivational', 'Professional', 'Funny', 'Casual', 'Inspirational', 'Travel', 'Fitness'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Length</label>
            <select className="w-full p-3 rounded-lg border border-gray-300" onChange={(e) => setFormData({ ...formData, length: e.target.value })}>
              {['Short', 'Medium', 'Long'].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Upload Media (Optional)</label>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-gray-50 border-gray-300">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-8 h-8 mb-2 text-gray-500" />
                <p className="text-sm text-gray-500">{file ? file.name : "Click to upload image or video"}</p>
              </div>
              <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => setFile(e.target.files[0])} />
            </label>
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex justify-center items-center transition-all disabled:opacity-70">
          {loading ? <Loader2 className="animate-spin mr-2" /> : "Generate Captions"}
        </button>
      </form>
    </motion.div>
  );
}

export default Home