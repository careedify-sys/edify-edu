# Student voices inbox

Paste forum comments here by hand. A site engineer turns each accepted entry
into `data/student-voices/<university id>.json`, and the pre-commit gate
`scripts/check-student-voices.mjs` checks every rule below.

We never scrape. Reddit and Quora block bots in robots.txt, so every comment
comes from a person reading the thread.

## Rules

- Paste the comment text exactly as posted. Do not fix spelling, shorten or reword it.
- Text only. No screenshots.
- Include negative and mixed comments too. Once a university (or one of its
  programmes) has 3 comments, at least one must be negative or mixed; from 4
  on, at most 70% may be positive.
- Never record the commenter's username. Note the community (for example the
  subreddit), not the person.
- Skip a comment, and pick another, if it:
  - is longer than 15 words;
  - names a person, or a user in any way: `u/name` (any slash), `@name`,
    "user rahul_mba", "user: ...", "username ...", "reddit user ...";
  - shares contact details: a phone number, email, WhatsApp or link;
  - comes from a coaching, admission or agency account;
  - names a website or a coaching or admission brand, or holds a link or
    domain of any kind, including short links (bit.ly) and spelled-out ones
    ("bit dot ly");
  - names any of these, in any spelling or spacing: CollegeVidya, Shiksha,
    Careers360, Jaro Education, Padhaao, AdmissionDiy, SamarthEdu,
    KollegeApply, PWMedharthi, DistanceEducationSchool, DistanceEducation360,
    MBADistanceEducation, OnlineUniversities, CollegeDekho. A plain phrase
    such as "online universities" or "shiksha" counts too;
  - mentions money in any form: ₹, Rs, INR, rupees, rupaye, lakh, lac, crore,
    thousand or hazaar/hazar/hajar after a number ("50 thousand", "fifty
    thousand"), a figure like 80k or 1.2L, any amount of 4 or more digits
    (1,50,000 or 1000), or digits in Hindi or another script. A year is
    fine ("joined in 2024", "the 2024-26 batch"), but in a comment about
    paying or fees, only a batch year passes ("paid for the 2024 batch");
  - contains a long dash;
  - mixes letters from two alphabets inside one word.

## Links

Use only reddit.com, quora.com or youtube.com (youtu.be), and copy the link
from the browser's address bar, never from an app's Share button. Mobile
links (`m.reddit.com`, `m.youtube.com`) are fine, and so are Quora Space and
Hindi links (`<space>.quora.com`, `hi.quora.com`).

1. Reddit: the thread address, `reddit.com/r/<subreddit>/comments/...`. A
   Share-button link (`reddit.com/r/<subreddit>/s/<code>`) is rejected: open
   it in the browser and copy the thread address instead. Delete everything
   from the `?` on, and any `#`.
2. Quora: the question address, `quora.com/<question-slug>`, never an answer
   link (`.../answer/<name>`, it has the writer's name in it) or a profile.
   Delete everything from the `?` on (only `?share=1` is accepted).
3. YouTube: `youtube.com/watch?v=<id>` or `youtu.be/<id>`. Delete everything
   after the video id, especially `&ab_channel=...` and the Share button's
   `?si=...`. Only a timestamp (`&t=42` or `&t=1m30s`) or a comment id
   (`&lc=...`) may stay. Never a channel link.
4. Never a profile link, a `#` part, or a name before the site
   (`name@reddit.com`).

## How to fill in an entry

Copy the block below once per comment.

- **University id:** as in the page URL `/universities/{id}`, for example `amity-university-online`
- **Programme:** MBA, BBA, BCA, MCA, B.Com, M.Com, MA, MSc, BSc or BA as the university lists it, or `general` if the comment is about the university as a whole
- **Platform:** Reddit, Quora or YouTube
- **Community:** the subreddit (for example `r/Indian_Academia`), Quora space or topic, or YouTube video title
- **Thread URL:** from the browser address bar, trimmed as in Links above
- **Posted:** month and year the comment was posted, for example `March 2026`
- **Tone (required):** positive / negative / mixed. Pick one. Mixed means the comment has both a good and a bad point.
- **Comment (verbatim):**

> paste here

---

## Entries

<!-- Add entries below this line. Newest at the top. -->
