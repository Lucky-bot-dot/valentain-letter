function sayYes() {
    document.body.innerHTML = `
        <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#ff4e8a;color:white;font-family:Arial;text-align:center;">
            <div>
                <h1>YAY!!! 💖🎉</h1>
                <p>You just made me the happiest person alive 🥰</p>
            </div>
        </div>
    `;
}

document.getElementById("yesBtn").addEventListener("click", sayYes);

const noBtn = document.getElementById("noBtn");

document.addEventListener("mousemove", function () {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});
