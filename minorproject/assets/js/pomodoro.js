// pomodoro.js - Timer Logic

document.addEventListener('DOMContentLoaded', () => {
    const timerDisplay = document.getElementById('pomodoro-time');
    if (!timerDisplay) return;

    const startBtn = document.getElementById('pomodoro-start');
    const pauseBtn = document.getElementById('pomodoro-pause');
    const resetBtn = document.getElementById('pomodoro-reset');
    
    const uiStatus = document.getElementById('pomodoro-status');
    const uiSubtitle = document.getElementById('pomodoro-subtitle');
    const uiIcon = document.getElementById('pomodoro-icon');
    const uiBox = document.getElementById('pomodoro-timer');

    let FOCUS_TIME = 25 * 60;
    let BREAK_TIME = 5 * 60;
    
    let timeRemaining = FOCUS_TIME;
    let isFocusMode = true;
    let timerId = null;

    function updateDisplay() {
        let minutes = Math.floor(timeRemaining / 60);
        let seconds = timeRemaining % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Update document title for background tracking
        document.title = `${timerDisplay.textContent} - ${isFocusMode ? 'Focus' : 'Break'} | SynergiaAI`;
    }

    function toggleMode() {
        isFocusMode = !isFocusMode;
        timeRemaining = isFocusMode ? FOCUS_TIME : BREAK_TIME;
        
        if (isFocusMode) {
            uiStatus.textContent = "Focus Mode";
            uiSubtitle.textContent = "Stay focused and productive.";
            uiIcon.style.color = "var(--primary-color)";
            uiIcon.innerHTML = '<i class="fa-solid fa-stopwatch"></i>';
            uiBox.style.border = "1px solid var(--primary-color)";
            uiBox.style.background = "linear-gradient(135deg, var(--surface-color), rgba(59, 130, 246, 0.05))";
        } else {
            uiStatus.textContent = "Break Time!";
            uiSubtitle.textContent = "Relax and recharge your brain.";
            uiIcon.style.color = "var(--success-color)";
            uiIcon.innerHTML = '<i class="fa-solid fa-mug-hot"></i>';
            uiBox.style.border = "1px solid var(--success-color)";
            uiBox.style.background = "linear-gradient(135deg, var(--surface-color), rgba(16, 185, 129, 0.05))";
        }
        updateDisplay();
    }

    function tick() {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateDisplay();
        } else {
            // Timer hit zero
            toggleMode();
        }
    }

    startBtn.addEventListener('click', () => {
        if (!timerId) {
            timerId = setInterval(tick, 1000);
            startBtn.innerHTML = '<i class="fa-solid fa-play mr-2"></i> Running...';
            startBtn.disabled = true;
        }
    });

    pauseBtn.addEventListener('click', () => {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
            startBtn.innerHTML = '<i class="fa-solid fa-play mr-2"></i> Resume';
            startBtn.disabled = false;
        }
    });

    resetBtn.addEventListener('click', () => {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
        isFocusMode = true; // Hard reset back to focus
        timeRemaining = FOCUS_TIME;
        
        // Reset UI manually
        uiStatus.textContent = "Focus Mode";
        uiSubtitle.textContent = "Stay focused and productive.";
        uiIcon.style.color = "var(--primary-color)";
        uiIcon.innerHTML = '<i class="fa-solid fa-stopwatch"></i>';
        uiBox.style.border = "1px solid var(--primary-color)";
        uiBox.style.background = "linear-gradient(135deg, var(--surface-color), rgba(59, 130, 246, 0.05))";
        
        startBtn.innerHTML = '<i class="fa-solid fa-play mr-2"></i> Start';
        startBtn.disabled = false;
        
        updateDisplay();
        document.title = `Study Schedule - SynergiaAI`; // Return normal title
    });

    // Init
    updateDisplay();
});
