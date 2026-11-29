GALAXSEA CRUISES & TOURS – WEBSITE FILES
=========================================

HOW TO PUT IT LIVE
Hosted on Cloudflare Pages. In the Cloudflare dashboard go to Workers & Pages >
Create > Pages > Upload assets, and upload this whole folder (keep the folders as
they are). Then add galaxseaeb.com under Custom domains. index.html is the home
page, 404.html is served automatically for missing pages, and _headers sets
security and caching headers.

BEFORE LAUNCH
1. Quote form (Web3Forms): open contact.html, find YOUR_WEB3FORMS_ACCESS_KEY
   and replace it with your access key from web3forms.com. Until then the form
   shows visitors an error asking them to call.
2. Google Search Console: add the site, then submit https://galaxseaeb.com/sitemap.xml
3. Bing Webmaster Tools: submit the same sitemap (this also feeds ChatGPT search and Copilot).
4. Google Business Profile: make sure the name, phone (732-613-8444) and
   website match the site exactly.
5. Review the 10 sample blog posts and the offers before publishing.

SEO / ANSWER-ENGINE FILES INCLUDED
sitemap.xml, robots.txt, llms.txt, blog/feed.xml (RSS), site.webmanifest,
favicon.ico + icons, assets/img/og-image.jpg (link preview image), _headers (Cloudflare Pages security and caching headers), privacy.html

ADDING A NEW BLOG POST
Copy any file in /blog, change the title, description, date and text, then add
it to blog/index.html, sitemap.xml, llms.txt and blog/feed.xml.

UPDATING CSS OR JS
Pages load assets/css/site.css?v=... and assets/js/site.js?v=... so browsers pick up
changes. After editing either file, change the v= value on every page.
