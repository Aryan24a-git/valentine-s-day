import { useState } from 'react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/soundManager';

interface ProposalProps {
    onAccept: () => void;
}

export default function Proposal({ onAccept }: ProposalProps) {
    const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
    const [accepted, setAccepted] = useState(false);

    const moveNoButton = () => {
        soundManager.playSound('whoosh');

        // Random position within viewport with safe padding
        const buttonWidth = 150;
        const buttonHeight = 60;
        const padding = 50; // Larger safe padding from edges

        const maxX = Math.max(padding, window.innerWidth - buttonWidth - padding);
        const maxY = Math.max(padding, window.innerHeight - buttonHeight - padding);

        setNoButtonPosition({
            x: Math.max(padding, Math.min(maxX, padding + Math.random() * (maxX - padding))),
            y: Math.max(padding, Math.min(maxY, padding + Math.random() * (maxY - padding))),
        });
    };

    const handleYes = () => {
        setAccepted(true);
        soundManager.playSound('yay');

        // Massive confetti explosion
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 7,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#FF69B4', '#FF1744', '#FFB3D9', '#FF4081', '#FFE5F0'],
            });
            confetti({
                particleCount: 7,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#FF69B4', '#FF1744', '#FFB3D9', '#FF4081', '#FFE5F0'],
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();

        setTimeout(() => {
            onAccept();
        }, 3500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-kawaii-purple via-kawaii-pink to-valentine-rose relative overflow-hidden p-6">
            {/* Floating hearts */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-3xl opacity-20"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${6 + Math.random() * 4}s`,
                        }}
                    >
                        <span className="heart-float">💝</span>
                    </div>
                ))}
            </div>

            {!accepted ? (
                /* Proposal Screen */
                <div className="relative z-10 text-center max-w-2xl">
                    <div className="glass-pink rounded-kawaii p-12 shadow-2xl">
                        <div className="text-8xl mb-8 animate-pulse-heart">
                            💖
                        </div>

                        <h2 className="font-dancing text-5xl md:text-6xl text-white mb-8 drop-shadow-lg">
                            Will you be my Valentine?
                        </h2>

                        <p className="font-quicksand text-xl text-white/90 mb-12">
                            Choose wisely... 😉
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-6 justify-center flex-wrap relative">
                            {/* Yes Button */}
                            <button
                                onClick={handleYes}
                                onMouseEnter={() => soundManager.playSound('button-hover')}
                                className="bg-valentine-red hover:bg-valentine-rose text-white font-quicksand font-bold text-xl px-12 py-5 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 z-20"
                            >
                                Yes! 💕
                            </button>

                            {/* No Button - The Trap */}
                            <button
                                onMouseEnter={moveNoButton}
                                onClick={moveNoButton}
                                style={{
                                    position: noButtonPosition.x === 0 ? 'relative' : 'fixed',
                                    left: noButtonPosition.x === 0 ? 'auto' : `${noButtonPosition.x}px`,
                                    top: noButtonPosition.x === 0 ? 'auto' : `${noButtonPosition.y}px`,
                                }}
                                className="bg-gray-400 hover:bg-gray-500 text-white font-quicksand font-bold text-xl px-12 py-5 rounded-full shadow-lg transition-all duration-200 z-10"
                            >
                                No 😢
                            </button>
                        </div>

                        <p className="font-quicksand text-sm text-white/70 mt-8 italic">
                            *Hint: The "No" button is a bit shy... 😏
                        </p>
                    </div>
                </div>
            ) : (
                /* Acceptance Screen */
                <div className="relative z-10 text-center max-w-2xl animate-[fadeIn_0.5s_ease-in]">
                    <div className="glass rounded-kawaii p-12 shadow-2xl">
                        <div className="text-9xl mb-8 animate-bounce-slow">
                            🎉
                        </div>

                        <h2 className="font-dancing text-6xl text-white mb-6 drop-shadow-lg">
                            Yay! 💖
                        </h2>

                        <p className="font-quicksand text-2xl text-white/90 mb-8">
                            You've made me the happiest person ever!
                        </p>

                        {/* Pixel art hugging animation */}
                        <div className="text-7xl mb-8 animate-pulse-heart">
                            🤗
                        </div>

                        <p className="font-quicksand text-lg text-white/80 italic">
                            Preparing your next surprise...
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
