import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const Results = ()=> {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!result) return <div className="text-center mt-10">No data found. Go back.</div>;

  const handleCopy = (text, hashtags, index) => {
    const fullText = `${text}\n\n${hashtags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto space-y-6">
      <button onClick={() => navigate('/')} className="flex items-center text-blue-600 hover:text-blue-800 font-medium mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" /> Generate Another
      </button>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6">
        {result.mediaUrl && (
          <img src={result.mediaUrl} alt="Uploaded Media" className="w-full md:w-1/3 h-48 object-cover rounded-xl" />
        )}
        <div>
          <h2 className="text-xl font-bold mb-2">Topic: {result.topic}</h2>
          <div className="flex gap-2 text-sm text-gray-500">
            <span className="bg-gray-100 px-3 py-1 rounded-full">{result.platform}</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">{result.mood}</span>
          </div>
          <div className="mt-4 text-blue-600 font-medium break-words">
            {result.hashtags.join(' ')}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {result.captions.map((caption, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group">
            <p className="text-gray-800 whitespace-pre-wrap pr-12">{caption.text}</p>
            <button 
              onClick={() => handleCopy(caption.text, result.hashtags, index)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-blue-600 bg-gray-50 rounded-lg transition-colors"
            >
              {copiedIndex === index ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}


export default Results