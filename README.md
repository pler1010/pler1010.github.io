# Junkai Guo's Academic Homepage

Personal academic homepage for **Junkai Guo (郭军凯)**, built with the open-source [al-folio](https://github.com/alshedivat/al-folio) template and designed for GitHub Pages.

## Publish at `pler1010.github.io`

1. Sign in to GitHub and create a **public** repository named exactly `pler1010.github.io`.
2. Upload all files in this folder to that repository's `main` branch. If using Git locally:

   ```bash
   git init
   git add .
   git commit -m "Create academic homepage"
   git branch -M main
   git remote add origin https://github.com/pler1010/pler1010.github.io.git
   git push -u origin main
   ```

3. Open the repository's **Settings → Actions → General**. Under **Workflow permissions**, choose **Read and write permissions**, then save.
4. Open the **Actions** tab and wait for the `Deploy site` workflow to finish.
5. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select branch `gh-pages` and folder `/ (root)`, then save.
6. After the Pages deployment finishes, visit [https://pler1010.github.io](https://pler1010.github.io).

GitHub may take several minutes to publish the first version.

## Future updates

- **Profile photo:** add the image as `assets/img/prof_pic.jpg`, then set `profile.image: prof_pic.jpg` in `_pages/about.md`.
- **Publications:** add BibTeX entries to `_bibliography/papers.bib`, then replace the placeholder in `_pages/publications.md` with `{% bibliography %}`.
- **CV:** replace `assets/pdf/Junkai_Guo_CV.pdf` with a newer PDF, keeping the filename unchanged.
- **Homepage text:** edit `_pages/about.md`.
- **Projects:** add or edit Markdown files under `_projects/`.

## Local preview

The easiest local preview uses Docker:

```bash
docker compose pull
docker compose up
```

Then open the address shown in the terminal. Stop with `docker compose down`.

## License and template

The website uses [al-folio](https://github.com/alshedivat/al-folio), distributed under the MIT License. The original license is retained in `LICENSE`.
