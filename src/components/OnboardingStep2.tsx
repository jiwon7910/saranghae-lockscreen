import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle2, Baby, ArrowLeft } from 'lucide-react';
import { FamilyRole } from '../types';

const OnboardingStep2 = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<FamilyRole | null>(null);

  const handleNext = () => {
    if (!selectedRole) {
      alert('역할을 선택해주세요');
      return;
    }
    localStorage.setItem('userRole', selectedRole);
    navigate('/step3');
  };

  return (
    <div className="w-full max-w-lg fade-in-up">
      {/* 헤더 */}
      <button
        className="mb-6 p-3 hover:bg-white/30 rounded-full transition-colors"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={24} color="#ff6b9d" />
      </button>

      <div className="card">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3" style={{ color: '#2d2d2d' }}>
            당신은 누구인가요?
          </h2>
          <p className="text-gray-600 text-lg">
            가족 내 역할을 선택해주세요
          </p>
        </div>

        {/* 역할 선택 */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div
            className={`role-card ${selectedRole === 'parent' ? 'selected' : ''}`}
            onClick={() => setSelectedRole('parent')}
          >
            <UserCircle2 size={64} className="mx-auto mb-4" 
                         style={{ color: selectedRole === 'parent' ? '#ff9a9e' : '#999' }} />
            <h3 className="text-xl font-bold mb-2">부모</h3>
            <p className="text-sm text-gray-600">아빠 / 엄마</p>
          </div>

          <div
            className={`role-card ${selectedRole === 'child' ? 'selected' : ''}`}
            onClick={() => setSelectedRole('child')}
          >
            <Baby size={64} className="mx-auto mb-4" 
                  style={{ color: selectedRole === 'child' ? '#ff9a9e' : '#999' }} />
            <h3 className="text-xl font-bold mb-2">자녀</h3>
            <p className="text-sm text-gray-600">아들 / 딸</p>
          </div>
        </div>

        <button
          className="btn btn-primary w-full text-lg"
          onClick={handleNext}
          disabled={!selectedRole}
          style={{ opacity: selectedRole ? 1 : 0.5 }}
        >
          다음 단계로
        </button>
      </div>

      {/* 진행 상태 */}
      <div className="mt-6">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '66%' }} />
        </div>
        <p className="text-center text-sm text-gray-600 mt-3">2 / 3 단계</p>
      </div>
    </div>
  );
};

export default OnboardingStep2;
