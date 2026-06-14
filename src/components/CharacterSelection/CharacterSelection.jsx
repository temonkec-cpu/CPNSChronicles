import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { JOBS } from '../../lib/data/jobs';

const CharacterSelection = ({ onCharacterSelect }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const scrollToIndex = (index) => {
    const clampedIndex = Math.max(0, Math.min(index, JOBS.length - 1));
    setSelectedIndex(clampedIndex);
  };

  const handlePrevious = () => {
    scrollToIndex(selectedIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(selectedIndex + 1);
  };

  const handleSelectJob = (job) => {
    onCharacterSelect(job);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-2">Pilih Karaktermu</h1>
          <p className="text-purple-300 text-lg">Setiap job memiliki keunikan dan passive perk yang berbeda</p>
        </div>

        <div className="relative">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={handlePrevious}
              disabled={selectedIndex === 0}
              className="p-3 rounded-full bg-purple-600/30 hover:bg-purple-600/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-purple-500/50"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <div className="flex-1 px-6">
              <div className="flex gap-4 overflow-hidden">
                {JOBS.map((job, index) => (
                  <div
                    key={job.id}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => scrollToIndex(index)}
                    className={`flex-shrink-0 cursor-pointer transition-all duration-300 ${
                      selectedIndex === index ? 'w-64' : 'w-48'
                    }`}
                  >
                    <div className={`h-96 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedIndex === index
                        ? 'border-yellow-400 shadow-2xl shadow-yellow-400/50'
                        : 'border-purple-500/50 hover:border-purple-400'
                    } bg-gray-800/50 backdrop-blur`}>
                      
                      <div className="h-48 bg-gradient-to-b from-purple-600 to-gray-800 flex items-center justify-center overflow-hidden">
                        <div className="text-6xl">👤</div>
                      </div>

                      <div className="p-4 h-48 flex flex-col justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{job.name}</h3>
                          <p className="text-sm text-gray-300 mb-2">{job.title}</p>
                          {(selectedIndex === index || hoveredIndex === index) && (
                            <p className="text-xs text-purple-300 line-clamp-2">{job.description}</p>
                          )}
                        </div>

                        {(selectedIndex === index || hoveredIndex === index) && (
                          <div className="space-y-2">
                            <div className="text-xs text-gray-300">
                              <p className="font-semibold text-yellow-400 mb-1">Passive Perk:</p>
                              <p className="text-purple-300">{job.passive.effect}</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectJob(job);
                              }}
                              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-semibold py-2 rounded-lg transition-all duration-300"
                            >
                              Pilih
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleNext}
              disabled={selectedIndex === JOBS.length - 1}
              className="p-3 rounded-full bg-purple-600/30 hover:bg-purple-600/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-purple-500/50"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="flex justify-center gap-2">
            {JOBS.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  selectedIndex === index
                    ? 'w-8 bg-yellow-400'
                    : 'w-2 bg-purple-600/50 hover:bg-purple-600'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-purple-500/30 rounded-lg p-6 backdrop-blur">
            <h4 className="text-lg font-semibold text-yellow-400 mb-3">Job 1 - Pemula</h4>
            <p className="text-sm text-gray-300">Mulai dari level 1 dengan stat dasar yang balanced untuk setiap job</p>
          </div>
          <div className="bg-white/5 border border-purple-500/30 rounded-lg p-6 backdrop-blur">
            <h4 className="text-lg font-semibold text-blue-400 mb-3">Job 2 - Menengah</h4>
            <p className="text-sm text-gray-300">Capai level 20 untuk advance ke job berikutnya dengan skill baru</p>
          </div>
          <div className="bg-white/5 border border-purple-500/30 rounded-lg p-6 backdrop-blur">
            <h4 className="text-lg font-semibold text-purple-400 mb-3">Job 3 - Master</h4>
            <p className="text-sm text-gray-300">Raih level 40 untuk menjadi master job dengan stat maksimal</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelection;
