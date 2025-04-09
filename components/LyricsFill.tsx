interface LyricsFillProps {
    userLyrics: string[];
    setUserLyrics: (lyrics: string[]) => void;
    length: number;
}

export default function LyricsFill({ userLyrics, setUserLyrics, length }: LyricsFillProps) {
    const handleChange = (index: number, value: string) => {
        const newLyrics = [...userLyrics];
        newLyrics[index] = value;
        setUserLyrics(newLyrics);
    };

    return (
        <div className="flex flex-wrap justify-center gap-2 mt-4">
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    type="text"
                    placeholder={`詞 ${index + 1}`}
                    value={userLyrics[index] || ""}
                    onChange={(e) => handleChange(index, e.target.value)}
                    className="px-2 py-1 border rounded w-24 text-center"
                />
            ))}
        </div>
    );
}
