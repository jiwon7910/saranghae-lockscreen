import { Routes, Route } from 'react-router-dom';
import OnboardingStep1 from './components/OnboardingStep1';
import OnboardingStep2 from './components/OnboardingStep2';
import OnboardingStep3 from './components/OnboardingStep3';
import InviteCodeScreen from './components/InviteCodeScreen';
import MainScreen from './components/MainScreen';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Routes>
        <Route path="/" element={<OnboardingStep1 />} />
        <Route path="/step2" element={<OnboardingStep2 />} />
        <Route path="/step3" element={<OnboardingStep3 />} />
        <Route path="/invite" element={<InviteCodeScreen />} />
        <Route path="/main" element={<MainScreen />} />
      </Routes>
    </div>
  );
}

export default App;
