function analyzeText() {
    const text = document.getElementById("textInput").value.trim();
    const res = document.getElementById("result");

    if (!text) {
        res.innerHTML = "<p style='color:red'>Будь ласка, введіть текст!</p>";
        return;
    }

    const words = text.split(/\s+/);
    const vowels = text.match(/[аеєиіїоуюя]/gi) || [];
    const longest = words.reduce((a, b) => (b.length > a.length ? b : a));

    res.innerHTML = `
        <table>
            <tr><th>Кількість символів</th><td>${text.length}</td></tr>
            <tr><th>Кількість слів</th><td>${words.length}</td></tr>
            <tr><th>Кількість голосних</th><td>${vowels.length}</td></tr>
            <tr><th>Найдовше слово</th><td>${longest}</td></tr>
        </table>
    `;
}
