# Big Grimm is Watching

A static site for the UBC GMST 121 Fractured Fairy Tale Creative Project. An anonymous villager investigates the story of Little Red Riding Hood through satire and real environmental research. Big Grimm and the Huntsman's Association are fictional.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. Press Ctrl+C to stop the server. You can also open `index.html` directly in a browser. The site uses plain HTML, CSS, and JavaScript with no build step.

## Edit the project

- Edit the draft prompts inside `<div class="prose section">` in `articles/`. Each article includes its own references and related links.
- Edit the blogger's bio in `about.html`.
- For a site-wide rename, replace `Big Grimm is Watching` throughout the repository. `siteName` in `js/main.js` sets the visible header and tab title when JavaScript runs. The HTML contains the same name for browsers with scripting disabled.
- Update the bibliography on the homepage and in each relevant article when sources change. The Grimm citation has brackets for the assigned edition. Fill in the exact story title, collection, translator, editor, publisher, year, and page range as applicable. The WWF explainer uses an access date because the linked page has no verified publication date. The EEA briefing identifies its year in the briefing number.
- The dates on investigation previews and articles are fictional. The wolf-carbon scenario is a model, the wolf dental study concerns dietary responses to climate, and the fictional flood has no attribution study.

## Add an investigation

1. Copy an existing file in `articles/` to a new filename. Update the tab title, headline, date, category, description, image, prose, references, and related links.
2. Copy a preview card in `investigations.html` and update its link, image, date, and description. Add a homepage preview in `index.html` if it belongs among the featured investigations.
## Images and attribution

The SVG assets in `assets/images/` are original placeholders or decorative illustrations. To replace one, save your image in that folder and update each matching `src`, its dimensions, and meaningful alt text and captions. Pages in `articles/` use `../assets/images/`. Record the filename, creator, original URL, license, and required credit here when adding third-party images.

- `wolf-cover.jpg` is credited © Shutterstock by [WWF-Canada’s grey wolf profile](https://wwf.ca/stories/lprc-2025-species-profile-grey-wolf-canis-lupus/). The project’s reuse license has not been verified.
- `floods_europe_2021.jxl` and its JPEG fallback are credited to Action Press/Rex/Shutterstock by [The Guardian](https://www.theguardian.com/environment/2021/jul/16/climate-scientists-shocked-by-scale-of-floods-in-germany). The project’s reuse license has not been verified.
- `forest-wolf-cover.jpg` is a photograph by Hans Veth on Unsplash, credited by [Columbia Climate School](https://news.climate.columbia.edu/2020/12/15/reforestation-protect-wolves/).

## Deploy through GitHub Pages

Once you are ready to publish, commit and push the site files to your chosen branch. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch** and select that branch and **/ (root)**. Save, then open the URL shown in Pages after the deployment finishes. Relative paths allow the homepage, nested article pages, scripts, styles, and illustrations to work under the repository subdirectory.
