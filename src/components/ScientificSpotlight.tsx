import React, { useState } from 'react';

interface ScientificSpotlightProps {
  title: string;
  triggerText?: string;
  children: React.ReactNode;
}

export default function ScientificSpotlight({ title, triggerText = "Bilimsel Büyüteç", children }: ScientificSpotlightProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full hover:bg-indigo-200 transition-colors font-semibold text-sm cursor-pointer shadow-sm border border-indigo-200"
      >
        <span className="text-lg">🔍</span>
        {triggerText}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border-2 border-indigo-100 relative animate-scale-up">
            <div className="sticky top-0 bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex justify-between items-center rounded-t-2xl">
              <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                <span className="text-2xl">🔬</span>
                {title}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-red-500 hover:bg-red-50 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                aria-label="Kapat"
              >
                ✕
              </button>
            </div>
            <div className="p-6 text-gray-700 leading-relaxed space-y-4">
              {children}
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-right rounded-b-2xl">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm"
              >
                Anlaşıldı
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
