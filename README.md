# English for work

A free app to practise spoken English, vocabulary, grammar and meeting phrases. No server, no accounts, no API keys.

## Put it online with GitHub Pages
1. Create a new **public** repository on GitHub, for example `english-for-work`.
2. Choose **Add file > Upload files**, drag in every file from this folder, and press **Commit changes**.
3. Open **Settings > Pages**. Under **Branch**, choose `main` and `/ (root)`, then press **Save**.
4. After a minute or two the app is at `https://YOUR-USERNAME.github.io/english-for-work/`.

Open it in **Chrome or Edge** and allow the microphone when asked.

## Add new words
Open `words.js`, press the pencil icon, and add one line per word:

    negotiate|v|discuss to reach a deal|We negotiated a lower price.

Types: `v` verb, `a` adjective, `n` noun, `p` phrasal verb, `i` idiom, `d` linking word or adverb. The app teaches 8 new words a day, from top to bottom.

## Files
| File | What it holds |
| --- | --- |
| `index.html` | Page and styles |
| `app.js` | How the app works |
| `web.js` | Free replacements for the Claude features |
| `words.js` | The big word list |
| `data.js` | Phrases, sounds, grammar, scenes, book links |
| `books.json` | Two public-domain books |

## Privacy
Progress stays in your browser. "Say it" uses the browser's speech recognition; Chrome sends that audio to Google to turn it into text. Looking up a word that is not in the list sends the word to dictionaryapi.dev.

## Test on your computer
Run `python3 -m http.server` in this folder and open `http://localhost:8000`. Opening `index.html` by double-click does not load the books.
