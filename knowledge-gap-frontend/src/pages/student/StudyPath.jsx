import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAssessment } from '../../store/AssessmentContext';
import ResourceModal from '../../components/resources/ResourceModal';

export default function StudyPath() {
  const { studentData } = useAssessment();
  const [selectedResource, setSelectedResource] = useState(null);

  const recommendedResources = studentData.recommendations || [];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex items-center justify-between bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Your Curated Study Path</h1>
            <p className="text-sm text-gray-500 mt-1">
              These resources have been dynamically matched to your specific cognitive gaps.
            </p>
          </div>
          <Link 
            to="/student/dashboard" 
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm"
          >
            &larr; Back to Dashboard
          </Link>
        </div>

        {/* Resources List */}
        {recommendedResources.length > 0 ? (
          <div className="space-y-6">
            {recommendedResources.map((resource) => (
              <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition duration-200">
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  
                  {/* Content Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
                        {resource.type}
                      </span>
                      <span className="text-xs font-medium text-gray-500">
                        Target: {resource.gapTarget}
                      </span>
                    </div>
                    
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{resource.title}</h2>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      {resource.description}
                    </p>
                  </div>

                  {/* Action Area & Match Score */}
                  <div className="flex flex-col sm:items-end justify-between shrink-0 space-y-4 sm:space-y-0 sm:h-full">
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Algorithmic Match</p>
                      <p className="text-2xl font-extrabold text-green-600">{resource.matchScore}</p>
                    </div>
                    
                    <button 
                      onClick={() => setSelectedResource(resource)}
                      className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm shadow-sm transition mt-auto"
                    >
                      Access Resource
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200 shadow-sm">
             <h3 className="text-lg font-medium text-gray-900 mb-2">No Resources Required</h3>
             <p className="text-gray-500">You have no active knowledge gaps at this time!</p>
          </div>
        )}

      </div>

      {/* Render the Modal if a resource is selected */}
      <ResourceModal 
        resource={selectedResource} 
        onClose={() => setSelectedResource(null)} 
      />
    </div>
  );
}