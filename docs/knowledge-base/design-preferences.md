# Design Preferences

## Purpose and status

This document records the confirmed visual and interaction preferences for the personal developer portfolio. These preferences guide implementation; implementation still follows the portfolio owner's specific request.

## Visual direction

- Use a premium, minimal, editorial visual style.
- Use a dark charcoal or black background, warm ivory text, and coral or orange accents.
- Use elegant serif typography for major headlines, clean sans-serif typography for body content, and monospace typography for technical labels.
- Maintain generous spacing, clear visual hierarchy, and a polished, uncluttered presentation.
- Preserve the existing dark appearance with a charcoal background, warm ivory text, and coral accents. Also provide a coordinated warm light theme using an ivory background, charcoal text, the existing coral accent, and a darker coral for readable emphasis.
- On first visit, follow the operating system color preference; remember the visitor's explicit theme choice.

## Typography

- Use comfortable, readable body text: approximately 18px on desktop and 16px on mobile.
- Set navigation text at approximately 16–17px.
- Set project descriptions at approximately 17–18px.
- Set desktop section headings at approximately 56–68px and scale them responsively for smaller screens.
- Set small technical labels at approximately 11–12px.
- Preserve elegant serif headlines and clean sans-serif body text.

## Page section order

Arrange the page sections in this order:

1. Home
2. About
3. Skills
4. Experience
5. Work
6. Writing
7. Contact

The primary section navigation must use this same order. Keep the resume download as a separate utility action rather than a page section; show it only when the approved resume PDF is available.

## Hero section

- Place the introduction and professional headline on the left and a professional photograph on the right.
- Use the owner-provided professional photograph at `public/images/profile/mahesh-profile.png`; do not substitute another image.
- Highlight Java, React, and Node.js.
- Provide clear actions to view projects and contact the owner.

## Visual assets

- Use the owner-provided professional photograph in the hero.
- Use a meaningful visual for SummarAI that relates to AI or text summarization.
- Use a meaningful sprint reporting or dashboard visual for Jira Sprint Analytics.
- Use a clean, purpose-created CRM workflow illustration for the CRM POC; do not imply it is a production screenshot.
- Prefer real project screenshots or purpose-created visuals over generic stock images. Do not imply that illustrative visuals are actual product screenshots.
- Keep project image proportions consistent and layouts polished across cards and screen sizes.
- Keep CMO 360 within professional Experience. The Projects section contains SummarAI, CRM POC, and Jira Sprint Analytics.

## Navigation

The primary navigation destinations, in order, are:

- Home
- About
- Skills
- Experience
- Work
- Writing
- Contact

Hide the navbar while scrolling down, reveal it while scrolling up, and show it at the top of the page. Keep the mobile menu usable and respect reduced-motion settings.

Provide resume download actions in the hero and Contact sections, not in the navbar. Link to `/resume.pdf`, download it as `M-Mahesh-Resume.pdf`, and show the actions only when the actual PDF is available in `public/resume.pdf`. The supplied resume is now stored at that path.

## Portfolio content

- Feature SummarAI, CRM POC, and Jira Sprint Analytics as concise, visually engaging project cards. Keep CMO 360 under professional Experience.
- Include only genuine published writing. Do not invent articles or imply unpublished work is published.
- Use only owner-approved professional links and a public contact email. Their values must come from approved sources; do not invent or expose unapproved details.
- Make the resume action download the approved resume.

## Interactions and quality

- Use subtle, purposeful animations, smooth scrolling, and polished hover interactions.
- Support desktop, tablet, and mobile layouts.
- Use one shared content width and consistent section alignment. Keep section spacing editorial but controlled, with a more compact lead-in to Skills.
- Make the site accessible, SEO-friendly, and performance-conscious.

## Implementation direction and boundary

The portfolio uses React and TypeScript. Future implementation should follow the owner's active task and the requirements in this document.
