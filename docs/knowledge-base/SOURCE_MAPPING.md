# Source Mapping

## Purpose

This document records the sources used to build the portfolio knowledge base and the claims each source can support. It provides traceability for internal planning and review; it is not public-facing portfolio content.

A source reference does not by itself approve a claim for publication. Claims must be checked against the source, marked with a status, and approved by the portfolio owner before use in public-facing content.

## Scope

This mapping covers the knowledge-base documents under `docs/knowledge-base/`:

- `about-me.md`
- `experience.md`
- `skills.md`
- `projects.md`
- `design-preferences.md`
- `README.md`

The public resume download is stored at `public/resume.pdf`. This file is an asset, not a knowledge-base document.

## Source precedence

When sources disagree, apply the precedence established in `docs/knowledge-base/README.md`:

1. Latest user-confirmed professional information.
2. Latest approved resume.
3. Verified project documentation and implementation evidence.
4. User-confirmed project contribution descriptions.
5. Previously approved portfolio content.
6. Working notes and earlier discussions.
7. AI-generated assumptions or proposed content.

A lower-ranked source must not silently override a higher-ranked source. Record material conflicts as unknowns and request owner clarification. AI-generated assumptions are not evidence and must never be represented as verified experience.

## Evidence and claim status

Every substantive professional, career, skill, or project claim should have an evidence reference or be explicitly marked as needing clarification. Use these statuses consistently:

- **Verified** — supported by a reviewable source or artifact. This status describes evidence, not permission to publish.
- **User-confirmed** — explicitly confirmed by the portfolio owner. Preserve any source or confirmation reference available.
- **Proposed** — suggested wording or interpretation that has not been confirmed.
- **Needs clarification** — missing, conflicting, ambiguous, or insufficiently supported information.

For each source reference, record enough information to locate and assess it without copying sensitive content into this repository. Prefer a source title or artifact name, version or date when known, owner or origin, relevant section or locator, and the claims it supports. Do not add confidential client information, credentials, or internal URLs.

## Source register

The sources below have been identified through the repository and portfolio-owner confirmations. Their inclusion records their reported availability and intended use; it does not claim that every underlying artifact has been independently inspected or verified. Add precise locators and review details when sources are examined.

| Source ID | Source or artifact | Version/date and owner | Claims it can support | Verification and approval status; limitations |
|---|---|---|---|---|
| KB-README | `docs/knowledge-base/README.md` | Current repository baseline; date and approver not recorded | Knowledge-base source precedence, draft-status vocabulary, privacy constraints, and human approval gates | Repository document available and reviewed. It is a convention source, not evidence for personal career, skill, or project claims. |
| ROOT-README | `README.md` | Current repository baseline; date and approver not recorded | Portfolio scope, objectives, and documentation lifecycle context | Repository document available and reviewed. Initial technology direction is not evidence of the owner's experience and does not authorize implementation. |
| CMO-METHOD | `cxe360-ai-foundation-main (2).zip` | Archive supplied as a methodology reference; archive date/owner not recorded | Documentation depth, evidence traceability, source mapping, status handling, and specification-driven workflow conventions | Methodology reference only. It must not be used as evidence for personal professional claims, experience, skills, contributions, or project outcomes. |
| RESUME-2026-11-25 | `Mahesh_Kumar_Mantrala_Full_Stack_Developer.pdf.pdf`; public copy at `public/resume.pdf` | November 25, 2026; supplied by portfolio owner | Profile summary, Wipro role and client assignments, training, technical skills, SummarAI, CRM POC, Jira Sprint Analytics, education, and certifications as represented in the PDF | PDF exists in the repository and was inspected by text extraction. The extracted contents are resume statements, not independent corroboration of employment or project claims. The owner directed that this resume be used and made available for download; this does not automatically approve every claim as portfolio copy. |
| PROFILE-OWNER-CONFIRMED | User-confirmed professional profile information | Confirmation provided by portfolio owner; specific confirmation date and detail locator not recorded here | Professional identity, positioning, focus areas, and profile claims explicitly covered by the confirmation | User-confirmed at the source level. Preserve the exact confirmation context when claims are entered. Confirmation does not automatically approve every wording or detail for public use. |
| SUMMARAI-INFO | SummarAI project information and available evidence | Project source materials reported as available; artifact dates, owners, and locators not yet inventoried | Project purpose, scope, technologies, implementation, outcomes, and contribution only to the extent each is supported by a specific available artifact or owner confirmation | Availability reported by the portfolio owner. Individual artifacts and claims have not all been independently reviewed. Do not infer ownership, metrics, or outcomes; assess confidentiality and public disclosure before use. |
| JIRA-SPRINT-CONTRIB | Jira Sprint Analytics contribution confirmation | Contribution confirmation reported by portfolio owner; date and exact confirmation locator not recorded here | The owner's contribution to Jira Sprint Analytics, limited to what the confirmation explicitly states | User-confirmed contribution source. Exact scope must be captured from the confirmation. Not independent implementation evidence and not by itself publication approval. |
| JIRA-SPRINT-EVIDENCE | Jira Sprint Analytics available implementation evidence | Evidence reported as available; artifact dates, owners, and locators not yet inventoried | Implementation details or technical claims directly demonstrated by reviewed artifacts | Availability reported by the portfolio owner. Evidence has not been independently inspected or mapped to specific claims here. Verify provenance, scope, and confidentiality before relying on it. |
| CMO360-CONTRIB | CMO 360 contribution confirmation | Contribution confirmation reported by portfolio owner; date and exact confirmation locator not recorded here | The owner's CMO 360 contribution, limited to the confirmed description | User-confirmed contribution source. Exact scope and allowed disclosure must be recorded. Do not use the CMO AI Foundation archive as evidence for this contribution. |
| PORTFOLIO-DECISIONS | Previously approved portfolio decisions and current owner instructions recorded in conversation and `design-preferences.md` | Current design/content direction; individual decision dates not recorded | Section order, shared layout, responsive design, navbar behavior, project classification, and resume download placement | Owner-confirmed decisions. The latest implementation request supersedes older preferences where they conflict. Design approval does not verify professional claims. |
| PHONE-CONTACT-OWNER-CONFIRMED | Phone number supplied by the portfolio owner in the current conversation | November 26, 2026; portfolio owner | Public portfolio phone contact: `+91 8897670050` | Explicitly approved by the owner for display in the portfolio Contact section; linked with `tel:+918897670050`. |

Update this register as sources are examined. Add artifact-level references, relevant sections or locators, review dates, and claim links where available. Do not infer that a source supports a claim beyond its stated scope, and do not mark material independently verified until it has been checked.

## Document dependencies

The planned knowledge-base documents depend on this mapping as follows:

| Document | Depends on | Evidence expected |
|---|---|---|
| `about-me.md` | This source mapping; `experience.md` and `skills.md` | Owner-confirmed profile details and resume-supported career summary |
| `experience.md` | This source mapping and resume | Resume role/project sections and owner-confirmed responsibilities and disclosure permission |
| `skills.md` | This source mapping; `experience.md` and `projects.md` | Resume skill lists and technologies tied to documented work or project context |
| `projects.md` | This source mapping; owner-confirmed project classification and contribution | Resume project sections, owner confirmations, and implementation evidence where available |
| `design-preferences.md` | Owner-approved portfolio decisions | Current visual, layout, navigation, and interaction preferences |

Dependencies describe information flow, not permission to assert unsupported details. If prerequisite information is unavailable, mark the dependent item as **Needs clarification**.

## Internal knowledge and public content

Maintain a clear boundary between internal knowledge and public-facing content:

- Internal records may contain evidence references, unresolved questions, and claims marked **Verified**, **User-confirmed**, **Proposed**, or **Needs clarification**.
- Public-facing content may use only accurate claims that the portfolio owner has approved for publication and that comply with the confidentiality and privacy constraints in `README.md` and current owner instructions.
- An evidence status does not equal publication approval. Record publication approval separately in the relevant document.
- Project dates and timelines must not appear in public portfolio content. Dates may be retained internally only when useful, supported, and appropriate for knowledge-base traceability.
- Classify project work explicitly as an **independent project**, **team initiative**, or **client assignment**. Do not imply individual ownership of team or client work.

## Unknowns and conflicts

The following details have not yet been mapped to specific source locators or reviewed claim by claim; do not infer them:

- Claim-by-claim corroboration of resume statements against employer or project artifacts.
- Exact source locator for each user-confirmed professional-profile detail.
- SummarAI artifacts, their provenance, and which claims each artifact supports.
- The exact scope of the Jira Sprint Analytics and CMO 360 contribution confirmations.
- Jira Sprint Analytics implementation artifacts and the claims they demonstrate.
- The individual previously approved portfolio decisions, their original records, and whether they remain current.
- Career details, technical skill proficiency, project outcomes or metrics, and disclosure permissions not explicitly supported by mapped sources.
- Any applicable restrictions beyond the owner's confirmed permission to mention HP, Halliburton, and the described assignments.

Record new unknowns beside the affected claims in their owning documents. When a conflict is found, cite the conflicting source references, preserve the higher-precedence source, and seek owner clarification before presenting the claim as settled.

## Human approval gates

Human confirmation is required before:

- Treating proposed professional claims as confirmed.
- Approving career history, responsibilities, achievements, or skills for public use.
- Assigning individual contribution or ownership to team initiatives or client assignments.
- Publishing project descriptions, outcomes, metrics, technology claims, or attribution.
- Deciding that any employer, client, project, personal, or contact detail may be disclosed.
- Changing an unknown or conflicting claim into approved public-facing content.
- Applying a previously approved design or content decision when its scope or current status is unclear.

The portfolio owner is the approval authority for personal claims and public-facing professional content. Where employer, client, or third-party restrictions may apply, owner confirmation alone does not establish permission to disclose restricted information; keep it out of public content unless disclosure is authorized.

## Maintenance

Update this document when a source is added, superseded, corrected, or found to conflict with another source. Update affected knowledge-base documents in the same review cycle, preserve a reference to the supporting evidence, and retain unresolved items as **Needs clarification** until they are resolved.
