if (!document.getElementById("copy-image-helper-button")) {
    const button = document.createElement("button");
    button.id = "copy-image-helper-button";
    button.style.display = "none";
    document.body.appendChild(button);
    button.addEventListener("click", async () => {
        const img = document.querySelector("img:hover");
        if (!img) {
            alert("Наведи курсор на зображення!");
            return;
        }
        try {
            const response = await fetch(img.src, { mode: "cors" });
            const blob = await response.blob();
            const bitmap = await createImageBitmap(blob);

            const canvas = document.createElement("canvas");
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(bitmap, 0, 0);
            canvas.toBlob(async (pngBlob) => {
                try {
                    await navigator.clipboard.write([
                        new ClipboardItem({ "image/png": pngBlob }),
                    ]);
                    console.log(
                        "Зображення скопійовано в буфер у форматі PNG!"
                    );
                } catch (err) {
                    console.error("❌ Помилка запису у буфер:", err);
                    alert("Не вдалося скопіювати зображення.");
                }
            }, "image/png");
        } catch (err) {
            console.error("❌ Помилка завантаження:", err);
            alert("Не вдалося завантажити зображення.");
        }
    });
}
chrome.runtime.onMessage.addListener((message) => {
    if (message.action === "copy-image") {
        const button = document.getElementById("copy-image-helper-button");
        if (button) {
            button.click();
        }
    }
});
