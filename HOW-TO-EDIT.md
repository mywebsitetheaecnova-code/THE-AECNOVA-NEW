# How to Edit Your Website — THE AECNOVA

You do not need to know how to code to update this website. Almost everything
you'll want to change lives in **one file**: `config.js`

## The golden rule
Open `config.js` in any plain text editor (Notepad, TextEdit, VS Code, etc).
Only edit the text **between the quote marks** ("   "). Don't delete commas,
colons, or curly braces `{ }` — those hold the structure together.

## Common edits

**Change your phone/WhatsApp number**
Find `contact:` near the top → edit `phoneDisplay` and `whatsappNumber`.
This updates every WhatsApp button and phone link across the whole site
automatically.

**Add a new service**
Find `services:` → copy one entire block (from `{` to the matching `}`),
paste it as a new entry, then edit the `title`, `short` description, and
`points` list. It will appear on the Home and Services pages automatically.

**Remove a service**
Delete its entire `{ ... }` block from the `services` list.

**Reorder services**
Cut a whole `{ ... }` block and paste it in a new position in the list.

**Add/edit a project**
Find `projects:` → copy a block, edit `name`, `location`, `description`,
and `tags`. Projects appear automatically on the Home and Projects pages.

**Add/edit an FAQ**
Find `faqs:` → copy a block with `q` (question) and `a` (answer), edit the text.

**Update the software list**
Find `software:` → add or remove items from the list, keeping each item
in quotes and separated by commas.

**Turn on testimonials**
Find `testimonials: []` → add entries like:
`{ quote: "...", name: "...", role: "...", company: "..." }`
(Testimonials are stored but not yet displayed on a page — a testimonials
section can be added to a page once you have real testimonials to include.)

## Things that require a developer
- Adding brand-new pages or sections not already on the site
- Connecting the contact form to an email inbox or CRM (`formEndpoint` in
  `config.js` marks where this connects)
- Major layout or design changes
- Replacing the logo/favicon (swap the file at `favicon.svg`, and
  update the "RS" mark in `main.js` if you get a real logo file)

## File map
- `config.js` — all editable text content (start here)
- `icons.js` — icon library (used by services; advanced)
- `main.js` — site behavior/rendering (advanced, avoid editing)
- `style.css` — colors, fonts, spacing (advanced — see `:root` at the
  top for the main color and font variables if you want to change the palette)
- `index.html`, `services.html`, `about.html`, `projects.html`, `process.html`,
  `why-us.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`
  — page structure (rarely needs editing since content is pulled from config.js)
