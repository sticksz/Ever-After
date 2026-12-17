# Ever After

A responsive React + Vite wedding invitation website, personalized with the locally supplied wedding photographs.

The invitation is split into separate pages: `/` for the landing page, `/story` for the couple's story, `/details` for the schedule and venues, `/gallery` for photographs, and `/rsvp` for replies.

## Run locally

```sh
npm install
npm run dev
```

If Vite reports that another dev process is already running, use the URL printed by that existing process rather than starting a duplicate.

Use `npm run build` to generate the production site in `dist/`.

## Personalize

Edit `src/weddingData.js` to update names, dates and reply deadline, locations, schedule, story, gallery, contact links, and photo paths. The current reply-by date is a suggested placeholder. Wedding photographs live in `Images/`. Update the page title and social-sharing metadata in `index.html` too.

The date and time zone in `wedding.date.iso` drive both live countdowns. RSVP replies open a prefilled WhatsApp message for each number in `wedding.contact.whatsappNumbers`; guests must tap Send in WhatsApp and repeat for each recipient. The site does not store replies or send messages automatically. On submit, a `wedding-rsvp` browser event is also dispatched with the submitted details.
# Ever-After
