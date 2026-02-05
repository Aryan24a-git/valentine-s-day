import { useState } from 'react';
import { soundManager } from '../utils/soundManager';

interface ImageCarouselProps {
    onComplete: () => void;
}

const images = [
    {
        emoji: '🌹',
        title: 'Our First Date',
        song: 'song1',
        description: 'The moment I knew you were special',
        bgImage: '/images/first-date.png',
        bgColor: 'from-orange-300 via-pink-300 to-rose-300', // Fallback gradient
    },
    {
        emoji: '🌙',
        title: 'Stargazing Together',
        song: 'song2',
        description: 'Under the moonlight, everything felt perfect',
        bgImage: '/images/stargazing.png',
        bgColor: 'from-indigo-400 via-purple-400 to-blue-400', // Fallback gradient
    },
    {
        emoji: '☕',
        title: 'Coffee & Conversations',
        song: 'song3',
        description: 'Hours felt like minutes with you',
        bgImage: '/images/coffee-date.png',
        bgColor: 'from-amber-300 via-yellow-300 to-orange-300', // Fallback gradient
    },
];

export default function ImageCarousel({ onComplete }: ImageCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [imageLoaded, setImageLoaded] = useState<boolean[]>([false, false, false]);

    const nextImage = () => {
        soundManager.playSound('whoosh');
        const newIndex = (currentIndex + 1) % images.length;
        setCurrentIndex(newIndex);
        soundManager.playMusic(images[newIndex].song);
    };

    const prevImage = () => {
        soundManager.playSound('whoosh');
        const newIndex = (currentIndex - 1 + images.length) % images.length;
        setCurrentIndex(newIndex);
        soundManager.playMusic(images[newIndex].song);
    };

    const goToImage = (index: number) => {
        soundManager.playSound('whoosh');
        setCurrentIndex(index);
        soundManager.playMusic(images[index].song);
    };

    const handleContinue = () => {
        soundManager.playSound('button-click');
        soundManager.stopAllMusic();
        setTimeout(() => onComplete(), 300);
    };

    // Auto-play first song on mount
    useState(() => {
        setTimeout(() => soundManager.playMusic(images[0].song), 500);
    });

    const currentImage = images[currentIndex];
    const hasImage = imageLoaded[currentIndex];

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-kawaii-lightpink via-valentine-blush to-kawaii-peach p-6">
            <div className="max-w-4xl w-full">
                {/* Main carousel */}
                <div className="glass-pink rounded-kawaii p-8 md:p-12 shadow-2xl">
                    <h2 className="font-dancing text-4xl md:text-5xl text-valentine-red text-center mb-8">
                        Our Memories 💕
                    </h2>

                    {/* Image display */}
                    <div className="relative mb-8">
                        <div
                            className={`relative rounded-2xl shadow-lg text-center min-h-[400px] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${currentImage.bgColor}`}
                        >
                            {/* Background image (if available) */}
                            {hasImage && (
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${currentImage.bgImage})`,
                                    }}
                                />
                            )}

                            {/* Hidden image to detect loading */}
                            <img
                                src={currentImage.bgImage}
                                alt=""
                                className="hidden"
                                onLoad={() => {
                                    const newLoaded = [...imageLoaded];
                                    newLoaded[currentIndex] = true;
                                    setImageLoaded(newLoaded);
                                }}
                                onError={() => {
                                    const newLoaded = [...imageLoaded];
                                    newLoaded[currentIndex] = false;
                                    setImageLoaded(newLoaded);
                                }}
                            />

                            {/* Blur overlay */}
                            <div
                                className="absolute inset-0 backdrop-blur-sm bg-white/5"
                                style={{
                                    backdropFilter: 'blur(5px)',
                                    WebkitBackdropFilter: 'blur(5px)',
                                }}
                            />

                            {/* Content on top of blurred background */}
                            <div className="relative z-10 p-12">
                                <div className="text-9xl mb-6 animate-float drop-shadow-2xl">
                                    {currentImage.emoji}
                                </div>
                                <h3 className="font-dancing text-3xl md:text-4xl text-valentine-red mb-4 drop-shadow-lg">
                                    {currentImage.title}
                                </h3>
                                <p className="font-quicksand text-lg md:text-xl text-gray-800 italic font-semibold drop-shadow-md">
                                    {currentImage.description}
                                </p>

                                {/* Music indicator */}
                                <div className="mt-8 flex items-center gap-3 text-kawaii-darkpink justify-center">
                                    <span className="text-2xl animate-pulse">🎵</span>
                                    <span className="font-quicksand text-sm font-semibold">Now Playing...</span>
                                </div>
                            </div>
                        </div>

                        {/* Navigation arrows */}
                        <button
                            onClick={prevImage}
                            onMouseEnter={() => soundManager.playSound('button-hover')}
                            className="absolute left-2 md:left-0 md:-translate-x-4 top-1/2 -translate-y-1/2 bg-valentine-red hover:bg-valentine-rose text-white w-14 h-14 md:w-12 md:h-12 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 text-2xl font-bold z-20"
                        >
                            ←
                        </button>
                        <button
                            onClick={nextImage}
                            onMouseEnter={() => soundManager.playSound('button-hover')}
                            className="absolute right-2 md:right-0 md:translate-x-4 top-1/2 -translate-y-1/2 bg-valentine-red hover:bg-valentine-rose text-white w-14 h-14 md:w-12 md:h-12 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 text-2xl font-bold z-20"
                        >
                            →
                        </button>
                    </div>

                    {/* Dot indicators */}
                    <div className="flex justify-center gap-3 mb-8">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToImage(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-valentine-red w-8'
                                    : 'bg-gray-300 hover:bg-gray-400'
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Continue button */}
                    <div className="text-center">
                        <button
                            onClick={handleContinue}
                            onMouseEnter={() => soundManager.playSound('button-hover')}
                            className="bg-valentine-red hover:bg-valentine-rose text-white font-quicksand font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
                        >
                            Continue to Final Surprise ✨
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
