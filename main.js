function book(plan) {
    let phone = "213665764666";
    let msg = "مرحباً، أريد " + plan;
    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank");
}

function sendMsg() {
    alert("تم إرسال رسالتك ✅");
}

// Scroll
function scrollToSection() {
    document.getElementById("pricing").scrollIntoView({behavior: "smooth"});
}

// Countdown
let endDate = new Date().getTime() + (24 * 60 * 60 * 1000);

setInterval(function() {
    let now = new Date().getTime();
    let d = endDate - now;

    let h = Math.floor((d % (1000*60*60*24)) / (1000*60*60));
    let m = Math.floor((d % (1000*60*60)) / (1000*60));
    let s = Math.floor((d % (1000*60)) / 1000);

    document.getElementById("time").innerHTML =
        h + "س " + m + "د " + s + "ث";

    if (d < 0) {
        document.getElementById("countdown").innerHTML = "انتهى العرض ❌";
    }
}, 1000);
function book(plan) {
    let phone = "213665764666";

    let msg = `مرحباً 👋
أريد حجز: ${plan}

📍 الموقع:
📅 المدة:
💰 الميزانية:`;

    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank");
    
}