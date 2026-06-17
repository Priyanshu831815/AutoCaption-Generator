import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Trash2, Loader2 } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get('http://localhost:3000/api/history');
      setHistory(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/history/${id}`);
      setHistory(history.filter(item => item._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400" /></div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Your Caption History</h1>
      {history.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400">No captions generated yet.</p>
      ) : (
        <div className="grid gap-6">
          {history.map((item) => (
            <motion.div key={item._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-6">
              {item.mediaUrl && (
                 <img src={item.mediaUrl} alt="Media" className="w-full md:w-32 h-32 object-cover rounded-xl shrink-0" />
              )}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.topic}</h3>
                  <button onClick={() => handleDelete(item._id)} className="text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md text-gray-800 dark:text-gray-200">{item.platform}</span>
                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md text-gray-800 dark:text-gray-200">{item.mood}</span>
                  <span className="text-gray-400 dark:text-gray-500 py-1">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">{item.captions[0]?.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;