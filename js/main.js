// Include the default name in HTML so the site also works without JavaScript.
const siteName = 'Big Grimm is Watching';

document.querySelectorAll('[data-site-name]').forEach(element => {
  element.textContent = siteName;
});
document.title = document.body.dataset.pageTitle
  ? document.body.dataset.pageTitle + ' | ' + siteName
  : siteName;
