const form = document.getElementById("paper-filters");
const filters = [...form.querySelectorAll("select")];
const papers = [...document.querySelectorAll(".paper")];

function filterPapers(updateURL) {
    const url = new URL(location.href);
    let count = 0;
    for (const paper of papers) {
        paper.hidden = filters.some(({name, value}) =>
            value && !paper.dataset[name].split(" ").includes(value));
        if (!paper.hidden) count++;
    }
    form.querySelector('[role="status"]').textContent = count
        ? `${count} of ${papers.length} publications`
        : "No publications match these filters.";
    form.querySelector("button").disabled = filters.every(filter => !filter.value);
    if (updateURL) {
        for (const {name, value} of filters) {
            if (value) url.searchParams.set(name, value);
            else url.searchParams.delete(name);
        }
        url.hash = "";
        history.replaceState(history.state, "", url);
    }
}

const params = new URLSearchParams(location.search);
for (const filter of filters) {
    filter.value = params.get(filter.name) || "";
    if (filter.selectedIndex < 0) filter.selectedIndex = 0;
}
form.addEventListener("change", () => filterPapers(true));
form.addEventListener("reset", event => {
    event.preventDefault();
    for (const filter of filters) filter.selectedIndex = 0;
    filterPapers(true);
});
form.hidden = false;
filterPapers(false);

for (const button of document.querySelectorAll("[data-doi]")) {
    if (!navigator.clipboard?.writeText) continue;
    button.hidden = false;
    button.addEventListener("click", async () => {
        const status = button.parentElement.querySelector('[role="status"]');
        try {
            await navigator.clipboard.writeText(button.dataset.doi);
            status.textContent = "DOI copied";
        } catch {
            status.textContent = "Select the DOI to copy it manually.";
        }
    });
}
