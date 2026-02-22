// 💖 ตั้งค่าวันที่ 24 ธันวาคม 2025
const startDate = new Date("2025-12-24T00:00:00").getTime();

function updateTimer() {
    const now = new Date().getTime();
    const distance = now - startDate;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
}

setInterval(updateTimer, 1000);
updateTimer(); 

// 💌 แอนิเมชันเปิด/ปิด จดหมายรัก
const btn = document.getElementById("surpriseBtn");
const hiddenMsg = document.getElementById("hiddenMessage");

btn.addEventListener("click", () => {
    hiddenMsg.classList.toggle("show");
    if (hiddenMsg.classList.contains("show")) {
        btn.innerHTML = "ปิดจดหมาย 🙈";
    } else {
        btn.innerHTML = "เปิดอ่านจดหมายรัก 💌";
    }
});

// ✨ สร้างเอฟเฟกต์หัวใจลอยที่พื้นหลัง
function createHearts() {
    const bg = document.getElementById("bg-hearts");
    const symbols = ["❤️", "💖", "✨", "🌸", "💎"];
    
    for (let i = 0; i < 25; i++) {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 5 + 8) + "s";
        heart.style.animationDelay = Math.random() * 5 + "s";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        
        bg.appendChild(heart);
    }
}

createHearts();