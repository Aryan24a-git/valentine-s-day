// Sound Manager - Centralized audio management
class SoundManager {
    private sounds: Map<string, HTMLAudioElement> = new Map();
    private music: Map<string, HTMLAudioElement> = new Map();
    private isMuted: boolean = false;
    private volume: number = 0.5;

    constructor() {
        this.preloadSounds();
    }

    private preloadSounds() {
        // Preload sound effects
        const soundEffects = [
            'button-click',
            'button-hover',
            'letter-open',
            'letter-close',
            'heart-catch',
            'level-complete',
            'yay',
            'whoosh',
            'kiss', // Special sound for sending kisses
        ];

        soundEffects.forEach(name => {
            const audio = new Audio(`/sounds/${name}.mp3`);
            audio.volume = this.volume;
            audio.preload = 'auto';
            this.sounds.set(name, audio);
        });

        // Preload music tracks
        const musicTracks = ['song1', 'song2', 'song3', 'finale-song'];
        musicTracks.forEach(name => {
            const audio = new Audio(`/music/${name}.mp3`);
            audio.volume = this.volume * 0.6; // Music slightly quieter
            audio.preload = 'auto';
            audio.loop = false;
            this.music.set(name, audio);
        });
    }

    playSound(name: string) {
        if (this.isMuted) return;

        const sound = this.sounds.get(name);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(err => console.log('Sound play failed:', err));
        }
    }

    playMusic(name: string) {
        if (this.isMuted) return;

        // Stop all other music
        this.music.forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });

        const track = this.music.get(name);
        if (track) {
            track.currentTime = 0;
            track.play().catch(err => console.log('Music play failed:', err));
        }
    }

    stopAllMusic() {
        this.music.forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });
    }

    setVolume(vol: number) {
        this.volume = Math.max(0, Math.min(1, vol));
        this.sounds.forEach(audio => audio.volume = this.volume);
        this.music.forEach(audio => audio.volume = this.volume * 0.6);
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        return this.isMuted;
    }

    getMuted() {
        return this.isMuted;
    }
}

// Export singleton instance
export const soundManager = new SoundManager();
