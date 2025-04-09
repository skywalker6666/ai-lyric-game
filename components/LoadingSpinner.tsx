export default function LoadingSpinner() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[200px]">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 text-lg">題庫載入中，請稍候...</p>
        </div>
    );
}