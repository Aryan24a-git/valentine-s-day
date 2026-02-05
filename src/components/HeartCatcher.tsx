import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/soundManager';

interface Heart {
    id: number;
    x: number;
    y: number;
    speed: number;
    size: number;
}

interface HeartCatcherProps {
    onComplete: () => void;
}

export default function HeartCatcher({ onComplete }: HeartCatcherProps) {
    const [hearts, setHearts] = useState<Heart[]>([]);
    const [caughtCount, setCaughtCount] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);
    const [nextId, setNextId] = useState(0);

    const TARGET_HEARTS = 5;

    // Spawn hearts
    useEffect(() => {
        if (gameComplete) return;

        const interval = setInterval(() => {
            const newHeart: Heart = {
                id: nextId,
                x: Math.random() * 90 + 5, // 5% to 95% of screen width
                y: -10,
                speed: 0.5 + Math.random() * 0.8, // Slower speed: 0.5-1.3 instead of 1-3
                size: 40 + Math.random() * 20,
            };
            setHearts(prev => [...prev, newHeart]);
            setNextId(prev => prev + 1);
        }, 1200); // Spawn less frequently: 1200ms instead of 800ms

        return () => clearInterval(interval);
    }, [gameComplete, nextId]);

    // Move hearts down
    useEffect(() => {
        if (gameComplete) return;

        const interval = setInterval(() => {
            setHearts(prev =>
                prev
                    .map(heart => ({ ...heart, y: heart.y + heart.speed }))
                    .filter(heart => heart.y < 110) // Remove hearts that went off screen
            );
        }, 50);

        return () => clearInterval(interval);
    }, [gameComplete]);

    const catchHeart = (id: number) => {
        soundManager.playSound('heart-catch');
        setHearts(prev => prev.filter(heart => heart.id !== id));

        const newCount = caughtCount + 1;
        setCaughtCount(newCount);

        if (newCount >= TARGET_HEARTS) {
            setGameComplete(true);
            soundManager.playSound('level-complete');

            // Confetti celebration
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#FF69B4', '#FF1744', '#FFB3D9', '#FF4081'],
            });
        }
    };

    const handleContinue = () => {
        soundManager.playSound('button-click');
        setTimeout(() => onComplete(), 300);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-valentine-blush via-kawaii-peach to-kawaii-lightpink relative overflow-hidden">
            {/* Header */}
            <div className="relative z-20 text-center pt-8 px-6">
                <h2 className="font-dancing text-5xl text-valentine-red mb-4">
                    Heart Catcher 💕
                </h2>
                <p className="font-quicksand text-xl text-gray-700 mb-4">
                    Catch {TARGET_HEARTS} hearts to fill the Love Meter!
                </p>

                {/* Love Meter */}
                <div className="max-w-md mx-auto">
                    <div className="glass-pink rounded-full h-8 overflow-hidden shadow-lg">
                        <div
                            className="h-full bg-gradient-to-r from-valentine-red to-kawaii-darkpink transition-all duration-500 flex items-center justify-center"
                            style={{ width: `${(caughtCount / TARGET_HEARTS) * 100}%` }}
                        >
                            {caughtCount > 0 && (
                                <span className="text-white font-bold text-sm">
                                    {caughtCount}/{TARGET_HEARTS} 💖
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Game area */}
            <div className="absolute inset-0 z-10">
                {hearts.map(heart => (
                    <div
                        key={heart.id}
                        onClick={() => catchHeart(heart.id)}
                        className="absolute cursor-pointer transform hover:scale-125 transition-transform duration-150 select-none"
                        style={{
                            left: `${heart.x}%`,
                            top: `${heart.y}%`,
                            fontSize: `${heart.size}px`,
                        }}
                    >
                        ❤️
                    </div>
                ))}
            </div>

            {/* Game Complete Modal */}
            {gameComplete && (
                <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/30 backdrop-blur-sm">
                    <div className="glass-pink rounded-kawaii p-12 max-w-md mx-6 text-center shadow-2xl transform scale-100 animate-[bounce_0.5s_ease-in-out]">
                        <div className="text-8xl mb-6">🎉</div>
                        <h3 className="font-dancing text-5xl text-valentine-red mb-4">
                            Level Complete!
                        </h3>
                        <p className="font-quicksand text-xl text-gray-800 mb-8">
                            You caught all the hearts! 💖
                        </p>
                        <button
                            onClick={handleContinue}
                            onMouseEnter={() => soundManager.playSound('button-hover')}
                            className="bg-valentine-red hover:bg-valentine-rose text-white font-quicksand font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
                        >
                            Continue Journey ✨
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
