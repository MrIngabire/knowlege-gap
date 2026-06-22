import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AssessmentContext = createContext();
export const useAssessment = () => useContext(AssessmentContext);

export function AssessmentProvider({ children }) {
  const [studentData, setStudentData] = useState({
    name: "Allen",
    overallMastery: 100,
    activeGaps: [],
    recommendations: []
  });

  // Automatically fetch data when the app loads or refreshes
  useEffect(() => {
    const fetchSavedData = async () => {
      const email = localStorage.getItem('studentEmail');
      if (email) {
        try {
          const response = await axios.get(`http://127.0.0.1:8000/api/dashboard/${email}/`);
          setStudentData(prev => ({
            ...prev,
            overallMastery: response.data.overallMastery,
            activeGaps: response.data.activeGaps,
            recommendations: response.data.recommendations
          }));
        } catch (error) {
          console.error("Could not fetch saved dashboard data", error);
        }
      }
    };
    fetchSavedData();
  }, []);

  // Update context instantly after a test (and it's now safely in the DB too!)
  const updateDiagnostics = (newGaps, newRecs, mastery) => {
    setStudentData(prev => ({
      ...prev,
      overallMastery: mastery || 100,
      activeGaps: newGaps,
      recommendations: newRecs
    }));
  };

  return (
    <AssessmentContext.Provider value={{ studentData, updateDiagnostics }}>
      {children}
    </AssessmentContext.Provider>
  );
}