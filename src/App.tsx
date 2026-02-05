import { useState } from 'react';
import IntroScreen from './components/IntroScreen';
import LoveLetter from './components/LoveLetter';
import HeartCatcher from './components/HeartCatcher';
import Proposal from './components/Proposal';
import ImageCarousel from './components/ImageCarousel';
import MusicPlaylist from './components/MusicPlaylist';
import './index.css';

type Step = 'intro' | 'letter' | 'game' | 'proposal' | 'carousel' | 'playlist';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('intro');

  return (
    <div className="min-h-screen">
      {currentStep === 'intro' && (
        <IntroScreen onStart={() => setCurrentStep('letter')} />
      )}

      {currentStep === 'letter' && (
        <LoveLetter onComplete={() => setCurrentStep('game')} />
      )}

      {currentStep === 'game' && (
        <HeartCatcher onComplete={() => setCurrentStep('proposal')} />
      )}

      {currentStep === 'proposal' && (
        <Proposal onAccept={() => setCurrentStep('carousel')} />
      )}

      {currentStep === 'carousel' && (
        <ImageCarousel onComplete={() => setCurrentStep('playlist')} />
      )}

      {currentStep === 'playlist' && (
        <MusicPlaylist onRestart={() => setCurrentStep('intro')} />
      )}
    </div>
  );
}

export default App;
