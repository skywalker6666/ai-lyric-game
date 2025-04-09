import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>AI 填詞遊戲</h1>
      <p>聆聽歌曲並填入正確的歌詞，挑戰你的音樂知識！</p>
      <button onClick={() => router.push('/game')} style={{ padding: '10px 20px', fontSize: '16px' }}>
        開始遊戲
      </button>
    </div>
  );
}