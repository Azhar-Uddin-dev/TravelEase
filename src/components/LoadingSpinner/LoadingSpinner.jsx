const LoadingSpinner = () => {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        {/* Spinner */}
        <div className="animate-spin motion-safe:animate-spin-slow rounded-full h-20 w-20 border-4 border-t-transparent border-blue-500 border-r-purple-500 border-b-pink-500 border-l-green-400 shadow-lg mx-auto mb-6"></div>
        
        {/* Loading text */}
        <p className="text-gray-700 dark:text-gray-300 text-lg font-semibold tracking-wide animate-pulse">
          Loading, please wait...
        </p>
      </div>
    </div>
  )
}

export default LoadingSpinner




