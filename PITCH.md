# Pitch kit

Everything needed to walk a prospective client through this build. The site is the
artefact; this file is how you present it.

---

## 1. The 90-second screen recording

Record at 1440×900, dark room, no notifications. Mouse moves slowly — the site rewards
it. Speak over it; do not caption.

| Time | On screen | What you say |
|---|---|---|
| 0:00–0:08 | Hard refresh. Loader counts, wipes into the hero. | "This is a demo concept I built for an influencer marketing agency. Everything in it is fictional — I'll come back to that." |
| 0:08–0:20 | Sit on the hero. Move the mouse; the cursor and the card rail react. | "The whole page-load is one choreographed sequence — about two seconds, then it stops. Nothing moves after that unless you move." |
| 0:20–0:32 | Scroll slowly through the marquee and the service list. Hover two service rows so the preview plate tracks the cursor. | "Hover states are doing real work here — the preview follows the cursor on desktop and simply doesn't exist on touch." |
| 0:32–0:45 | Reach the campaign section. Scroll through the pinned horizontal run end to end. | "This section pins and scrubs horizontally as you scroll. On a phone it becomes an ordinary swipe carousel." |
| 0:45–0:55 | Creators page. Click two filters, then open one creator. Press Escape. | "Filtering is animated, the modal traps focus, and Escape closes it and puts focus back where it was." |
| 0:55–1:10 | **Open the brand skin control, bottom-left. Click through all four skins.** | "This is the part that matters for you. Six values change — and the photography changes with them, because none of it is stock. Your palette, in about a minute." |
| 1:10–1:20 | Resize the window down to phone width and scroll the hero. | "Mobile isn't a squashed desktop. Different composition, heavy effects switched off." |
| 1:20–1:30 | Open a case study, scroll to the results block. | "And this is the case-study template your real campaigns drop into." |

**Do not** narrate the stack. Nobody buys React.

---

## 2. What to send, in order

1. The live URL.
2. The 90-second recording.
3. `/build-notes` — send this **second**, as "the technical breakdown if you want it".

Three links, one message. Do not attach a zip and do not send a Figma file.

---

## 3. The five questions you will get

**"Can I change the content myself?"**
Today: content lives in twelve data files and a developer edits them. Say that plainly, then
say what it costs to add a CMS so they can edit it themselves. Do not pretend it is already
there.

**"Is this your real client work?"**
No — and say so first, before they ask. "It's a concept I built to show the standard I work
to. Every creator, campaign and number in it is invented, and the site says so in the footer."
Volunteering this buys you more trust than a fake case study ever will.

**"Can it look like our brand?"**
Open the skin control. Then offer to build their actual palette into it and send a private
link. That offer is what closes deals.

**"How long?"**
Quote in phases with dates, not a single number. Content-ready is what moves the date, and
say so now: "the build takes X weeks from the day copy and logos land."

**"Why so expensive?"**
Open `/build-notes` and scroll to the four bugs. "None of these threw an error. They were
found by driving the site in a browser. That is what the price is for." Then quote the
maintenance retainer.

---

## 4. Do not

- Present fictional campaigns as delivered work.
- Quote a Lighthouse score you have not measured on the deployed URL.
- Show localhost. Deploy first.
- Promise a CMS that is not built yet.
