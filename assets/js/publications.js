const publications = document.getElementById('orcid-publications');
const publicationsStatus = document.getElementById('publications-status');
const publicationsList = document.getElementById('publications-list');
const publicationsFallback = document.getElementById('publications-fallback');
const orcid = publications.dataset.orcid;
const cardTemplate = document.getElementById('publication-card');

function setPublicationDate(footer, date) {
    const year = date?.year?.value;
    if (!year) {
        footer.remove();
        return;
    }

    const time = footer.querySelector('time');
    const month = date.month?.value;
    const day = month && date.day?.value;
    time.dateTime = [year, month, day].filter(Boolean).join('-');
    time.textContent = year;
    if (month) {
        const fullDate = new Date(`${year}-${month}-${day || '01'}T00:00:00Z`);
        if (!Number.isNaN(fullDate.getTime())) {
            time.textContent = fullDate.toLocaleDateString(document.documentElement.lang || 'en', {
                year: 'numeric',
                month: 'long',
                day: day ? 'numeric' : undefined,
                timeZone: 'UTC',
            });
        }
    }
}

function publicationCard(work) {
    const title = work?.title?.title?.value;
    if (!title) return null;

    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.querySelector('h2').textContent = title;

    const summary = card.querySelector('.entry-content');
    const journal = work['journal-title']?.value;
    if (journal) {
        summary.querySelector('p').textContent = journal;
    } else {
        summary.remove();
    }
    setPublicationDate(card.querySelector('.entry-footer'), work['publication-date']);

    const link = card.querySelector('.entry-link');
    try {
        const url = new URL(work.url?.value);
        if (['https:', 'http:'].includes(url.protocol)) {
            link.href = url.href;
            link.setAttribute('aria-label', `post link to ${title}`);
        }
    } catch {
        // ORCID works may have no URL.
    }
    if (!link.hasAttribute('href')) link.remove();
    return card;
}

function showPublicationsFallback(message) {
    const profile = document.createElement('a');
    profile.href = `https://orcid.org/${orcid}`;
    profile.textContent = 'View the ORCID profile';
    publicationsStatus.replaceChildren(`${message} `, profile, '.');
    publicationsFallback.hidden = false;
}

async function loadPublications() {
    publicationsStatus.hidden = false;
    publicationsStatus.textContent = 'Loading publications from ORCID…';
    publicationsFallback.hidden = true;
    try {
        const response = await fetch(`https://pub.orcid.org/v3.0/${orcid}/works`, {
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout?.(10000),
        });
        if (!response.ok) throw new Error(`ORCID returned HTTP ${response.status}`);

        const { group } = await response.json();
        const cards = group.map(entry => publicationCard(entry['work-summary']?.[0])).filter(Boolean);
        if (!cards.length) {
            showPublicationsFallback('No publications were found on ORCID.');
            return;
        }

        publicationsList.replaceChildren(...cards);
        publicationsStatus.textContent = '';
        publicationsStatus.hidden = true;
    } catch {
        showPublicationsFallback('Could not load publications from ORCID.');
    }
}

loadPublications();
