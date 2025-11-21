import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Page, NavigateFunction, PatientReview } from '../types';
import Logo from '../components/Logo';
import { mockReviews, mockHospitals } from '../data/mockData';
import StarRating from '../components/StarRating';

// Add a global declaration for `window.Chart` for Chart.js from CDN.
declare global {
    interface Window {
        Chart: any;
    }
}

// Chart.js component to handle rendering and cleanup
const Chart: React.FC<{ type: string; data: any; options: any; }> = ({ type, data, options }) => {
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

        chartInstanceRef.current = new window.Chart(ctx, {
            type,
            data,
            options,
        });

        // Cleanup function to destroy chart on component unmount
        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, [type, data, options]);

    return (
      <div className="relative h-full w-full">
         <canvas ref={canvasRef}></canvas>
      </div>
    );
};

const KPICard: React.FC<{ title: string; value: string | number; change?: string }> = ({ title, value, change }) => (
    <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        {change && <p className="text-sm text-green-500 mt-1">{change}</p>}
    </div>
);

const ChartContainer: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow h-80">
    <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
    {children}
  </div>
);

const AdminDashboard: React.FC<{ onNavigate: NavigateFunction; }> = ({ onNavigate }) => {
    const [view, setView] = useState<'dashboard' | 'reviews'>('dashboard');
    const [isChartJsLoaded, setChartJsLoaded] = useState(!!window.Chart);
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    
    // State for Reviews Page
    const [reviews, setReviews] = useState<PatientReview[]>(mockReviews);
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({ hospitalId: 'all', rating: 'all', searchTerm: '' });
    const ITEMS_PER_PAGE = 8;

    const filteredReviews = useMemo(() => {
        return reviews
            .filter(review => filters.hospitalId === 'all' || review.hospitalId.toString() === filters.hospitalId)
            .filter(review => filters.rating === 'all' || review.rating.toString() === filters.rating)
            .filter(review => review.comment.toLowerCase().includes(filters.searchTerm.toLowerCase()));
    }, [reviews, filters]);

    const paginatedReviews = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredReviews.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredReviews, currentPage]);
    
    const totalPages = Math.ceil(filteredReviews.length / ITEMS_PER_PAGE);

    const handleDeleteReview = (id: number) => {
        if (window.confirm('Are you sure you want to delete this review?')) {
            setReviews(prev => prev.filter(r => r.id !== id));
        }
    };
    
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

    if (!isChartJsLoaded) {
        return (
            <div className="flex h-screen bg-gray-100 items-center justify-center">
                <p className="text-lg font-semibold text-gray-600">Loading Admin Panel...</p>
            </div>
        );
    }
    
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top' as const,
            },
        },
    };
    
    // Chart Data (should be memoized in a real app)
    const kpiData = { totalReviews: reviews.length, averageRating: 4.1, facilitiesAdded: 10, reviewsThisQuarter: 432 };
    const topHospitalsData = { labels: ['St. Nicholas', 'Reddington', 'Evercare', 'Paelon', 'Lagoon'], datasets: [{ label: 'Rating', data: [4.8, 4.6, 4.9, 4.7, 4.3], backgroundColor: '#2962FF' }] };
    const reviewsOverTimeData = { labels: ['Q1', 'Q2', 'Q3', 'Q4'], datasets: [{ label: 'Reviews', data: [210, 350, 290, 395], borderColor: '#0D47A1', tension: 0.2, fill: false }] };
    const demographicsData = { labels: ['Private Insurance', 'Company Insurance', 'None'], datasets: [{ data: [400, 300, 545], backgroundColor: ['#0D47A1', '#2962FF', '#BBDEFB'], hoverOffset: 4 }] };
    
    const renderDashboard = () => (
      <>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Analytics Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <KPICard title="Total Reviews" value={kpiData.totalReviews} change="+20.1% from last month" />
            <KPICard title="Average Rating (Lagos)" value={kpiData.averageRating.toFixed(1)} change="+0.2 this quarter" />
            <KPICard title="Hospitals Tracked" value={kpiData.facilitiesAdded} />
            <KPICard title="Reviews This Quarter" value={kpiData.reviewsThisQuarter} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <div className="lg:col-span-3">
                <ChartContainer title="Top 5 Rated Hospitals"><Chart type="bar" data={topHospitalsData} options={chartOptions} /></ChartContainer>
            </div>
            <div className="lg:col-span-2">
                <ChartContainer title="Reviewer Demographics"><Chart type="pie" data={demographicsData} options={{...chartOptions, plugins: { legend: { position: 'bottom'}}}} /></ChartContainer>
            </div>
        </div>
        <ChartContainer title="Reviews Submitted Over Time"><Chart type="line" data={reviewsOverTimeData} options={chartOptions} /></ChartContainer>
      </>
    );

    const renderReviews = () => (
      <>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Reviews</h1>
        <div className="bg-white p-4 rounded-lg shadow mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input type="text" placeholder="Search feedback..." value={filters.searchTerm} onChange={(e) => { setFilters({...filters, searchTerm: e.target.value}); setCurrentPage(1); }} className="p-2 border rounded-md" />
                <select value={filters.hospitalId} onChange={(e) => { setFilters({...filters, hospitalId: e.target.value}); setCurrentPage(1); }} className="p-2 border rounded-md bg-white">
                    <option value="all">All Hospitals</option>
                    {mockHospitals.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                </select>
                <select value={filters.rating} onChange={(e) => { setFilters({...filters, rating: e.target.value}); setCurrentPage(1); }} className="p-2 border rounded-md bg-white">
                    <option value="all">All Ratings</option>
                    {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
                </select>
            </div>
        </div>
        <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50"><tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-3">Hospital</th><th className="px-6 py-3">Rating</th><th className="px-6 py-3">Feedback</th><th className="px-6 py-3">Patient</th><th className="px-6 py-3">Date</th><th className="px-6 py-3">Actions</th>
                </tr></thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedReviews.map(review => (
                        <tr key={review.id} className="text-sm text-gray-700">
                            <td className="px-6 py-4 whitespace-nowrap font-medium">{review.hospitalName}</td>
                            <td className="px-6 py-4"><StarRating rating={review.rating} size="sm" /></td>
                            <td className="px-6 py-4 max-w-sm truncate">{review.comment}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{review.patientInfo.sex}, {review.patientInfo.ageRange}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{review.date}</td>
                            <td className="px-6 py-4"><button onClick={() => handleDeleteReview(review.id)} className="text-red-500 hover:text-red-700">Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="mt-6 flex justify-between items-center">
             <span className="text-sm text-gray-600">Showing {paginatedReviews.length} of {filteredReviews.length} reviews</span>
             <div className="flex space-x-2">
                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-4 py-2 text-sm font-medium bg-white border rounded-md disabled:opacity-50">Previous</button>
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-4 py-2 text-sm font-medium bg-white border rounded-md disabled:opacity-50">Next</button>
            </div>
        </div>
      </>
    );

    const SidebarContent: React.FC = () => (
      <div className="flex flex-col h-full bg-brand-primary text-white">
        <div className="p-4 border-b border-blue-800"><Logo /></div>
        <nav className="flex-grow p-4 space-y-2">
          <button onClick={() => setView('dashboard')} className={`w-full flex items-center px-4 py-2 text-blue-100 rounded-md ${view === 'dashboard' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}>
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>Dashboard</button>
          <button onClick={() => setView('reviews')} className={`w-full flex items-center px-4 py-2 text-blue-200 rounded-md ${view === 'reviews' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}>
             <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>Reviews</button>
          <button onClick={() => onNavigate(Page.Landing)} className="w-full flex items-center px-4 py-2 text-blue-200 hover:bg-blue-700 rounded-md">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>Exit to Site</button>
        </nav>
      </div>
    );
    
    return (
        <div className="flex h-screen bg-gray-100">
            <div className="hidden lg:block lg:w-64"><SidebarContent /></div>
            {isSidebarOpen && (
              <div className="fixed inset-0 flex z-40 lg:hidden" role="dialog" aria-modal="true">
                  <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
                  <div className="relative flex-1 flex flex-col max-w-xs w-full">
                      <div className="absolute top-0 right-0 -mr-12 pt-2"><button type="button" onClick={() => setSidebarOpen(false)} className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"><span className="sr-only">Close sidebar</span><svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M6 18L18 6M6 6l12 12" /></svg></button></div>
                      <SidebarContent />
                  </div>
              </div>
            )}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex justify-between items-center p-4 bg-white border-b lg:hidden">
                  <button onClick={() => setSidebarOpen(true)}><svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
                  <Logo className="h-8 text-brand-primary"/>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-8">
                    {view === 'dashboard' ? renderDashboard() : renderReviews()}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;