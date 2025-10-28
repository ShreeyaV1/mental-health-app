const wellnessTips = [
    "Take 5 deep breaths - inhale for 4 counts, hold for 4, exhale for 4.",
    "Step outside for 2 minutes and feel the fresh air on your face.",
    "Drink a glass of water - hydration helps mood and focus.",
    "Write down 3 things you're grateful for today.",
    "Stretch your body for 30 seconds - release that tension.",
    "Text a friend or family member just to say hi.",
    "Take a 5-minute break from screens - rest your eyes.",
    "Listen to your favorite song and really focus on it.",
    "Do 10 jumping jacks to get your blood flowing.",
    "Remember: It's okay to not be okay. You're doing your best."
];

let selectedMood = null;

document.addEventListener('DOMContentLoaded', function() {
    loadMoodHistory();
    displayRandomTip();
    
    const moodButtons = document.querySelectorAll('.mood-btn');
    moodButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            moodButtons.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            selectedMood = parseInt(this.dataset.mood);
        });
    });
    
    document.getElementById('saveBtn').addEventListener('click', saveMoodEntry);
    document.getElementById('newTipBtn').addEventListener('click', displayRandomTip);
});

function saveMoodEntry() {
    if (selectedMood === null) {
        alert('Please select a mood rating first!');
        return;
    }
    
    const journal = document.getElementById('journal').value;
    const today = new Date().toLocaleDateString();
    let entries = JSON.parse(localStorage.getItem('moodEntries')) || [];
    
    const existingIndex = entries.findIndex(entry => entry.date === today);
    const newEntry = {
        date: today,
        mood: selectedMood,
        journal: journal,
        timestamp: new Date().toISOString()
    };
    
    if (existingIndex !== -1) {
        entries[existingIndex] = newEntry;
    } else {
        entries.push(newEntry);
    }
    
    if (entries.length > 30) {
        entries = entries.slice(-30);
    }
    
    localStorage.setItem('moodEntries', JSON.stringify(entries));
    
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected'));
    document.getElementById('journal').value = '';
    selectedMood = null;
    
    loadMoodHistory();
    alert('Your check-in has been saved! 💚');
}

function loadMoodHistory() {
    const entries = JSON.parse(localStorage.getItem('moodEntries')) || [];
    const historyContainer = document.getElementById('moodHistory');
    const averageContainer = document.getElementById('averageMood');
    
    if (entries.length === 0) {
        historyContainer.innerHTML = '<p style="color: #666;">No entries yet. Start tracking today!</p>';
        averageContainer.innerHTML = '';
        return;
    }
    
    const recentEntries = entries.slice(-7).reverse();
    historyContainer.innerHTML = recentEntries.map(entry => `
        <div class="mood-entry">
            <div class="date">${entry.date}</div>
            <div class="mood-value">${entry.mood}</div>
        </div>
    `).join('');
    
    const averageMood = (entries.reduce((sum, entry) => sum + entry.mood, 0) / entries.length).toFixed(1);
    averageContainer.innerHTML = `<strong>Your Average: ${averageMood}/10</strong>`;
}

function displayRandomTip() {
    const randomIndex = Math.floor(Math.random() * wellnessTips.length);
    document.getElementById('dailyTip').innerHTML = `<strong>💡 Tip:</strong><br>${wellnessTips[randomIndex]}`;
}
