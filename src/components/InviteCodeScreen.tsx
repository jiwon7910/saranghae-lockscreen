import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link2, Copy, Check } from 'lucide-react';

const InviteCodeScreen = () => {
  const navigate = useNavigate();
  const [myCode] = useState(Math.random().toString(36).substring(2, 8).toUpperCase());
  const [inputCode, setInputCode] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(myCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConnect = () => {
    if (!inputCode) {
      alert('가족의 초대코드를 입력해주세요');
      return;
    }
    localStorage.setItem('connectedCode', inputCode);
    navigate('/main');
  };

  const handleSkip = () => {
    navigate('/main');
  };

  return (
    <div className="w-full max-w-lg fade-in-up">
      <div className="card">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
               style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' }}>
            <Link2 size={40} color="white" />
          </div>
          <h2 className="text-3xl font-bold mb-3" style={{ color: '#2d2d2d' }}>
            가족과 연결하기
          </h2>
          <p className="text-gray-600 text-lg">
            서로의 초대코드를 공유하세요
          </p>
        </div>

        {/* 내 초대코드 */}
        <div className="mb-8">
          <label className="block text-gray-700 font-bold mb-3 text-lg">
            내 초대코드
          </label>
          <div className="flex gap-3">
            <div className="flex-1 px-6 py-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border-2 border-pink-200">
              <p className="text-3xl font-bold text-center tracking-widest" style={{ color: '#ff6b9d' }}>
                {myCode}
              </p>
            </div>
            <button
              className="px-6 py-4 bg-white border-2 border-pink-200 rounded-xl hover:bg-pink-50 transition-colors"
              onClick={handleCopy}
            >
              {copied ? <Check size={24} color="#22c55e" /> : <Copy size={24} color="#ff9a9e" />}
            </button>
          </div>
          {copied && (
            <p className="text-green-600 text-sm mt-2 text-center font-medium">
              ✓ 복사되었습니다!
            </p>
          )}
        </div>

        {/* 가족 초대코드 입력 */}
        <div className="mb-8">
          <label className="block text-gray-700 font-bold mb-3 text-lg">
            가족의 초대코드
          </label>
          <input
            type="text"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value.toUpperCase())}
            placeholder="초대코드 입력"
            className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-center text-2xl font-bold tracking-widest focus:border-pink-400 focus:outline-none transition-colors"
            maxLength={6}
          />
        </div>

        <div className="flex gap-3">
          <button
            className="btn btn-secondary flex-1 text-lg"
            onClick={handleSkip}
          >
            나중에
          </button>
          <button
            className="btn btn-primary flex-1 text-lg"
            onClick={handleConnect}
          >
            연결하기
          </button>
        </div>
      </div>

      {/* 안내 */}
      <div className="mt-6 p-6 bg-white/60 rounded-2xl backdrop-blur-sm">
        <p className="text-center text-gray-700 text-sm leading-relaxed">
          💡 가족과 연결하면 서로에게<br/>
          사랑의 메시지를 보낼 수 있어요
        </p>
      </div>
    </div>
  );
};

export default InviteCodeScreen;
