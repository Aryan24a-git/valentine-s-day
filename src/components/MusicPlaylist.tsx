import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/soundManager';

interface MusicPlaylistProps {
    onRestart: () => void;
}

export default function MusicPlaylist({ onRestart }: MusicPlaylistProps) {
    const [kissSent, setKissSent] = useState(false);

    // Auto-play finale song when this section loads
    useEffect(() => {
        setTimeout(() => {
            soundManager.playMusic('finale-song');
        }, 500);
    }, []);

    const sendKiss = () => {
        soundManager.playSound('kiss'); // Special kiss sound
        setKissSent(true);

        // Heart confetti
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#FF69B4', '#FF1744', '#FFB3D9'],
            shapes: ['circle'],
        });

        setTimeout(() => setKissSent(false), 2000);
    };

    const toggleMute = () => {
        soundManager.toggleMute();
        soundManager.playSound('button-click');
    };

    const handleRestart = () => {
        soundManager.playSound('button-click');
        soundManager.stopAllMusic();
        setTimeout(() => onRestart(), 300);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-valentine-rose via-kawaii-pink to-kawaii-purple p-6">
            <div className="max-w-2xl w-full">
                <div className="glass-pink rounded-kawaii p-8 md:p-12 shadow-2xl text-center">
                    {/* Header */}
                    <h2 className="font-dancing text-5xl text-white mb-8 drop-shadow-lg">
                        Our Love Playlist 🎵
                    </h2>

                    {/* Now Playing Card */}
                    <div className="bg-white/90 rounded-2xl p-8 mb-8 shadow-lg">
                        <div className="text-6xl mb-4 animate-pulse-heart">
                            🎧
                        </div>
                        <h3 className="font-quicksand text-2xl font-bold text-valentine-red mb-2">
                            Now Playing
                        </h3>
                        <p className="font-quicksand text-lg text-gray-700 mb-4">
                            Lo-Fi Love Beats 💕
                        </p>

                        {/* Pixel art music bars */}
                        <div className="flex justify-center gap-2 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <div
                                    key={i}
                                    className="w-3 bg-valentine-red rounded-full animate-pulse"
                                    style={{
                                        height: `${30 + Math.random() * 30}px`,
                                        animationDelay: `${i * 0.1}s`,
                                    }}
                                />
                            ))}
                        </div>

                        <p className="font-quicksand text-sm text-gray-600 italic">
                            "Every love song reminds me of you..."
                        </p>
                    </div>

                    {/* Send Kiss Button */}
                    <button
                        onClick={sendKiss}
                        onMouseEnter={() => soundManager.playSound('button-hover')}
                        disabled={kissSent}
                        className={`mb-6 font-quicksand font-bold text-xl px-10 py-5 rounded-full shadow-lg transform transition-all duration-300 ${kissSent
                            ? 'bg-gray-400 text-white scale-95'
                            : 'bg-valentine-red hover:bg-valentine-rose text-white hover:scale-110'
                            }`}
                    >
                        {kissSent ? '💋 Kiss Sent!' : '💋 Send a Kiss'}
                    </button>

                    {/* Kiss animation */}
                    {kissSent && (
                        <div className="text-6xl mb-6 animate-[float_1s_ease-out]">
                            😘💕
                        </div>
                    )}

                    {/* Sound control */}
                    <div className="mt-8">
                        <button
                            onClick={toggleMute}
                            onMouseEnter={() => soundManager.playSound('button-hover')}
                            className="bg-white/50 hover:bg-white/70 text-valentine-red font-quicksand px-6 py-3 rounded-full transition-all duration-300"
                        >
                            🔊 Sound Controls
                        </button>
                    </div>

                    {/* Final message */}
                    <div className="mt-12 glass rounded-2xl p-6">
                        <p className="font-dancing text-3xl text-white mb-4">
                            Thank you for being my Valentine! 💖
                        </p>
                        <p className="font-quicksand text-lg text-white/90">
                            You make every day feel like a celebration of love ✨
                        </p>

                        <div className="mt-6 flex justify-center gap-3 text-4xl">
                            <span className="animate-pulse-heart">💕</span>
                            <span className="animate-pulse-heart" style={{ animationDelay: '0.2s' }}>💖</span>
                            <span className="animate-pulse-heart" style={{ animationDelay: '0.4s' }}>💝</span>
                        </div>

                        {/* Restart button */}
                        <div className="mt-8">
                            <button
                                onClick={handleRestart}
                                onMouseEnter={() => soundManager.playSound('button-hover')}
                                className="bg-white/30 hover:bg-white/50 text-white font-quicksand font-bold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                            >
                                🔄 Re-Experience Journey
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
