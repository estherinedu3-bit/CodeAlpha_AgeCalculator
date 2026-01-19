function calculateDeepAge() {
    const dobValue = document.getElementById("dob").value;
    if (!dobValue) return;

    const dob = new Date(dobValue);
    const now = new Date();

    // Standard Age
    let y = now.getFullYear() - dob.getFullYear();
    let m = now.getMonth() - dob.getMonth();
    let d = now.getDate() - dob.getDate();

    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }

    // Update UI
    document.getElementById("yrs").innerText = y;
    document.getElementById("mths").innerText = m;
    document.getElementById("days").innerText = d;

    // Advanced Stats
    const totalMs = now - dob;
    const totalWeeks = Math.floor(totalMs / (1000 * 60 * 60 * 24 * 7));
    const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
    
    // Aesthetic Logic: Est. Heartbeats (avg 80bpm)
    document.getElementById("weeks").innerText = totalWeeks.toLocaleString();
    document.getElementById("hearts").innerText = (totalHours * 60 * 80).toLocaleString();

    // Progress Circle Logic (Current year progress)
    const nextBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    if (now > nextBday) nextBday.setFullYear(now.getFullYear() + 1);
    
    const diffDays = Math.ceil((nextBday - now) / (1000 * 60 * 60 * 24));
    const progress = ((365 - diffDays) / 365) * 100;

    document.getElementById("progressCircle").setAttribute("stroke-dasharray", `${progress}, 100`);
    document.getElementById("percentText").textContent = `${Math.round(progress)}%`;
    document.getElementById("countdown").innerText = `${diffDays} days to go`;
}
