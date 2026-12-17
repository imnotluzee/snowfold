# Your first draw

[Home](../README.md) · [中文教程](guide.zh-CN.md)

1. During private review, open the supplied Preview URL in a browser and sign in with a Vercel account that has project access. The public demo is pending.
2. Choose Code → Download ZIP in the repository and extract it. Keep index.html, embed.html, cards.js and game.js together. Open index.html in a desktop browser. On mobile, use the hosted page if the file viewer does not run JavaScript.
3. Tap the glass, brush the fan and pick a card. Picking saves it. Close the reading panel and use the collection button to read it again. Tap the lower glass to close the folder; drag across about half its width to switch sides.
4. Back up cards.js. With a plain-text editor, change the title beside each side ID. Keep IDs stable. In either cards array, copy a card object, separate adjacent objects with commas and edit its title and text. Example: `{ title: "Duet", text: "Write the second half of my winter poem." }`. Save as UTF-8 and refresh. Each draw samples with replacement. Existing collections retain their saved wording.
5. Once redistribution rights are confirmed, upload the four files together to a static directory you control. For GitHub Pages, put them at the root of a Pages-enabled repository, choose Settings → Pages → Deploy from a branch and select that branch and /(root). Open the generated URL. A public static host makes card text readable by visitors.
6. Open embed.html for a working example. In an HTML-enabled chat frontend use `<iframe src="./snowfold/index.html" title="Snowfold" style="width:100%;height:75vh;border:0"></iframe>`. Adjust the path, or supply your hosted URL. Carry prompts into chat manually.

Collections live in the browser under snowfold.collections.v1 and are separate for each face. Clearing site data removes them. Restricted embeds may only save for the session. If the page stops responding, restore the backup and check script paths and punctuation. For a blank embed, open its URL directly and check the host’s embedding policy. Six visible flakes is the visual limit; further draws still accumulate.
