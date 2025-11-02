import { useState, useEffect } from 'react';
import { Heart, Frown, Sparkles, Send } from 'lucide-react';

const MainScreen = () => {
  const [selectedMessage, setSelectedMessage] = useState<'사랑해' | '미안해' | '고마워' | null>(null);
  const [dailyCount, setDailyCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const maxDaily = 3;
  const remainingToday = maxDaily - dailyCount;

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('lastSentDate');
    const savedCount = parseInt(localStorage.getItem('dailyCount') || '0');
    
    if (savedDate === today) {
      setDailyCount(savedCount);
    } else {
      setDailyCount(0);
      localStorage.setItem('lastSentDate', today);
      localStorage.setItem('dailyCount', '0');
    }
  }, []);

  const handleSend = () => {
    if (!selectedMessage) {
      alert('메시지를 선택해주세요');
      return;
    }
    
    if (dailyCount >= maxDaily) {
      alert('오늘은 더 이상 보낼 수 없어요. 내일 다시 보내주세요! 💕');
      return;
    }

    const newCount = dailyCount + 1;
    setDailyCount(newCount);
    localStorage.setItem('dailyCount', newCount.toString());
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedMessage(null);
    }, 2000);
  };

  const getMessageIcon = (type: string) => {
    switch(type) {
      case '사랑해': return <Heart size={28} fill="white" />;
      case '미안해': return <Frown size={28} />;
      case '고마워': return <Sparkles size={28} />;
    }
  };

  if (showSuccess) {
    return (
      <div className="w-full max-w-lg fade-in-up">
        <div className="card text-center">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full mb-6 heart-pulse"
               style={{ background: 'linear-gradient(135deg, #ff6b9d 0%, #c06c84 100%)' }}>
            <Heart size={64} color="white" fill="white" />
          </div>
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#ff6b9d' }}>
            전송 완료!
          </h2>
          <p className="text-gray-700 text-xl">
            가족의 잠금화면에<br/>
            마음이 전달되었어요 💕
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg fade-in-up">
      <div className="card">
        {/* 상단: 아바타 */}
        <div className="text-center mb-10">
          <div className="avatar parent mx-auto mb-6 float">
            <span>👨‍👩‍👧‍👦</span>
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#2d2d2d' }}>
            가족에게 마음을 전하세요
          </h2>
          <p className="text-gray-600">
            {remainingToday > 0 
              ? `오늘 ${remainingToday}번 더 보낼 수 있어요`
              : '오늘의 메시지를 모두 보냈어요 💕'}
          </p>
        </div>

        {/* 메시지 선택 버튼들 */}
        <div className="space-y-4 mb-8">
          <button
            className={`message-btn love w-full ${selectedMessage === '사랑해' ? 'scale-105' : ''}`}
            onClick={() => setSelectedMessage('사랑해')}
            style={{
              opacity: selectedMessage === '사랑해' || !selectedMessage ? 1 : 0.5,
              transform: selectedMessage === '사랑해' ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            <Heart size={24} fill="white" className="inline mr-3" />
            사랑해
          </button>

          <button
            className={`message-btn sorry w-full ${selectedMessage === '미안해' ? 'scale-105' : ''}`}
            onClick={() => setSelectedMessage('미안해')}
            style={{
              opacity: selectedMessage === '미안해' || !selectedMessage ? 1 : 0.5,
              transform: selectedMessage === '미안해' ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            <Frown size={24} className="inline mr-3" />
            미안해
          </button>

          <button
            className={`message-btn thanks w-full ${selectedMessage === '고마워' ? 'scale-105' : ''}`}
            onClick={() => setSelectedMessage('고마워')}
            style={{
              opacity: selectedMessage === '고마워' || !selectedMessage ? 1 : 0.5,
              transform: selectedMessage === '고마워' ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            <Sparkles size={24} className="inline mr-3" />
            고마워
          </button>
        </div>

        {/* 전송 버튼 */}
        <button
          className="btn btn-primary w-full text-xl py-5"
          onClick={handleSend}
          disabled={!selectedMessage || dailyCount >= maxDaily}
          style={{
            opacity: selectedMessage && dailyCount < maxDaily ? 1 : 0.5,
            cursor: selectedMessage && dailyCount < maxDaily ? 'pointer' : 'not-allowed'
          }}
        >
          <Send size={24} className="mr-2" />
          잠금화면으로 보내기
        </button>
      </div>

      {/* 하단 안내 */}
      <div className="mt-8 p-6 bg-white/70 rounded-2xl backdrop-blur-sm text-center">
        <p className="text-gray-700 font-medium leading-relaxed">
          💕 하루에 3번까지 보낼 수 있어요<br/>
          <span className="text-sm text-gray-600">
            소중한 말, 아껴두지 말고 자주 전해요
          </span>
        </p>
      </div>
    </div>
  );
};

export default MainScreen;
