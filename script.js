function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const nextYear = currentYear + 1;
    const targetDate = new Date(nextYear, 0, 1, 0, 0, 0); // Jan 1st of next year

    // Update the Year display
    const yearDisplay = document.getElementById('target-year');
    if (yearDisplay) {
        yearDisplay.textContent = nextYear;
    }

    const diff = targetDate - now;

    if (diff <= 0) {
        // Happy New Year logic could go here, for now just reset to next
        // But since the requirement is to count to the *next* year based on current,
        // it will automatically jump to counting to 2028 when 2027 hits.
        // We might want to show "HAPPY NEW YEAR" for a bit, but let's stick to the core task first.
        return;
    }

    // Time calculations
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Update DOM
    updateValue('days', days);
    updateValue('hours', hours, 2);
    updateValue('minutes', minutes, 2);
    updateValue('seconds', seconds, 2);

    // Progress Bar Calculation
    // Total milliseconds in the current year
    const startOfYear = new Date(currentYear, 0, 1);
    const totalYearMillis = targetDate - startOfYear;
    const elapsedMillis = now - startOfYear;
    const percentage = (elapsedMillis / totalYearMillis) * 100;

    const progressBar = document.getElementById('year-progress');
    const progressText = document.getElementById('progress-percentage');

    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
    if (progressText) {
        progressText.textContent = `${percentage.toFixed(4)}% COMPLETE`; // High precision for that "moving" feel
    }

    // Total stats
    const totalHours = Math.floor(diff / (1000 * 60 * 60));
    const totalSeconds = Math.floor(diff / 1000);

    const totalHoursEl = document.getElementById('total-hours');
    const totalSecondsEl = document.getElementById('total-seconds');

    if (totalHoursEl) totalHoursEl.textContent = totalHours.toLocaleString();
    if (totalSecondsEl) totalSecondsEl.textContent = totalSeconds.toLocaleString();
}

function updateValue(id, value, padding = 0) {
    const element = document.getElementById(id);
    if (!element) return;

    // Only animate if value changed? 
    // For simple countdowns, just replacing text is fine, but formatting is key.
    const formattedValue = padding > 0 ? String(value).padStart(padding, '0') : value;
    element.textContent = formattedValue;
}

// Update immediately, then every interval
updateCountdown();
setInterval(updateCountdown, 100); // 100ms for smoother progress bar updates, though seconds only change every 1000ms
