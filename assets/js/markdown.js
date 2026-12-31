for (const actions of document.querySelectorAll(".markdown-actions")) {
    if (!navigator.clipboard?.writeText) continue;
    const button = actions.querySelector("button");
    const status = actions.querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener("click", async () => {
        button.disabled = true;
        status.textContent = "Copying…";
        try {
            const response = await fetch(actions.querySelector("a").href, { mode: "same-origin" });
            if (!response.ok) throw new Error("Markdown unavailable");
            await navigator.clipboard.writeText(await response.text());
            status.textContent = "Copied";
        } catch {
            status.textContent = "Open View Markdown to copy manually.";
        } finally {
            button.disabled = false;
        }
    });
}
