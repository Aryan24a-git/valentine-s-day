import { useState } from 'react';
import { soundManager } from '../utils/soundManager';

interface LoveLetterProps {
    onComplete: () => void;
}

export default function LoveLetter({ onComplete }: LoveLetterProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleEnvelopeClick = () => {
        if (!isOpen) {
            soundManager.playSound('letter-open');
            setIsOpen(true);
        }
    };

    const handleClose = () => {
        soundManager.playSound('letter-close');
        setIsOpen(false);
    };

    const handleContinue = () => {
        soundManager.playSound('button-click');
        setTimeout(() => onComplete(), 300);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-kawaii-lightpink via-kawaii-pink to-valentine-blush p-6">
            <div className="max-w-2xl w-full">
                {!isOpen ? (
                    /* Closed Envelope */
                    <div
                        onClick={handleEnvelopeClick}
                        className="cursor-pointer transform hover:scale-105 transition-all duration-300"
                    >
                        <div className="glass-pink rounded-kawaii p-12 shadow-2xl text-center">
                            <div className="text-9xl mb-6 animate-wiggle">
                                💌
                            </div>
                            <p className="font-quicksand text-2xl text-valentine-red font-semibold">
                                Click to open your love letter...
                            </p>
                            <div className="mt-4 flex justify-center gap-3 text-2xl">
                                <span className="animate-sparkle">💖</span>
                                <span className="animate-sparkle" style={{ animationDelay: '0.3s' }}>💝</span>
                                <span className="animate-sparkle" style={{ animationDelay: '0.6s' }}>💖</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Opened Letter */
                    <div className="glass rounded-kawaii p-8 md:p-12 shadow-2xl animate-[fadeIn_0.5s_ease-in]">
                        <div className="bg-white/90 rounded-2xl p-8 md:p-12 shadow-inner">
                            {/* Letter header */}
                            <div className="text-center mb-8">
                                <div className="text-6xl mb-4">💕</div>
                                <h2 className="font-dancing text-4xl md:text-5xl text-valentine-red mb-2">
                                    To My Valentine
                                </h2>
                                <div className="w-32 h-1 bg-gradient-to-r from-transparent via-kawaii-darkpink to-transparent mx-auto"></div>
                            </div>

                            {/* Letter content */}
                            <p className="font-quicksand text-xl md:text-2xl text-gray-800 leading-relaxed text-center mb-8">
                                You make my heart skip a beat <br />
                                <span className="text-valentine-red font-bold animate-pulse-heart inline-block">every single day.</span>
                            </p>

                            <p className="font-quicksand text-lg text-gray-700 text-center mb-8 italic">
                                Every moment with you feels like magic ✨
                            </p>

                            {/* Signature */}
                            <div className="text-right font-dancing text-2xl text-valentine-red mb-8">
                                With all my love 💖
                            </div>

                            {/* Action buttons */}
                            <div className="flex gap-4 justify-center flex-wrap">
                                <button
                                    onClick={handleClose}
                                    onMouseEnter={() => soundManager.playSound('button-hover')}
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-quicksand font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
                                >
                                    Close Letter
                                </button>
                                <button
                                    onClick={handleContinue}
                                    onMouseEnter={() => soundManager.playSound('button-hover')}
                                    className="bg-valentine-red hover:bg-valentine-rose text-white font-quicksand font-bold px-8 py-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
                                >
                                    Continue Journey 💕
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
