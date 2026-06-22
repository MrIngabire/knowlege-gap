import { Link } from 'react-router-dom';
import { useAssessment } from '../../store/AssessmentContext';

export default function Dashboard() {
  const { studentData } = useAssessment(); 
  const hasGaps = studentData.activeGaps && studentData.activeGaps.length > 0;

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      
      {/* 1. THE ENTERPRISE SIDEBAR (Dark & Glassmorphic) */}
      <aside className="hidden lg:flex flex-col w-72 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl relative z-20">
        {/* Brand */}
        <div className="p-6 flex items-center space-x-3 border-b border-white/10">
          <div className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30">
            UoK
          </div>
          <span className="text-xl font-bold tracking-tight">KnowGAP</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <a href="#" className="flex items-center space-x-3 px-4 py-3 bg-indigo-600/20 text-indigo-300 rounded-xl border border-indigo-500/30 font-medium transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            <span>Dashboard</span>
          </a>
          <Link to="/student/assessment" className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            <span>Assessments</span>
          </Link>
          <Link to="/student/study-path" className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            <span>Study Path</span>
          </Link>
        </nav>

        {/* Motivational Card embedded in Sidebar */}
        <div className="p-4 m-4 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl relative overflow-hidden shadow-lg border border-white/20">
           <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
           <h4 className="text-white font-bold mb-1 relative z-10">Keep going! 🚀</h4>
           <p className="text-indigo-100 text-xs mb-4 relative z-10 line-clamp-2">Every concept mastered brings you closer to graduation.</p>
           <Link to="/student/assessment" className="block text-center w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-xs font-bold py-2 rounded-lg transition relative z-10">
             Retake Quiz
           </Link>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold border border-slate-600">
              {studentData.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold leading-none mb-1">{studentData.name}</p>
              <p className="text-xs text-slate-400 leading-none">Student</p>
            </div>
          </div>
          <Link to="/login" className="text-slate-500 hover:text-white transition p-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          </Link>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50 relative">
        
        {/* Subtle Background pattern for depth */}
        <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

        {/* Top Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 z-10 relative">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Dashboard</h2>
          <div className="flex items-center space-x-4 text-slate-500">
            <button className="hover:text-indigo-600 transition p-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
            <button className="hover:text-indigo-600 transition p-2 relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-1 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 z-10 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* HERO CARDS ROW */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Welcome Banner */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-20 -mt-20 z-0"></div>
                <div className="relative z-10">
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome back, {studentData.name}! 👋</h1>
                  <p className="text-slate-500">Track your progress and close your knowledge gaps.</p>
                  
                  <div className="flex gap-4 mt-8">
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex-1">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Overall Mastery</p>
                      <p className="text-3xl font-extrabold text-indigo-600">{studentData.overallMastery}%</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex-1">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Knowledge Gaps</p>
                      <p className="text-3xl font-extrabold text-rose-500">{studentData.activeGaps?.length || 0}</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex-1 hidden sm:block">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Active Streak</p>
                      <p className="text-3xl font-extrabold text-amber-500">3 Days</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Study Journey CTA (Dark Card) */}
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl p-8 shadow-xl text-white flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-500/30 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
                 <div className="relative z-10">
                   <h3 className="text-xl font-bold mb-1">Your Study Journey</h3>
                   <p className="text-indigo-200 text-sm mb-6">Master concepts step by step.</p>
                 </div>
                 <Link 
                  to="/student/study-path" 
                  className="relative z-10 w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-center font-bold text-sm shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all flex items-center justify-center space-x-2"
                 >
                   <span>Continue Learning</span>
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                 </Link>
              </div>

            </div>

            {/* LOWER GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Left: Knowledge Gap Overview */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Knowledge Gap Overview</h3>
                    <p className="text-sm text-slate-500">Topics that need your attention the most.</p>
                  </div>
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  </div>
                </div>

                {hasGaps ? (
                  <div className="space-y-6">
                    {studentData.activeGaps.map((gap, index) => (
                      <div key={gap.id} className="group">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-bold text-slate-700">{gap.concept}</span>
                          <span className="font-bold text-slate-900">{gap.confidence}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <div className={`h-2.5 rounded-full transition-all duration-1000 ${
                            gap.severity === 'High' ? 'bg-rose-500' : gap.severity === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                          }`} style={{ width: gap.confidence }}></div>
                        </div>
                      </div>
                    ))}
                    <button className="w-full mt-4 py-3 text-sm font-bold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-xl transition">
                      View Detailed Analytics &rarr;
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h4 className="font-bold text-slate-900">All Caught Up!</h4>
                    <p className="text-sm text-slate-500 mt-1">No active gaps detected.</p>
                  </div>
                )}
              </div>

              {/* Right: Recommended Resources List */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                 <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Personalized Study Path</h3>
                    <p className="text-sm text-slate-500">Recommended for you</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {studentData.recommendations && studentData.recommendations.length > 0 ? (
                    studentData.recommendations.slice(0, 4).map((resource, index) => (
                      <div key={resource.id} className="flex items-center p-4 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-md transition cursor-pointer bg-slate-50/50">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm shrink-0 mr-4">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-900 truncate">{resource.title}</h4>
                          <div className="flex items-center mt-1">
                            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{resource.type}</span>
                            <span className="text-xs text-slate-400 ml-2 truncate">Target: {resource.gapTarget}</span>
                          </div>
                        </div>
                        <div className="shrink-0 ml-4">
                          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500 text-center py-8">Resources will appear here.</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}