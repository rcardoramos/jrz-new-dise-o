import { useState } from 'react';

export default function TeamCarousel({ members }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? members.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev >= members.length - 1 ? 0 : prev + 1));
  };

  const showArrows = members.length > 1;

  return (
    <div className="relative">
      {showArrows && (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 w-12 h-12 rounded-full bg-[#0B1F3A] text-white flex items-center justify-center shadow-lg hover:bg-[#175c81] transition-colors"
            aria-label="Anterior"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 w-12 h-12 rounded-full bg-[#0B1F3A] text-white flex items-center justify-center shadow-lg hover:bg-[#175c81] transition-colors"
            aria-label="Siguiente"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Desktop: grid de 3 columnas */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-8">
        {members.map((member) => (
          <div key={member.id} className="bg-white rounded-xl overflow-hidden shadow-md">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg" style={{ color: '#175c81' }}>{member.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{member.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: carousel */}
      <div className="lg:hidden overflow-hidden px-4">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {members.map((member) => (
            <div key={member.id} className="flex-shrink-0 w-full px-2">
              <div className="bg-white rounded-xl overflow-hidden shadow-md">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg" style={{ color: '#175c81' }}>{member.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{member.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
