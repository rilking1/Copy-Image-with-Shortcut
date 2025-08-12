chrome.commands.onCommand.addListener((command) => {
    if (command === "copy-image") {
        chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
            chrome.tabs.sendMessage(tab.id, { action: "copy-image" });
        });
    }
});
