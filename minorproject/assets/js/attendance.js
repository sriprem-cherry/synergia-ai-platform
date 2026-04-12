// attendance.js - Attendance Calculator feature

document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the page with the attendance calculator
    const calcContainer = document.getElementById('attendance-calculator');
    if (!calcContainer) return;

    // Elements
    const totalInput = document.getElementById('total-classes');
    const attendedInput = document.getElementById('attended-classes');
    const calcBtn = document.getElementById('calculate-btn');
    const targetInput = document.getElementById('target-percentage');

    const resultSection = document.getElementById('attendance-result');
    const percentageText = document.getElementById('attendance-percentage');
    const statusBadge = document.getElementById('attendance-status');
    const suggestionText = document.getElementById('attendance-suggestion');
    const progressFill = document.getElementById('attendance-progress-fill');

    // Calculate Function
    const calculateAttendance = () => {
        let total = parseInt(totalInput.value);
        let attended = parseInt(attendedInput.value);
        let targetPercentage = parseFloat(targetInput.value) || 75;

        // Validation (Step 10)
        if (isNaN(total) || isNaN(attended) || total < 0 || attended < 0) {
            showError("Fields cannot be negative or empty.");
            return;
        }
        
        if (attended > total) {
            showError("Attended classes cannot be greater than total classes.");
            return;
        }

        if (total === 0) {
            showError("Total classes cannot be zero.");
            return;
        }

        // Calculation (Step 3)
        let percentage = (attended / total) * 100;
        let formattedPercentage = percentage.toFixed(1); // Keep 1 decimal

        // Display Result (Step 5, 7)
        resultSection.style.display = 'block';
        percentageText.textContent = `${formattedPercentage}%`;
        progressFill.style.width = `${Math.min(percentage, 100)}%`;

        if (percentage >= targetPercentage) {
            // Status: Safe
            statusBadge.textContent = "Safe";
            statusBadge.className = "badge success-badge";
            percentageText.style.color = "var(--success-color)";
            progressFill.style.backgroundColor = "var(--success-color)";

            // Smart Suggestion (Step 6)
            let reqDecimal = targetPercentage / 100;
            let skip = Math.floor((attended / reqDecimal) - total);
            if (skip > 0) {
                suggestionText.innerHTML = `Great job! You can safely skip <strong>${skip}</strong> more ${skip === 1 ? 'class' : 'classes'} and stay above ${targetPercentage}%.`;
            } else {
                suggestionText.innerHTML = `You are exactly at safe limits. Do not skip the next class.`;
            }

        } else {
            // Status: Warning
            statusBadge.textContent = "Warning";
            statusBadge.className = "badge danger-badge";
            percentageText.style.color = "var(--danger-color)";
            progressFill.style.backgroundColor = "var(--danger-color)";

            // Smart Suggestion (Step 6)
            let reqDecimal = targetPercentage / 100;
            // Prevent division by zero if Target is somehow set to 100%
            if (reqDecimal >= 1) {
                suggestionText.innerHTML = `You need 100% attendance. You must attend all remaining classes to catch up!`;
            } else {
                let needed = Math.ceil((reqDecimal * total - attended) / (1 - reqDecimal));
                suggestionText.innerHTML = `You are running low! You need to attend <strong>${needed}</strong> more consecutive ${needed === 1 ? 'class' : 'classes'} to reach ${targetPercentage}%.`;
            }
        }
    };

    // Helper: Show validation error
    const showError = (message) => {
        resultSection.style.display = 'block';
        percentageText.textContent = "--%";
        percentageText.style.color = "var(--text-secondary)";
        progressFill.style.width = "0%";
        statusBadge.textContent = "Error";
        statusBadge.className = "badge warning-badge";
        suggestionText.innerHTML = `<span style="color: var(--danger-color);"><i class="fa-solid fa-triangle-exclamation"></i> ${message}</span>`;
    };

    // Listeners for real-time calculation (Step 7)
    targetInput.addEventListener('input', calculateAttendance);
    totalInput.addEventListener('input', calculateAttendance);
    attendedInput.addEventListener('input', calculateAttendance);
    calcBtn.addEventListener('click', calculateAttendance);
});
