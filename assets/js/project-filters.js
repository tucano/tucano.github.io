const filter = document.getElementById('project-tag');
const status = document.getElementById('project-filter-status');
const projects = [...document.querySelectorAll('[data-project-tags]')];

function showProjects() {
    const tag = filter.value;
    let visible = 0;
    for (const project of projects) {
        project.hidden = tag !== '' && !project.dataset.projectTags.split(' ').includes(tag);
        if (!project.hidden) visible++;
    }
    status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
}

const selectedTag = new URLSearchParams(location.search).get('tag');
if ([...filter.options].some(option => option.value === selectedTag)) {
    filter.value = selectedTag;
}
filter.closest('.project-filter').hidden = false;
showProjects();

filter.addEventListener('change', () => {
    const url = new URL(location.href);
    if (filter.value) {
        url.searchParams.set('tag', filter.value);
    } else {
        url.searchParams.delete('tag');
    }
    history.replaceState(history.state, '', url);
    showProjects();
});
