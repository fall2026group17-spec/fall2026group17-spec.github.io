const index = document.querySelector('.file-index');
const code = index.querySelector('.file-index-code');
const title = index.querySelector('.file-index-title');
const type = index.querySelector('.file-index-type');

document.querySelectorAll('#files .files a').forEach(link => {
  function showFile() {
    const heading = link.closest('ul').previousElementSibling.textContent;
    const [assignment, name] = heading.split(' · ');
    code.textContent = assignment;
    title.textContent = name;
    type.textContent = link.textContent.trim().replace(/\s+/g, ' ');
  }

  link.addEventListener('pointerenter', showFile);
  link.addEventListener('focus', showFile);
});
