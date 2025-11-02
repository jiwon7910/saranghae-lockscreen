import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { FamilyRole, ParentNickname, ChildNickname } from '../types';

const OnboardingStep3 = () => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState<FamilyRole>('parent');
  const [selectedNicknames, setSelectedNicknames] = useState<Record<string, string>>({});

  useEffect(() => {
    const role = localStorage.getItem('userRole') as FamilyRole;
    if (!role) navigate('/');
    setUserRole(role);
  }, [navigate]);

  const parentOptions: ParentNickname[] = ['아빠', '아버지', '-'];
  const motherOptions: ParentNickname[] = ['엄마', '어머니', '-'];
  const childOptions: ChildNickname[] = ['딸', '아들'];

  const handleNext = () => {
    localStorage.setItem('nicknames', JSON.stringify(selectedNicknames));
    navigate('/invite');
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
          <MessageCircle size={48} className="mx-auto mb-4" style={{ color: '#ff9a9e' }} />
          <h2 className="text-3xl font-bold mb-3" style={{ color: '#2d2d2d' }}>
            가족을 어떻게 부르시나요?
          </h2>
          <p className="text-gray-600 text-lg">
            호칭을 선택해주세요
          </p>
        </div>

        <div className="space-y-8 mb-8">
          {/* 부모님 호칭 선택 (자녀인 경우) */}
          {userRole === 'child' && (
            <>
              <div className="nickname-selector">
                <h3 className="text-lg font-bold mb-4 text-gray-800">아버지를 부르는 호칭</h3>
                <div className="flex gap-3">
                  {parentOptions.map((option) => (
                    <div
                      key={option}
                      className={`nickname-option flex-1 ${selectedNicknames.father === option ? 'selected' : ''}`}
                      onClick={() => setSelectedNicknames({...selectedNicknames, father: option})}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>

              <div className="nickname-selector">
                <h3 className="text-lg font-bold mb-4 text-gray-800">어머니를 부르는 호칭</h3>
                <div className="flex gap-3">
                  {motherOptions.map((option) => (
                    <div
                      key={option}
                      className={`nickname-option flex-1 ${selectedNicknames.mother === option ? 'selected' : ''}`}
                      onClick={() => setSelectedNicknames({...selectedNicknames, mother: option})}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* 자녀 호칭 선택 (부모인 경우) */}
          {userRole === 'parent' && (
            <div className="nickname-selector">
              <h3 className="text-lg font-bold mb-4 text-gray-800">자녀를 부르는 호칭</h3>
              <div className="flex gap-4">
                {childOptions.map((option) => (
                  <div
                    key={option}
                    className={`nickname-option flex-1 ${selectedNicknames.child === option ? 'selected' : ''}`}
                    onClick={() => setSelectedNicknames({...selectedNicknames, child: option})}
                  >
                    {option}
                  </div>
                ))}
              </div>
            </div>
          )}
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
          <div className="progress-fill" style={{ width: '100%' }} />
        </div>
        <p className="text-center text-sm text-gray-600 mt-3">3 / 3 단계</p>
      </div>
    </div>
  );
};

export default OnboardingStep3;
