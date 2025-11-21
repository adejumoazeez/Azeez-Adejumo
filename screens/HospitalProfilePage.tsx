import React from 'react';
import Header from '../components/Header';
import StarRating from '../components/StarRating';
import { Page, Hospital, PatientReview, NavigateFunction } from '../types';
import { mockReviews } from '../data/mockData';
import BackButton from '../components/BackButton';

interface HospitalProfilePageProps {
  hospital: Hospital;
  onNavigate: NavigateFunction;
}

const ScoreBreakdownItem: React.FC<{ label: string; score: number }> = ({ label, score }) => (
  <div className="flex justify-between items-center py-3 border-b">
    <span className="text-gray-600">{label}</span>
    <div className="flex items-center">
      <StarRating rating={score} size="sm" />
      <span className="ml-2 font-semibold text-gray-700">{score.toFixed(1)}</span>
    </div>
  </div>
);

const ReviewCard: React.FC<{ review: PatientReview }> = ({ review }) => (
    <div className="bg-white p-4 rounded-lg border">
        <div className="flex items-center mb-2">
            <StarRating rating={review.rating} size="sm" />
            <span className="ml-auto text-sm text-gray-500">{review.date}</span>
        </div>
        <p className="text-gray-700">{review.comment}</p>
    </div>
);

const HospitalProfilePage: React.FC<HospitalProfilePageProps> = ({ hospital, onNavigate }) => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header onNavigate={onNavigate} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <BackButton className="mb-6" />
        {/* Header Section */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-brand-primary">{hospital.name}</h1>
          <p className="text-gray-500 mt-2">{hospital.address}</p>
          <div className="flex space-x-4 mt-2 text-sm text-gray-600">
            <span>📞 {hospital.contact.phone}</span>
            <span>🌐 {hospital.contact.website}</span>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center">
              <span className="text-4xl font-bold text-gray-800">{hospital.overallScore.toFixed(1)}</span>
              <div className="ml-4">
                <StarRating rating={hospital.overallScore} size="md" />
                <p className="text-gray-500 text-sm">Based on {hospital.reviewCount} reviews</p>
              </div>
            </div>
            <button 
                onClick={() => onNavigate(Page.ReviewFlow, hospital)}
                className="w-full sm:w-auto bg-brand-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-accent-hover transition-colors shadow-md">
                Leave a Review
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Score Breakdown */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Score Breakdown</h2>
            <div className="space-y-2">
                <ScoreBreakdownItem label="Doctor Communication" score={hospital.scoreBreakdown.doctorCommunication} />
                <ScoreBreakdownItem label="Cleanliness" score={hospital.scoreBreakdown.cleanliness} />
                <ScoreBreakdownItem label="Wait Time" score={hospital.scoreBreakdown.waitTime} />
                <ScoreBreakdownItem label="Affordability" score={hospital.scoreBreakdown.affordability} />
            </div>
          </div>

          {/* Right Column: Patient Reviews */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Patient Reviews</h2>
            <div className="space-y-6">
                {mockReviews.map(review => <ReviewCard key={review.id} review={review} />)}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HospitalProfilePage;
