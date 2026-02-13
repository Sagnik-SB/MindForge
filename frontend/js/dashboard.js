checkAuthProtection();

const userDisplay = document.getElementById('user-display');
const userData = JSON.parse(localStorage.getItem('user'));
if (userData) {
    userDisplay.innerText = `Welcome, ${userData.username}`;
}

async function fetchStats() {
    try {
        const token = getToken();
        if (!token) return;

        const headers = { 'Authorization': token };

        // Fetch Quiz Data
        const quizRes = await fetch(`${API_URL}/quiz`, { headers });
        const quizHistory = await quizRes.json();

        // Fetch Typing Data
        const typingRes = await fetch(`${API_URL}/typing`, { headers });
        const typingHistory = await typingRes.json();

        updateDashboard(quizHistory, typingHistory);
    } catch (err) {
        console.error("Error fetching stats:", err);
    }
}

function updateDashboard(quizData, typingData) {
    // 1. Stats
    const totalQuizzes = quizData.length;
    document.getElementById('total-quizzes').innerText = totalQuizzes;

    const wpmValues = typingData.map(d => d.wpm);
    const bestWpm = wpmValues.length ? Math.max(...wpmValues) : 0;
    document.getElementById('best-wpm').innerText = bestWpm;

    const accValues = typingData.map(d => d.accuracy);
    const avgAcc = accValues.length ? Math.round(accValues.reduce((a, b) => a + b, 0) / accValues.length) : 0;
    document.getElementById('avg-acc').innerText = `${avgAcc}%`;

    // 2. Chart (Last 5 Quiz Scores)
    const recentQuizzes = quizData.slice(0, 5).reverse(); // Show last 5, oldest to newest for chart L->R
    const chartContainer = document.getElementById('quiz-chart');
    chartContainer.innerHTML = '';

    if (recentQuizzes.length === 0) {
        chartContainer.innerHTML = '<p style="width: 100%; text-align: center; align-self: center;">No Data Available</p>';
    } else {
        recentQuizzes.forEach((q, i) => {
            const percentage = (q.score / q.total_questions) * 100;
            const barGroup = document.createElement('div');
            barGroup.className = 'bar-group';

            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${percentage}%`;

            const label = document.createElement('div');
            label.className = 'bar-label';
            label.innerText = `Q${i + 1}`;

            barGroup.appendChild(bar);
            barGroup.appendChild(label);
            chartContainer.appendChild(barGroup);
        });
    }

    // 3. Table (Recent Typing)
    const tableBody = document.querySelector('#typing-table tbody');
    tableBody.innerHTML = '';

    // Show last 5
    typingData.slice(0, 5).forEach(t => {
        const row = document.createElement('tr');
        const date = new Date(t.created_at).toLocaleDateString();
        row.innerHTML = `
            <td>${date}</td>
            <td style="color: var(--neon-red); font-weight: bold;">${t.wpm}</td>
            <td>${t.accuracy}%</td>
        `;
        tableBody.appendChild(row);
    });
}

fetchStats();
