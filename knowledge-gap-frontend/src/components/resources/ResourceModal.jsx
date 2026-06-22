export default function ResourceModal({ resource, onClose }) {
  if (!resource) return null;

  // Smart URL converter to handle standard YouTube links and make them embeddable
  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch?v=')) {
      // Handles standard links: https://www.youtube.com/watch?v=dQw4w9WgXcQ
      const videoId = url.split('v=')[1].split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes('youtu.be/')) {
      // Handles share links: https://youtu.be/dQw4w9WgXcQ
      const videoId = url.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    // If it's already an embed link, a PDF, or an MP4, just return the raw URL
    return url; 
  };

  const isVideo = resource.type === 'Video Lesson' || resource.type === 'Video';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Background overlay */}
      <div 
        className="fixed inset-0 bg-gray-900 bg-opacity-80 transition-opacity backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal panel */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all w-full max-w-5xl">
          
          {/* Header */}
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider mb-1">
                {resource.type}
              </span>
              <h3 className="text-xl font-bold text-gray-900">{resource.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-red-500 focus:outline-none transition"
              title="Close Resource"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content Area (Actual Video/PDF Embed) */}
          <div className="bg-black relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 Aspect Ratio */ }}>
            <iframe
              src={getEmbedUrl(resource.url)}
              title={resource.title}
              className="absolute top-0 left-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
            <p className="text-sm text-gray-600">{resource.description}</p>
            <div className="flex space-x-3 w-full sm:w-auto">
              {/* Optional: Provide a direct link to open in a new tab if the embed fails */}
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition"
              >
                Open in New Tab
                <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <button
                onClick={onClose}
                className="w-full sm:w-auto inline-flex justify-center rounded-lg border border-transparent bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition"
              >
                Close Window
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}