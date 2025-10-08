document.getElementById("no-cors").addEventListener("click", () => {
    fetch("http://localhost:3000/nocors")
        .then((res) => res.json())
        .then((data) => console.log("✅ Success (no-cors):", data))
        .catch((error) => console.error("❌ CORS error (no-cors):", error));
});

document.getElementById("with-cors").addEventListener("click", () => {
    fetch("http://localhost:3000/data")
        .then((res) => res.json())
        .then((data) => console.log("✅ Success (with-cors):", data))
        .catch((error) => console.error("❌ Error (with-cors):", error));
});
