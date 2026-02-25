import React, { useState } from 'react';

const questions = [
  {
    id: 1,
    question: "Lipitler, küçük birimlerin birbirini tekrarlamasıyla oluşan polimerlerdir.",
    answer: false,
    explanation: "Yanlış. Lipitler polimer değildir çünkü yapı taşları (yağ asidi ve gliserol) birbirini tekrar eden özdeş birimler değildir."
  },
  {
    id: 2,
    question: "Doymuş yağ asitlerinin karbon zincirinde çift bağ (C=C) bulunmaz.",
    answer: true,
    explanation: "Doğru. Doymuş yağ asitlerinde tüm karbonlar tek bağ ile bağlıdır ve hidrojene doymuştur."
  },
  {
    id: 3,
    question: "Fosfolipitlerin baş kısmı suyu sever (hidrofilik), kuyruk kısmı suyu sevmez (hidrofobik).",
    answer: true,
    explanation: "Doğru. Bu yapı sayesinde hücre zarı çift katlı bir tabaka oluşturur."
  },
  {
    id: 4,
    question: "Steroitler enerji verici olarak kullanılan temel yağ çeşididir.",
    answer: false,
    explanation: "Yanlış. Steroitler (örneğin kolesterol, eşey hormonları) düzenleyici ve yapıcıdır, enerji verici olarak kullanılmazlar."
  },
  {
    id: 5,
    question: "Yağlar, karbonhidratlara göre daha fazla hidrojen atomu içerdiği için daha çok enerji verir.",
    answer: true,
    explanation: "Doğru. Yüksek hidrojen oranı, oksidasyon kapasitesini ve açığa çıkan enerjiyi artırır."
  }
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<boolean | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (option: boolean) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (showResult) {
    const successRate = (score / questions.length) * 100;
    const isMaster = successRate >= 80;

    return (
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-2xl mx-auto text-center border-4 border-indigo-100 animate-fade-in">
        <div className="mb-6">
          <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-5xl mb-4 ${isMaster ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
            {isMaster ? '🏆' : '📚'}
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Test Tamamlandı!</h2>
          <p className="text-gray-600 text-lg">Skorunuz: <span className="font-bold text-indigo-600">{score} / {questions.length}</span></p>
        </div>

        {isMaster ? (
          <div className="bg-green-50 p-6 rounded-xl border border-green-200 mb-8">
            <h3 className="text-xl font-bold text-green-800 mb-2">Tebrikler! "Genç Biyokimyacı" Rozeti Kazandınız!</h3>
            <p className="text-green-700">Konuya harika hakimsiniz. Bilimsel yolculuğunuzda başarılar!</p>
          </div>
        ) : (
          <div className="bg-orange-50 p-6 rounded-xl border border-orange-200 mb-8">
            <h3 className="text-xl font-bold text-orange-800 mb-2">Güzel Deneme!</h3>
            <p className="text-orange-700">Bazı konuları tekrar gözden geçirmekte fayda var. Pes etmek yok, bilim tekrar ister!</p>
          </div>
        )}

        <button
          onClick={restartQuiz}
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-transform hover:scale-105 shadow-lg shadow-indigo-200"
        >
          Testi Tekrar Çöz
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-3xl mx-auto border border-gray-100">
      {/* Header / Progress */}
      <div className="bg-indigo-50 px-8 py-6 flex justify-between items-center border-b border-indigo-100">
        <span className="font-bold text-indigo-900 text-lg">Soru {currentQuestion + 1}/{questions.length}</span>
        <div className="flex gap-1">
          {questions.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-2 w-8 rounded-full transition-colors ${
                idx < currentQuestion ? 'bg-indigo-400' : 
                idx === currentQuestion ? 'bg-indigo-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-8 md:p-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-snug min-h-[4rem]">
          {question.question}
        </h3>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => handleAnswer(true)}
            disabled={isAnswered}
            className={`p-6 rounded-xl border-2 text-xl font-bold transition-all flex flex-col items-center gap-2
              ${isAnswered 
                ? (question.answer === true ? 'bg-green-100 border-green-400 text-green-800' : (selectedOption === true ? 'bg-red-100 border-red-400 text-red-800 opacity-50' : 'bg-gray-50 border-gray-200 text-gray-400 opacity-50'))
                : 'bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 text-gray-700 hover:scale-[1.02] shadow-sm'
              }
            `}
          >
            <span className="text-3xl">✅</span>
            Doğru
          </button>
          
          <button
            onClick={() => handleAnswer(false)}
            disabled={isAnswered}
            className={`p-6 rounded-xl border-2 text-xl font-bold transition-all flex flex-col items-center gap-2
              ${isAnswered 
                ? (question.answer === false ? 'bg-green-100 border-green-400 text-green-800' : (selectedOption === false ? 'bg-red-100 border-red-400 text-red-800 opacity-50' : 'bg-gray-50 border-gray-200 text-gray-400 opacity-50'))
                : 'bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 text-gray-700 hover:scale-[1.02] shadow-sm'
              }
            `}
          >
            <span className="text-3xl">❌</span>
            Yanlış
          </button>
        </div>

        {isAnswered && (
          <div className={`p-6 rounded-xl mb-8 animate-fade-in ${selectedOption === question.answer ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}`}>
            <div className="flex items-center gap-3 mb-2 font-bold text-lg">
              {selectedOption === question.answer ? '🎉 Harika!' : '😕 Üzgünüm...'}
            </div>
            <p className="opacity-90 leading-relaxed">{question.explanation}</p>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={nextQuestion}
            disabled={!isAnswered}
            className={`px-8 py-3 rounded-xl font-bold text-white transition-all flex items-center gap-2
              ${isAnswered 
                ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transform hover:-translate-y-1' 
                : 'bg-gray-300 cursor-not-allowed'
              }
            `}
          >
            {currentQuestion < questions.length - 1 ? 'Sonraki Soru' : 'Sonuçları Gör'}
            <span>➜</span>
          </button>
        </div>
      </div>
    </div>
  );
}
