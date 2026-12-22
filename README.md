# Kre8ify · Digital Marketing + AI programme (Faridabad)

Landing page for the 3-month offline programme. Plain HTML, CSS and JavaScript, with no build step.
Host the folder as it is (Vercel, Netlify, any web host). To preview it: `python3 -m http.server`.

```
index.html             all the words, plus the Google search data (JSON-LD) in the head
assets/css/site.css    styles; Kre8ify colour tokens at the top
assets/js/site.js      menu, revenue simulator, application form (settings at the top)
assets/brands/         client logos        assets/tools/  tool logos
assets/img/            mentor photos, Kre8ify logo, share.jpg (link preview / ad image)
```

## Before running ads

1. **Save your leads.** The form asks for name, phone and email, then opens WhatsApp with them filled in. If someone does not press send, you do not get the lead. Put a webhook URL in `leadEndpoint` in `assets/js/site.js` and every application is also sent there, with its UTM tags.
2. **Add tracking.** Paste the Meta Pixel and Google tag at the marker in `<head>`. The form already fires `Lead` and `generate_lead`.
3. **Check the placement claim.** "100% guaranteed placement*" appears in the page text, meta description and FAQ data. Have the written terms ready. If you need a softer line, search `index.html` for `placement` and use "placement support".
4. **Set the full address** of `share.jpg` in the `og:image` tag once the domain is live.

The programme is described as CPD-certified in text. Add the official CPD logo and provider number when you have them.
If you edit an FAQ answer, edit it in the JSON-LD block too.

## Campus photos

`hero-bg.webp`, the photo behind the first screen, is a lighter copy of `campus-3.webp`.
`assets/img/campus-1.webp` to `campus-4.webp` show &work, Sector 15. They come from its public listing on
coworkingers.com, so get &work's written permission before using them in ads, or replace the files with your own photos.
