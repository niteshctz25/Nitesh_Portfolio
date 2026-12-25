import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, FolderOpen } from 'lucide-react';
import certificatesData from '../data/certificates.json';
import CertificateCard from './certificate/CertificateCard';

const CertificateCategory = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [categoryData, setCategoryData] = useState(null);

  useEffect(() => {
    if (category && Object.prototype.hasOwnProperty.call(certificatesData, category)) {
      setCategoryData(certificatesData[category]);
    } else {
      setCategoryData(null);
    }
  }, [category]);

  const openExternalUrl = (url) => {
    if (typeof url === 'string' && url.startsWith('https://')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  if (!categoryData) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-medium text-[#0f172a] mb-4">Category not found</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-medium transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] py-20 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0f172a] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </button>

          <h1 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#0f172a] mb-3">
            {categoryData.title}
          </h1>
          <p className="text-[#475569] text-lg mb-7 max-w-2xl">
            {categoryData.description}
          </p>

          <button
            onClick={() => openExternalUrl(categoryData.folderUrl)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-medium transition-colors shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)]"
          >
            <FolderOpen className="w-4 h-4" />
            View All in Google Drive
          </button>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categoryData.certificates.map((cert, index) => (
            <CertificateCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>

        {categoryData.certificates.length === 0 && (
          <div className="text-center py-20">
            <Award className="w-14 h-14 text-[#0f172a]/25 mx-auto mb-4" />
            <p className="text-[#475569] text-lg">No certificates available yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificateCategory;
