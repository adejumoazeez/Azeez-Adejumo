import React, { useState, useMemo, useEffect, useRef } from 'react';
import { mockHospitals } from '../data/mockData';
import StarRating from './StarRating';

// Add a global declaration for `window.Chart` for Chart.js from CDN.
declare global {
    interface Window {
        Chart: any;
    }
}

type MetricKey = 'overallScore' | 'doctorCommunication' | 'cleanliness' | 'waitTime' | 'affordability';
type ViewType = 'top' | 'worst';
type ActiveTab = 'stars' | 'chart';

const metrics: { key: MetricKey; label: string }[] = [
  { key: 'overallScore', label: 'Overall Score' },
  { key: 'doctorCommunication', label: 'Doctor Communication' },
  { key: 'cleanliness', label: 'Cleanliness' },
  { key: 'waitTime', label: 'Wait Time' },
  { key: 'affordability', label: 'Affordability' },
];

const ChartView: React.FC<{ data: { name: string; score: number }[], view: ViewType }> = ({ data, view }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const chartInstanceRef = useRef<any | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        // Destroy previous chart instance if it exists
        if (chartInstanceRef.current) {
            chartInstanceRef.current.destroy();
        }

        const chartData = {
            labels: data.map(h => h.name),
            datasets: [
                {
                    label: 'Score',
                    data: data.map(h => h.score),
                    backgroundColor: view === 'top' ? 'rgba(41, 98, 255, 0.8)' : 'rgba(239, 68, 68, 0.8)',
                    borderColor: view === 'top' ? '#2962FF' : '#EF4444',
                    borderWidth: 1,
                },
            ],
        };

        const chartOptions = {
            indexAxis: 'y' as const,
            elements: {
                bar: {
                    borderRadius: 4,
                },
            },
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true,
                    max: 5,
                    grid: {
                        display: true,
                    },
                },
                y: {
                    grid: {
                        display: false,
                    },
                },
            },
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    callbacks: {
                        label: (context: any) => `Score: ${context.raw.toFixed(1)}`,
                    },
                },
            },
        };

        chartInstanceRef.current = new window.Chart(ctx, {
            type: 'bar',
            data: chartData,
            options: chartOptions,
        });

        // Cleanup function
        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, [data, view]);


    return (
        <div className="relative h-96 w-full">
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}

const HospitalPerformanceAnalytics: React.FC = () => {
  const [view, setView] = useState<ViewType>('top');
  const [metric, setMetric] = useState<MetricKey>('overallScore');
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<ActiveTab>('stars');
  const [isChartJsLoaded, setChartJsLoaded] = useState(!!window.Chart);

  useEffect(() => {
    if (isChartJsLoaded) return;
    const intervalId = setInterval(() => {
      if (window.Chart) {
        setChartJsLoaded(true);
        clearInterval(intervalId);
      }
    }, 100);
    return () => clearInterval(intervalId);
  }, [isChartJsLoaded]);
  
  const availableAreas = useMemo(() => {
    const areas = new Set(mockHospitals.map(h => h.area));
    return ['all', ...Array.from(areas)];
  }, []);
  
  const rankedHospitals = useMemo(() => {
    const filteredHospitals = selectedArea === 'all' 
      ? mockHospitals 
      : mockHospitals.filter(h => h.area === selectedArea);

    const sortedHospitals = [...filteredHospitals].sort((a, b) => {
      const scoreA = metric === 'overallScore' ? a.overallScore : a.scoreBreakdown[metric as Exclude<MetricKey, 'overallScore'>];
      const scoreB = metric === 'overallScore' ? b.overallScore : b.scoreBreakdown[metric as Exclude<MetricKey, 'overallScore'>];
      return view === 'top' ? scoreB - scoreA : scoreA - scoreB;
    });

    return sortedHospitals.slice(0, 10).map(h => ({
      name: h.name,
      score: metric === 'overallScore' ? h.overallScore : h.scoreBreakdown[metric as Exclude<MetricKey, 'overallScore'>],
    }));

  }, [view, metric, selectedArea]);

  const renderContent = () => {
    if (activeTab === 'stars') {
      return (
        <ol className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3">
            {rankedHospitals.map((hospital, index) => {
                const rankColor = view === 'top' ? 'text-brand-primary' : 'text-red-600';
                return (
                    <li key={`${hospital.name}-${index}`} className="bg-gray-50 p-3 rounded-lg flex items-center space-x-4 transition-all hover:bg-gray-100">
                        <span className={`text-lg font-bold ${rankColor} w-8 text-center shrink-0`}>{index + 1}.</span>
                        <p className="font-semibold text-gray-800 text-base flex-1 truncate">{hospital.name}</p>
                        <div className="flex items-center space-x-2 shrink-0">
                            <StarRating rating={hospital.score} size="sm" />
                            <span className="text-sm font-bold text-gray-700 w-10 text-right">{hospital.score.toFixed(1)}</span>
                        </div>
                    </li>
                );
            })}
        </ol>
      );
    }

    if (activeTab === 'chart') {
      if (!isChartJsLoaded) {
        return <div className="text-center py-10 text-gray-500">Loading interactive chart...</div>;
      }
      return <ChartView data={rankedHospitals} view={view} />;
    }
    return null;
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">Lagos Healthcare Insights</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Discover top-performing hospitals and areas for improvement based on real patient reviews.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex bg-gray-200 rounded-full p-1">
              <button
                onClick={() => setView('top')}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${view === 'top' ? 'bg-brand-primary text-white shadow' : 'text-gray-600'}`}
              >
                Top Rated
              </button>
              <button
                onClick={() => setView('worst')}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${view === 'worst' ? 'bg-red-500 text-white shadow' : 'text-gray-600'}`}
              >
                Needs Improvement
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                id="area-select"
                aria-label="Filter by area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="block w-full sm:w-auto p-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"
              >
                <option value="all">All Areas</option>
                {availableAreas.filter(a => a !== 'all').map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
              
              <select
                id="metric-select"
                aria-label="Filter by metric"
                value={metric}
                onChange={(e) => setMetric(e.target.value as MetricKey)}
                className="block w-full sm:w-auto p-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"
              >
                {metrics.map(m => (
                  <option key={m.key} value={m.key}>{m.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-b border-gray-200 mb-4">
             <div className="flex space-x-2">
                <button onClick={() => setActiveTab('stars')} className={`px-4 py-2 font-medium text-sm rounded-t-lg ${activeTab === 'stars' ? 'bg-gray-100 border-gray-200 border-t border-x text-brand-primary' : 'text-gray-500 hover:text-gray-700'}`}>
                    Star Ratings
                </button>
                 <button onClick={() => setActiveTab('chart')} className={`px-4 py-2 font-medium text-sm rounded-t-lg ${activeTab === 'chart' ? 'bg-gray-100 border-gray-200 border-t border-x text-brand-primary' : 'text-gray-500 hover:text-gray-700'}`}>
                    Chart View
                </button>
             </div>
          </div>
          
          <div className="mt-6">
            {rankedHospitals.length > 0 ? (
                renderContent()
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-500">No hospitals match the current filters.</p>
                </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default HospitalPerformanceAnalytics;