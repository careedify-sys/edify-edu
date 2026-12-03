# MCA guides copy QA, chunks m01 and m05 (2026-12-03)

Scope: 22 files in data/mca-guides/ (ganpat-university-online and srinivas-university-online skipped as instructed). Each file cites audits/verify/{id}-online-mca-2026-12.md as verifySheet. Row numbers are the # column of that sheet. Fee, UGC-DEB, NAAC, NIRF and official-page rows are never used in guide copy.

Humanizer pass (humanizer:humanizer) over overview, structure text, learning text, fit, careers text and FAQ answers in all 22 files. Main tell found: false "from X to Y" ranges in 4 files, rewritten as plain lists. No em or en dashes, no filler words, no promotional language, no chatbot artifacts found. No fact changed.

Gate: `npx tsx scripts/check-mca-guides.mjs` after the humanizer edits: self-test passes, "56 file(s) clean". One warning in these files (sri-siddhartha-academy-online, below).

## chhatrapati-shahu-ji-maharaj-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method; #9 Exam mode
- Not used: #10 Career support (NOT FOUND)
- Notes: Career service NOT FOUND, so careers text says none is described. Humanizer: no change (earlier pass: "Classes are online" to "It runs in online mode").
- Gate: clean, no warnings

## christ-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method; #9 Exam mode; #10 Career support
- Not used: none
- Notes: Exam location conflict dropped; kept LMS proctoring only. Official typo "Sofware" corrected in syllabus. Humanizer: false range in overview ("range from X to Y") split into a plain list plus a second sentence.
- Gate: clean, no warnings

## datta-meghe-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method; #9 Exam mode; #10 Career support
- Not used: none
- Notes: Entrance-test year (2024) dropped as stale. Humanizer: no change.
- Gate: clean, no warnings

## dayananda-sagar-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Credits; #8 Project / internship; #9 Learning method; #10 Exam mode; #11 Career support
- Not used: none
- Notes: Credit-total conflict dropped; 7 specs removed from the portal left out; 9 official specs carried notOnSite. Humanizer: no change (earlier: quantum count tightened to four slots).
- Gate: clean, no warnings

## desh-bhagat-university-online

- Sheet rows used: #4 Duration; #5 Eligibility; #6 Specialisations; #7 Curriculum; #8 Project / internship; #9 Learning method; #10 Exam mode; #11 Career support
- Not used: none
- Notes: 45% figure conflicted and was dropped; no percentage printed in the guide. Humanizer: no change.
- Gate: clean, no warnings

## dr-babasaheb-ambedkar-open-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method
- Not used: #9 Exam mode (NOT FOUND); #10 Career support (NOT FOUND)
- Notes: Exam mode and career service NOT FOUND, stated as not described. Humanizer: no change.
- Gate: clean, no warnings

## galgotias-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method; #9 Exam mode; #10 Career support
- Not used: none
- Notes: Humanizer: no change.
- Gate: clean, no warnings

## gla-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #7 Project / internship; #8 Learning method; #9 Exam mode; #10 Career support
- Not used: #6 Curriculum (NOT FOUND)
- Notes: No semester list published, so no syllabus block; 3 removed specs left out. Humanizer: no change.
- Gate: clean, no warnings

## gls-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method; #9 Exam mode; #10 Career support
- Not used: none
- Notes: Humanizer: no change.
- Gate: clean, no warnings

## graphic-era-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method
- Not used: #9 Exam mode (NOT FOUND); #10 Career support (NOT FOUND)
- Notes: Exam mode NOT FOUND. Humanizer: false range ("runs from X to Y") changed to "includes".
- Gate: clean, no warnings

## guru-ghasidas-vishwavidyalaya-online

- Sheet rows used: #4 Duration; #5 Eligibility; #6 Specialisations; #7 Curriculum; #8 Project / internship; #9 Learning method; #11 Career support
- Not used: #10 Exam mode (NOT FOUND)
- Notes: Subject/age rule conflict dropped; exam mode NOT FOUND; "central university" and CDOE expansion removed as unsourced. Humanizer: no change.
- Gate: clean, no warnings

## ignou-online

- Sheet rows used: #6 Duration; #7 Eligibility; #8 Specialisations; #9 Curriculum; #10 Project; #11 Learning method; #12 Assessment; #14 Career support
- Not used: #13 Exam mode (NOT FOUND)
- Notes: Exam mode NOT FOUND; 2 removed specs left out; inferred bridge-course exemption removed. Humanizer: no change.
- Gate: clean, no warnings

## yenepoya-university-online

- Sheet rows used: #4 Duration; #5 Eligibility; #6 Specialisations; #7 Curriculum (CS-IT); #8 Curriculum (Cloud and Cyber Security); #9 Credits; #10 Project; #11 Learning method; #12 Exam mode; #13 Career support
- Not used: none
- Notes: Credit and live/recorded conflicts dropped; Cloud-track semester list not used (CS-IT list only). Humanizer: no change.
- Gate: clean, no warnings

## srm-institute-science-technology-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project; #8 Learning method; #10 Career support
- Not used: #9 Exam mode (NOT FOUND)
- Notes: Exam mode NOT FOUND. Humanizer: no change.
- Gate: clean, no warnings

## choudhary-charan-singh-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #8 Learning method; #9 Exam mode; #10 Career support
- Not used: #7 Project (NOT FOUND)
- Notes: Humanizer: no change.
- Gate: clean, no warnings

## dr-br-ambedkar-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project; #8 Learning method; #11 Career support
- Not used: #9 Exam mode (NOT FOUND); #10 Bridge courses (NOT FOUND)
- Notes: Exam mode NOT FOUND. Humanizer: false range in a fit bullet ("from summer training to a final project") split into two plain sentences.
- Gate: clean, no warnings

## mohan-babu-university-online

- Sheet rows used: #3 Duration; #5 Specialisations; #6 Curriculum; #7 Credits; #8 Internship / project; #9 Learning method; #10 Exam mode; #11 Career support
- Not used: #4 Eligibility (NOT FOUND)
- Notes: Eligibility NOT FOUND, FAQ says so; credit conflict dropped; "is current" removed. Humanizer: no change.
- Gate: clean, no warnings

## sri-venkateswara-university-online

- Sheet rows used: #4 Duration; #5 Eligibility; #6 Specialisations; #7 Curriculum; #8 Credits; #9 Project; #10 Learning method; #12 Career support
- Not used: #11 Exam mode (NOT FOUND)
- Notes: Exam mode NOT FOUND; live vs recorded conflict dropped. Humanizer: no change (earlier: "stricter" to "strict").
- Gate: clean, no warnings

## swami-rama-himalayan-university-online

- Sheet rows used: #3 Discount plans; #5 Duration; #6 Eligibility; #7 Specialisations; #8 Curriculum; #9 Project; #10 Learning method; #11 Exam mode; #12 Career support; #13 Intake
- Not used: none
- Notes: "rarely offer" comparison removed as unsourced; "webcam" changed to the printed "facial recognition". Humanizer: no change.
- Gate: clean, no warnings

## silver-oak-university-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project; #8 Learning method; #10 Career support
- Not used: #9 Exam mode (NOT FOUND)
- Notes: Exam mode NOT FOUND. Humanizer: no change.
- Gate: clean, no warnings

## st-aloysius-university-online

- Sheet rows used: #5 Specialisations; #6 Curriculum; #7 Project; #8 Learning method; #10 Career support
- Not used: #3 Duration / credits (2026-12-03); #4 Eligibility (NOT FOUND); #9 Exam mode (NOT FOUND)
- Notes: Eligibility and exam mode NOT FOUND; FAQ says admission criteria are not printed. Humanizer: no change.
- Gate: clean, no warnings

## sri-siddhartha-academy-online

- Sheet rows used: #3 Duration; #4 Eligibility; #5 Specialisations; #6 Curriculum; #7 Project / internship; #8 Learning method; #10 Career support
- Not used: #9 Exam mode (NOT FOUND)
- Notes: Exam mode NOT FOUND; "2025 course scheme" removed. Humanizer: false range ("from X to Y") in overview changed to a plain list. Gate WARNING: guide 50% vs lib/data.ts none; the sheet supports 50%/45%, so lib/data.ts needs the engineer fix (outside this agent scope).
- Gate: clean, 1 lib-side warning

