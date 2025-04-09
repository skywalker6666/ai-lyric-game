export function calculateScore(userLyrics: string[], correctLyrics: string[]): number {
    let score = 0;
    userLyrics.forEach((word, index) => {
        if (word && word.toLowerCase() === correctLyrics[index].toLowerCase()) {
            score += 10; // 每個正確詞 10 分
        }
    });
    return score;
}
