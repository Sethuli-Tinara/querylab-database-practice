# QueryLab

A browser-based practice workspace for Database Systems (5COSC020W). It includes 72 general multiple-choice questions and a 24-question mock paper based on the supplied logical ERD and city_library.books reference sheet.

## Open locally

Extract the folder and open `index.html` in a modern browser. No installation or internet connection is required. Progress is stored in the browser on this device. Browser settings can restrict local-file storage. If that happens, use a local server or GitHub Pages.

For a local server, open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the files **inside** this folder to the repository root. Keep `index.html`, `styles.css`, `app.js`, `questions.js` and the SVG files together.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your branch and **/(root)**, then save.
4. Wait for the Pages deployment and open the URL shown in the Pages settings.

GitHub Pages sites are generally public. Review the question content before publishing. This site does not upload individual progress or require an account.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Using the workspace

- Start a mixed quiz from Overview, or choose a topic and length in Practice quizzes.
- Open Mock paper for two sections, reference materials, an elapsed-time clock and explanations. The mock questions are original practice questions based on the archived reference sheet.
- Select an answer to see feedback and an explanation. Keys 1–4 also select answers.
- Review mistakes to retry missed questions. A correct answer removes a question from the mistake list.
- Progress shows submitted answers, completed quizzes and topic accuracy. Clear saved progress from the Progress page if needed.
- Topic quizzes use up to the number of questions available in that topic.

## Edit questions

The question bank is in `questions.js`. Each row contains the question, correct answer, three incorrect answers and an explanation. The app shuffles the choices when starting a quiz. Keep topic IDs and row ordering stable to preserve the meaning of saved question IDs.

Questions are original practice material informed by the topics in the supplied study archive. They are not official exam questions and coverage has not been verified against the full module syllabus.
