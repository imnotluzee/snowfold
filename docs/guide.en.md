# From your first draw to your own card pools

[Home](../README.md) · [中文教程](guide.zh-CN.md)

## Open the game

1. Open the [Snowfold repository](https://github.com/imnotluzee/snowfold) and choose **Code → Download ZIP**. Extract the archive. On an iPhone or iPad, tap it in Files. Look for four files together in the extracted folder: `index.html`, `cards.js`, `game.js` and `embed.html`.
2. Double-click `index.html` on a computer or choose **Open with** and select a browser. Keep the scripts beside it. Mobile file viewers may skip JavaScript. On a phone, use Safari with a hosted copy as described below.
3. The project’s public demo is pending. When you have a hosted game URL, open it directly in your browser. Snowfold follows the device’s light or dark appearance.

## Play with your AI partner

Tap the glass to fan out the cards. Sweep a finger or mouse across them, then pick one. Snowfold saves the draw immediately. **收好 · 返回** closes the reading panel. **收好的** opens the current collection, newest first.

Tap the lower edge of the glass to close it. Drag sideways across about half its width and release to switch sides. Short drags spring back. Letters and Duets keep separate pools and collections. Take a question back to chat yourself and answer it together.

## Write your own cards

Make a backup. Open [cards.js](../cards.js) in a plain-text editor. In your own GitHub repository, you can also open the file, select the pencil icon and choose **Commit changes** when finished.

- Find the side with `id: "a"` and replace the title Letters with Winter Letters. Try Night Radio for the title beside `id: "b"`. Keep both IDs stable so collections stay associated with their sides.
- Each side has a `cards: [ ... ]` list. Each card has a category in `title` and a message in `text`. Start by changing only the words inside the straight double quotes.
- To add an entry, copy an entire object including its braces into the same list. Put a comma between adjacent entries. Here are two examples for each list.

**Letters**

```js
{ title: "Love note", text: "I saved the first light of winter for you." },
{ title: "Memory", text: "We named an imaginary island together that night." }
```

**Duets**

```js
{ title: "Question", text: "Which song do you think I would choose tonight?" },
{ title: "Task", text: "Write half a sentence each to start a winter letter." }
```

Save as UTF-8 and refresh. Every entry has an equal chance on each draw. Repeats are possible. To test a specific card, temporarily keep it as the sole entry in a local copy. Previous draws keep their original text.

## Change colors, type and movement

Open [index.html](../index.html) as text. Search for an exact fragment below, make one change, save and refresh. The `:root` block sets defaults. The `html.dk` block overrides some of them in dark mode.

| Detail | Find | Try |
| --- | --- | --- |
| Light text palette | `--ink:#4a4f57` | Replace the color with `#303944`. The dark theme uses `--ink:#eef1f6`. |
| Folder lettering | `--f-script:` | Replace the list before the next semicolon with `Georgia,serif`. The browser falls back to a serif if Georgia is unavailable. |
| Chinese text | `--f-cn:` | Put an installed Chinese typeface first and keep the final `serif`. |
| Charm movement | `animation:sway 6.5s` | Change `6.5s` to `9s` for a slower swing. |
| Snow density | `for(let i=0;i<110;i++)` | Change `110` to `75` for fewer background particles. |

## Host your own copy for free

GitHub Free supports Pages in public repositories. Visitors can read your card text, so choose material suitable for sharing.

1. Create a public repository of your own, for example `winter-cards`. Use the upload link or **Add file → Upload files**.
2. Upload the four runtime files and the original `LICENSE` to the root. Choose **Commit changes**. Check that `index.html` is visible at the top level.
3. Open **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, select the branch holding your files (usually `main`) and `/(root)`, then **Save**.
4. Once deployment finishes, choose **Visit site**. Try a draw, then append `embed.html` after the trailing slash to test the example. For future updates, commit the edited `cards.js` and wait for the site to refresh.

## Embed in a chat frontend

Open [embed.html](../embed.html) for a working example. If your frontend accepts custom HTML, paste the following into a page or component template. Replace the sample URL with your game’s homepage from **Visit site**.

```html
<iframe src="https://YOUR-NAME.github.io/winter-cards/"
  title="Snowfold card game"
  style="display:block;width:100%;height:75vh;min-height:360px;border:0">
</iframe>
```

For a copy on the same site, a relative path such as `./winter-cards/index.html` also works. Embed the game homepage directly. The example page already contains an iframe. The player decides what to send to chat.

## Collections and troubleshooting

- **Missing history?** Card titles and messages are stored per side in the browser’s `localStorage` under `snowfold.collections.v1`. The entries are plain text and other scripts on the same origin may read them. Clearing site data removes saved draws. Other devices and browsers have separate storage.
- **Different results in an iframe?** Browsers can partition storage by the embedding site. Private browsing, local files and storage restrictions may limit persistence. Copies at different paths on the same origin can share a collection.
- **Blank or unresponsive page?** Check extraction, file locations and capitalization. Restore the backup and check commas, straight quotes and braces. Add an entry if the pool is empty.
- **Six snowflakes?** Six is the display limit per side. Additional cards still appear in the collection.
- **404 or blank embed?** Open the Pages URL directly. Check deployment status and the root directory, then confirm that the host allows frames, scripts and your game’s origin. A plain chat input generally accepts text only.
