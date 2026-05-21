import { useState } from 'react';
import { bodyPartDiseases } from '../data/appData';

const severityColors = {
  Mild: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
  Moderate: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
  Serious: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
  Critical: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
};

export default function MedicalHistoryPage({ onAskChat }) {
  const [selectedPart, setSelectedPart] = useState(null);
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAskAI = (query) => {
    if (onAskChat) {
      onAskChat(query);
    }
  };

  // Filter diseases based on search
  const filteredData = searchQuery.trim()
    ? bodyPartDiseases.map(part => ({
        ...part,
        diseases: part.diseases.filter(d =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.symptoms.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.description.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter(part => part.diseases.length > 0)
    : bodyPartDiseases;

  // Count total diseases
  const totalDiseases = bodyPartDiseases.reduce((sum, p) => sum + p.diseases.length, 0);
  const criticalCount = bodyPartDiseases.reduce((sum, p) => sum + p.diseases.filter(d => d.severity === 'Critical').length, 0);
  const seriousCount = bodyPartDiseases.reduce((sum, p) => sum + p.diseases.filter(d => d.severity === 'Serious').length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Medical History & Diseases</h1>
          <p className="text-blue-100 text-lg">Explore diseases by body part — symptoms, treatments, and AI-powered guidance</p>
          <div className="flex gap-6 mt-5">
            <div className="bg-white/15 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-2xl font-bold">{totalDiseases}</div>
              <div className="text-blue-200 text-sm">Total Diseases</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-2xl font-bold">{bodyPartDiseases.length}</div>
              <div className="text-blue-200 text-sm">Body Categories</div>
            </div>
            <div className="bg-red-400/30 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-2xl font-bold">{criticalCount}</div>
              <div className="text-red-200 text-sm">Critical Conditions</div>
            </div>
            <div className="bg-orange-400/30 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-2xl font-bold">{seriousCount}</div>
              <div className="text-orange-200 text-sm">Serious Conditions</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search diseases, symptoms, or body parts..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setSelectedPart(null); setSelectedDisease(null); }}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none text-gray-700"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Body Part List */}
          <div className="lg:w-72 flex-shrink-0">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Body Parts</h2>
            <div className="space-y-2">
              {filteredData.map((part) => (
                <button
                  key={part.bodyPart}
                  onClick={() => { setSelectedPart(part.bodyPart); setSelectedDisease(null); setSearchQuery(''); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                    selectedPart === part.bodyPart
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                      : 'bg-white text-gray-700 hover:bg-indigo-50 hover:shadow border border-gray-100'
                  }`}
                >
                  <span className="text-2xl">{part.icon}</span>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{part.bodyPart}</div>
                    <div className={`text-xs ${selectedPart === part.bodyPart ? 'text-indigo-200' : 'text-gray-400'}`}>
                      {part.diseases.length} diseases
                    </div>
                  </div>
                  {part.diseases.some(d => d.severity === 'Critical') && (
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Disease Details */}
          <div className="flex-1 min-w-0">
            {!selectedPart && !searchQuery && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <div className="text-6xl mb-4">🏥</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Select a Body Part</h3>
                <p className="text-gray-500">Choose a body part from the left panel to explore its diseases, symptoms, and treatments.</p>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                  {bodyPartDiseases.slice(0, 8).map(part => (
                    <button
                      key={part.bodyPart}
                      onClick={() => setSelectedPart(part.bodyPart)}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
                    >
                      <span className="text-3xl">{part.icon}</span>
                      <span className="text-xs font-medium text-gray-600">{part.bodyPart}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results */}
            {searchQuery && (
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-3">
                  Search Results for "{searchQuery}" ({filteredData.reduce((s, p) => s + p.diseases.length, 0)} found)
                </h2>
                <div className="space-y-4">
                  {filteredData.map(part => (
                    <div key={part.bodyPart}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">{part.icon}</span>
                        <span className="font-semibold text-gray-700">{part.bodyPart}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {part.diseases.map(disease => (
                          <DiseaseCard
                            key={disease.name}
                            disease={disease}
                            onSelect={() => setSelectedDisease(disease)}
                            onAskAI={handleAskAI}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                  {filteredData.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No diseases found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Selected Body Part Diseases */}
            {selectedPart && !searchQuery && (
              <div>
                {(() => {
                  const part = bodyPartDiseases.find(p => p.bodyPart === selectedPart);
                  if (!part) return null;
                  return (
                    <>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl">{part.icon}</span>
                        <div>
                          <h2 className="text-2xl font-bold text-gray-800">{part.bodyPart}</h2>
                          <p className="text-gray-500 text-sm">{part.diseases.length} conditions listed</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {part.diseases.map(disease => (
                          <DiseaseCard
                            key={disease.name}
                            disease={disease}
                            onSelect={() => setSelectedDisease(disease)}
                            onAskAI={handleAskAI}
                          />
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Disease Detail Modal */}
      {selectedDisease && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedDisease(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className={`px-6 py-4 rounded-t-2xl ${severityColors[selectedDisease.severity]?.bg || 'bg-gray-100'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{selectedDisease.name}</h3>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    severityColors[selectedDisease.severity]?.bg
                  } ${severityColors[selectedDisease.severity]?.text} border ${
                    severityColors[selectedDisease.severity]?.border
                  }`}>
                    {selectedDisease.severity}
                  </span>
                </div>
                <button onClick={() => setSelectedDisease(null)} className="p-2 hover:bg-white/50 rounded-lg transition">
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="px-6 py-5 space-y-5">
              {/* Description */}
              <div>
                <h4 className="flex items-center gap-2 font-semibold text-gray-800 mb-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Description
                </h4>
                <p className="text-gray-600 leading-relaxed">{selectedDisease.description}</p>
              </div>

              {/* Symptoms */}
              <div>
                <h4 className="flex items-center gap-2 font-semibold text-gray-800 mb-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  Symptoms
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDisease.symptoms.split(',').map((symptom, i) => (
                    <span key={i} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm border border-red-100">
                      {symptom.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Treatment */}
              <div>
                <h4 className="flex items-center gap-2 font-semibold text-gray-800 mb-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Treatment
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDisease.treatment.split(',').map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm border border-green-100">
                      {t.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Emergency Warning */}
              {selectedDisease.severity === 'Critical' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-red-800">Emergency Condition</p>
                    <p className="text-red-700 text-sm">This is a critical condition requiring immediate medical attention. Call emergency services or visit the nearest hospital.</p>
                  </div>
                </div>
              )}

              {/* Ask AI Button */}
              <button
                onClick={() => handleAskAI(selectedDisease.chatQuery)}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Ask MediBot AI about {selectedDisease.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DiseaseCard({ disease, onSelect, onAskAI }) {
  const sev = severityColors[disease.severity] || severityColors.Moderate;

  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer p-4 group"
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">{disease.name}</h3>
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${sev.bg} ${sev.text} border ${sev.border}`}>
          {disease.severity}
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{disease.description}</p>
      <div className="flex flex-wrap gap-1 mb-3">
        {disease.symptoms.split(',').slice(0, 3).map((s, i) => (
          <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{s.trim()}</span>
        ))}
        {disease.symptoms.split(',').length > 3 && (
          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-400 rounded-full">
            +{disease.symptoms.split(',').length - 3} more
          </span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-indigo-500 font-medium">View details →</span>
        <button
          onClick={(e) => { e.stopPropagation(); onAskAI(disease.chatQuery); }}
          className="text-xs px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition flex items-center gap-1"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          Ask AI
        </button>
      </div>
    </div>
  );
}
