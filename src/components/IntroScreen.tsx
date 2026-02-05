import { soundManager } from '../utils/soundManager';

interface IntroScreenProps {
    onStart: () => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
    const handleStart = () => {
        soundManager.playSound('button-click');
        setTimeout(() => onStart(), 300);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-kawaii-pink via-valentine-rose to-kawaii-purple relative overflow-hidden">
            {/* Floating hearts background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-4xl opacity-30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${8 + Math.random() * 4}s`,
                        }}
                    >
                        <span className="heart-float">💖</span>
                    </div>
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 text-center px-6 max-w-lg">
                <div className="glass-pink rounded-kawaii p-8 md:p-12 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                    {/* Cute character */}
                    <div className="text-8xl mb-6 animate-bounce-slow">
                        🎀
                    </div>

                    {/* Greeting */}
                    <h1 className="font-dancing text-5xl md:text-6xl text-white mb-4 drop-shadow-lg">
                        Hey Cutie! 💕
                    </h1>

                    <p className="font-quicksand text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                        I have a <span className="font-bold text-valentine-red animate-pulse-heart inline-block">surprise</span> for you...
                    </p>

                    {/* Start button */}
                    <button
                        onClick={handleStart}
                        onMouseEnter={() => soundManager.playSound('button-hover')}
                        className="bg-valentine-red hover:bg-valentine-rose text-white font-quicksand font-bold text-lg px-5 py-5 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 hover:shadow-2xl active:scale-95"
                    >
                        ✨ Start our Valentine's Journey ✨
                    </button>

                    {/* Sparkles */}
                    <div className="mt-6 flex justify-center gap-4 text-3xl">
                        <span className="animate-sparkle">✨</span>
                        <span className="animate-sparkle" style={{ animationDelay: '0.5s' }}>💫</span>
                        <span className="animate-sparkle" style={{ animationDelay: '1s' }}>✨</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
