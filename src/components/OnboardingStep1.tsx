import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Users } from 'lucide-react';

const OnboardingStep1 = () => {
  const navigate = useNavigate();
  const [familyCount, setFamilyCount] = useState(2);

  const handleNext = () => {
    localStorage.setItem('familyCount', familyCount.toString());
    navigate('/step2');
  };

  return (
    <div className="w-full max-w-lg fade-in-up">
      {/* 로고 */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-32 h-32 rounded-full mb-6 float"
             style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' }}>
          <Heart size={64} color="white" fill="white" />
        </div>
        <h1 className="text-4xl font-bold mb-4" style={{ color: '#ff6b9d' }}>
          사랑해 잠금화면
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed px-4">
          사랑해, 미안해, 고마워<br/>
          소중할수록 부끄러워하지 말고 많이 말합시다!
        </p>
      </div>

      {/* 메인 카드 */}
      <div className="card">
        <div className="text-center mb-8">
          <Users size={40} className="mx-auto mb-4" style={{ color: '#ff9a9e' }} />
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#2d2d2d' }}>
            가족 구성원은 몇 명인가요?
          </h2>
          <p className="text-gray-600">
            부모님과 자녀 포함 총 인원수
          </p>
        </div>

        {/* 숫자 선택 */}
        <div className="flex items-center justify-center gap-6 my-10">
          <button
            className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 text-white text-2xl font-bold hover:scale-110 transition-transform"
            onClick={() => setFamilyCount(Math.max(2, familyCount - 1))}
          >
            -
          </button>
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl font-bold"
               style={{ 
                 background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
                 color: 'white',
                 boxShadow: '0 8px 24px rgba(255, 154, 158, 0.4)'
               }}>
            {familyCount}
          </div>
          <button
            className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 text-white text-2xl font-bold hover:scale-110 transition-transform"
            onClick={() => setFamilyCount(Math.min(10, familyCount + 1))}
          >
            +
          </button>
        </div>

        <button
          className="btn btn-primary w-full text-lg"
          onClick={handleNext}
        >
          다음 단계로
        </button>
      </div>

      {/* 진행 상태 */}
      <div className="mt-6">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '33%' }} />
        </div>
        <p className="text-center text-sm text-gray-600 mt-3">1 / 3 단계</p>
      </div>
    </div>
  );
};

export default OnboardingStep1;
