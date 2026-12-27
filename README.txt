PRAPTI BEE FARM - WEBSITE
Plain HTML, CSS and JavaScript. Nothing to install.

OPEN IT
  Unzip the folder, then double-click index.html.

EDIT IT
  1. Right-click the file, choose "Open with", then Notepad.
  2. Change the text between the quote marks.
  3. Save (Ctrl+S), then refresh the browser (F5).

  Phone, address, Facebook etc. .... js/settings.js
  Products, services, gallery ...... js/content.js
  Menu names and page text ......... js/text.js
  Articles ......................... js/articles.js
  Colours and design ............... css/styles.css (top of the file)
  Pictures ......................... images folder

  Keep a copy of a file before editing it. If the page says there is a typing
  mistake, a quote mark or comma is missing. Undo (Ctrl+Z) and save again.

CHANGE A PICTURE
  Copy the new photo into the images folder. Then type its exact file name
  (for example "my-honey.jpg") in place of the old one. Use names without spaces.
  Phone photos can record where they were taken. Remove the location, or send
  them through WhatsApp first, before putting them online.

MISSING PHOTOS
  Files in images starting with "add-" are placeholders. Copy your photo into the
  images folder, then in js/content.js change "add-honey.svg" (for example) to
  your photo's file name.

ADD A PRODUCT
  In js/content.js, copy one whole product from { to }, paste it after a comma,
  then give it a new "slug" (small letters and hyphens) and new text.

PUT IT ONLINE
  Upload everything in this folder to your web host. Set siteUrl in js/settings.js.

BEFORE PUBLISHING
  - Replace the "add-" placeholders with your photos.
  - Have the Nepali text and the articles checked, then set nepaliReviewed: true and
    change each checked article's status to "reviewed".
  - Fonts and icons licences are in the licences folder.
