# Student voices inbox

Paste forum comments here by hand. A site engineer turns each accepted entry
into `data/student-voices/<university id>.json`, and the pre-commit gate
`scripts/check-student-voices.mjs` checks every rule below.

We never scrape. Reddit and Quora block bots in robots.txt, so every comment
comes from a person reading the thread.

## Rules

- Paste the comment text exactly as posted. Do not fix spelling, shorten or reword it.
- Text only. No screenshots.
- Include negative and mixed comments too, not only praise. A university with
  3 or more comments needs at least one negative or mixed one, and positives
  can be at most 70% once there are 4 or more. This applies to each programme
  too.
- Skip a comment if it:
  - names a person (a student, counsellor or staff member);
  - shares contact details (phone, email, WhatsApp, a link);
  - comes from a coaching, admission or agency account;
  - is longer than 15 words;
  - mentions money in any form (a rupee sign, Rs, INR, lakh or lac, a figure
    like 80k or 1.2L, or any amount of 4 or more digits such as 1,50,000);
  - contains a dash (the long dashes, which our pages never print);
  - names a website or a coaching or admission brand, or contains a link or
    domain of any kind (including short links such as bit.ly);
  - names a user in any way ("u/name", "u\name", "@name", "user rahul_mba",
    "reddit user ..."), or spells out a link ("bit dot ly");
  - mentions money in Hindi (lakh, crore, hazaar, rupaye) or in Hindi digits;
  - names any of these sites, in any spelling or spacing: CollegeVidya,
    Shiksha, Careers360, Jaro Education, Padhaao, AdmissionDiy, SamarthEdu,
    KollegeApply, PWMedharthi, DistanceEducationSchool, DistanceEducation360,
    MBADistanceEducation, OnlineUniversities, CollegeDekho. Note that a plain
    phrase like "online universities" or "college dekho" counts.

  Pick a different comment rather than cutting one down or editing it.
- Never record the commenter's username. Note the community (for example the
  subreddit), not the person.
- Allowed sources: reddit.com, quora.com, youtube.com (youtu.be). Nothing else.
- Link to the thread, never to a person:
  - Reddit: the thread link (`reddit.com/r/<subreddit>/comments/...`), never a `/user/` or `/u/` link.
  - Quora: the question link itself (`quora.com/<question-slug>`). Never an answer link
    (`.../answer/<name>`): it has the writer's name in it. Never a `/profile/` link.
  - YouTube: the video link (`youtube.com/watch?v=...` or `youtu.be/...`), never a channel
    link (`/channel/`, `/c/`, `/user/` or `/@name`).
- Trim every link before you paste it:
  - YouTube: delete everything after the video id. A link copied from the address bar
    often ends in `&ab_channel=<channel name>`, which names a person; it gets rejected.
    Keep only `youtube.com/watch?v=<id>` (a `&t=` timestamp is fine) or `youtu.be/<id>`.
  - Reddit: delete everything from the `?` onwards (for example `?utm_source=share`).
  - Quora: delete everything from the `?` onwards; only `?share=1` is accepted.
  - Never paste a link with a name before the site (`name@reddit.com`).

## How to fill in an entry

Copy the block below once per comment.

- **University id:** as in the page URL `/universities/{id}`, for example `amity-university-online`
- **Programme:** MBA, BBA, BCA, MCA, B.Com, M.Com, MA, MSc, BSc or BA as the university lists it, or `general` if the comment is about the university as a whole
- **Platform:** Reddit, Quora or YouTube
- **Community:** the subreddit (for example `r/Indian_Academia`), Quora space or topic, or YouTube video title
- **Thread URL:** the link to the thread (Reddit), the question (Quora) or the video (YouTube); never an answer link or a profile
- **Posted:** month and year the comment was posted, for example `March 2026`
- **Tone (required):** positive / negative / mixed. Pick one. Mixed means the comment has both a good and a bad point.
- **Comment (verbatim):**

> paste here

---

## Entries

<!-- Add entries below this line. Newest at the top. -->
