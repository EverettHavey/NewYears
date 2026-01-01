const timezoneSelect = document.getElementById('timezone-select');
const yearDisplay = document.getElementById('next-year');

function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const nextYear = currentYear + 1;
    yearDisplay.innerText = nextYear;

    const selectedZone = timezoneSelect.value;
    
    // Target date: Jan 1st of next year
    let targetDateString = `January 1, ${nextYear} 00:00:00`;
    
    let targetTime;
    let currentTime;

    if (selectedZone === 'local') {
        targetTime = new Date(targetDateString).getTime();
        currentTime = new Date().getTime();
    } else {
        // Get time in the specific timezone
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: selectedZone,
            year: 'numeric', month: 'numeric', day: 'numeric',
            hour: 'numeric', minute: 'numeric', second: 'numeric',
            hour12: false
        });

        // Calculate the difference by creating dates based on the zone
        const parts = formatter.formatToParts(new Date());
        const zoneNow = new Date(formatter.format(new Date()));
        
        targetTime = new Date(targetDateString).getTime();
        
        // We adjust for the offset difference between local and target
        const zoneDateString = formatter.format(new Date());
        currentTime = new Date(zoneDateString).getTime();
    }

    const diff = targetTime - currentTime;

    if (diff <= 0) {
        document.getElementById('countdown').innerHTML = "<h2>Happy New Year!</h2>";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = d.toString().padStart(2, '0');
    document.getElementById('hours').innerText = h.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = s.toString().padStart(2, '0');
}

// Update every second
setInterval(updateCountdown, 1000);
// Run immediately on load
updateCountdown();