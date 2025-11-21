import React from 'react';
import { Hospital } from '../types';
import StarRating from './StarRating';

interface HospitalCardProps {
  hospital: Hospital;
  onClick: () => void;
}

const HospitalCard: React.FC<HospitalCardProps> = ({ hospital, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer border border-gray-200"
    >
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 truncate">{hospital.name}</h3>
        <p className="text-gray-500 mt-1 text-sm">{hospital.address}</p>
        <div className="flex items-center mt-4">
          <StarRating rating={hospital.overallScore} />
          <span className="text-brand-primary font-bold ml-2">{hospital.overallScore.toFixed(1)}/5</span>
          <span className="text-gray-400 ml-3 text-sm">({hospital.reviewCount} reviews)</span>
        </div>
      </div>
    </div>
  );
};

export default HospitalCard;
