import { useState, useRef } from 'react';

interface MusicPlayerProps {
    songUrl: string;
}

export default function MusicPlayer({ songUrl }: MusicPlayerProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div>
            <audio ref={audioRef} src={songUrl}></audio>
            <button onClick={togglePlay} style={{ padding: '10px 20px' }}>
                {isPlaying ? '暫停' : '播放'}
            </button>
        </div>
    );
}
