const LoadingScreen = () => (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center text-center">
        <div>
            <div className="animate-spin border-b-2 rounded-full h-12 w-12 border-slate-700 mx-auto mb-4"></div>
            <p className="text-slate-600 font-medium">Loading Portal...</p>
        </div>
    </div>
);

export default LoadingScreen;