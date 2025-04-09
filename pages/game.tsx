import { useEffect, useState } from 'react';
import LyricsFill from '../components/LyricsFill';
import MusicPlayer from '../components/MusicPlayer';
import { calculateScore } from '../utils/score_calculator';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Song {
    id: number;
    songUrl: string;
    correctLyrics: string[];
    hint: string;
}

interface EmotionResult {
    top_labels: Record<string, number>;
    emotion: Record<string, string>;
}

export default function Game() {
    const [songs, setSongs] = useState<Song[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userLyrics, setUserLyrics] = useState<string[]>([]);
    const [score, setScore] = useState<number | null>(null);
    const [emotion, setEmotion] = useState<EmotionResult | null>(null);
    const [loadingEmotion, setLoadingEmotion] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // 🔄 從 Spring Boot API 抓歌詞題庫
    useEffect(() => {
        fetch('http://localhost:8080/api/songs')
            .then(res => {
                console.log("📥 API 回傳狀態碼:", res.status);
                if (!res.ok) throw new Error(`API 回應失敗，狀態碼: ${res.status}`);
                return res.json();
            })
            .then(data => {
                console.log("🎵 取得歌曲資料:", data);
                if (!Array.isArray(data)) throw new Error("API 回傳格式錯誤，應為陣列");
                setSongs(data);
            })
            .catch(err => {
                console.error("❌ 載入題庫失敗:", err);
                setError(err.message);
            });
    }, []);

    const current = songs[currentIndex];
    if (!current || !current.correctLyrics) {
        return <LoadingSpinner />;
    }
    const handleSubmit = () => {
        if (!current) return;
        const newScore = calculateScore(userLyrics, current.correctLyrics);
        setScore(newScore);
    };

    const handleNext = () => {
        setUserLyrics([]);
        setScore(null);
        setEmotion(null);
        setCurrentIndex((prev) => (prev + 1) % songs.length);
    };

    const handleEmotion = async () => {
        if (!current) return;
        setLoadingEmotion(true);
        try {
            const res = await fetch(`http://localhost:5000/analyze?url=${encodeURIComponent(current.songUrl)}`);
            const data = await res.json();
            setEmotion(data);
        } catch (error) {
            console.error("分析失敗", error);
        } finally {
            setLoadingEmotion(false);
        }
    };

    if (!current) return <p className="p-4">載入中...</p>;

    return (
        <div className="text-center p-8">
            <h1 className="text-2xl font-bold mb-4">填詞挑戰</h1>
            <p className="text-gray-600 mb-2">提示：{current.hint}</p>
            <MusicPlayer songUrl={current.songUrl} />
            <LyricsFill
                userLyrics={userLyrics}
                setUserLyrics={setUserLyrics}
                length={current.correctLyrics.length}
            />
            <button
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
                onClick={handleSubmit}
            >
                確認填詞
            </button>

            {score !== null && (
                <div className="mt-6">
                    <p className="text-xl font-semibold">你的分數: {score}</p>
                    <button
                        onClick={handleNext}
                        className="mt-3 mr-3 px-4 py-2 bg-green-500 text-white rounded"
                    >
                        下一題
                    </button>
                    <button
                        onClick={handleEmotion}
                        className="mt-3 px-4 py-2 bg-purple-600 text-white rounded"
                    >
                        查看歌曲情緒分析
                    </button>
                </div>
            )}

            {loadingEmotion && <p className="mt-4">🎧 分析中，請稍候...</p>}

            {emotion && (
                <div className="mt-6 text-left max-w-xl mx-auto bg-gray-100 p-4 rounded">
                    <h2 className="text-lg font-semibold mb-2">🎭 情緒分析結果</h2>
                    <p className="mb-1">🧠 映射情緒：</p>
                    <ul className="list-disc pl-6 mb-3">
                        {Object.entries(emotion.emotion).map(([label, emo]) => (
                            <li key={label}>{label}: {emo}</li>
                        ))}
                    </ul>
                    <p className="mb-1">📊 YAMNet 原始預測：</p>
                    <ul className="list-decimal pl-6 text-sm text-gray-700">
                        {Object.entries(emotion.top_labels).map(([label, score]) => (
                            <li key={label}>{label}: {score.toFixed(4)}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
function setError(message: any) {
    throw new Error('Function not implemented.');
}

