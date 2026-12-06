# Individual Software Testing Report

## DEFCON — Woodland Conservation
- Student: Sharwen Ahmed
- Course: CSCI 3428 — Software Engineering
- University: Saint Mary's University
- Jira reference: SCRUM-119
- Testing date: December 5, 2026
- Branch: feature/rooted-ui-integration-v2
- Application baseline: 9ef7496
- Framework: Cypress 15.7.1
- Browser: Electron 138
- Node.js: v24.21.0

## 1. Module Testing

### 1.1 SectionAudioButton

Component:
src/Components/SectionAudioButton.jsx

Test:
cypress/components/SectionAudioButton.reference.cy.jsx

Method:
AI-assisted reference implementation using Cypress component
testing, LanguageProvider, PrerecordedAudioProvider,
MemoryRouter and simulated browser audio objects.

The test verifies:
- Correct section identifier and initial play label.
- Initial aria-pressed value is false.
- Playback changes the control to its stop state.
- Stopping playback returns the control to its initial state.
- Missing recordings display the appropriate notice.
- Changing the selected language stops active playback.

Result: 4 of 4 tests passed.

Limitation:
Audio playback is simulated. This reference implementation
does not independently satisfy the manual-authorship
requirement in the original STPP.

### 1.2 AccessibilityTab

Component:
src/Components/AccessibilityTab.jsx

Test:
cypress/components/AccessibilityTab.ai.cy.jsx

AI tool: ChatGPT

Prompt:
Generate a Cypress component test for AccessibilityTab
that verifies text size, contrast and line spacing
settings are applied to the document, saved in
localStorage and restored after remounting.

The test verifies:
- Default accessibility settings.
- Application and persistence of selected text size.
- Application and persistence of selected contrast.
- Application and persistence of selected line spacing.
- Restoration of all settings after remounting.

Result: 5 of 5 tests passed on the first execution.

AI quality evaluation:
The AI-generated test successfully identified the
component's selectors, settings and storage keys.
It provided useful coverage of all planned behaviours
without requiring production code changes.

The test verifies applied document classes and storage
values rather than independently measuring rendered
font sizes, line heights or contrast ratios.

## 2. Integration Testing

### 2.1 Components

- SectionAudioButton
- PrerecordedAudioProvider
- Section audio recording lookup (sectionAudio.js)

Test:
cypress/components/integration/section-audio.int.cy.jsx

Approach:
Bottom-up integration testing.

The recording lookup and shared audio provider are tested
together with the section controls that use them.

Driver:
A React test harness renders two SectionAudioButton
components representing the Home hero and conservation
sections. The harness includes LanguageProvider,
PrerecordedAudioProvider and MemoryRouter.

Stubs:
The browser Audio constructor is replaced with FakeAudio.
The stub records requested source paths, playback state
and cleanup operations. No real audio files are downloaded.

The test verifies:
- Correct English recording selection.
- Exclusive playback between different sections.
- Release of the previous recording before another starts.
- Stopping playback when French is selected.
- Correct French recording selection.
- No recording returned for unsupported Mi'kmaq audio.

AI tool: ChatGPT

AI usefulness evaluation:
AI was useful for generating the test driver and
assertions. However, the first implementation used
HTMLMediaElement stubs with empty HTTP responses and
passed only one of four tests.

The revised implementation replaced native media
objects with deterministic FakeAudio stubs.
This isolated playback coordination from native media
loading and decoding.

Initial result: 1 of 4 passed.
Revised result: 4 of 4 passed.

The revised stubbing method differs from the originally
proposed HTMLMediaElement method in the STPP.
The real application components and recording lookup
remain under test.

Limitation:
Simulated media cannot establish actual playback
quality, timing or audible output.

## 3. Validation Testing

### Requirement ID 106

When the Section Audio Recording for a Text-Content
Section is unavailable to the website and the Website
Visitor activates that section's Audio Control, the
website shall display the message "This section's audio
recording is not ready yet." and shall not start
audio playback.

Test:
cypress/e2e/id-106-unavailable-audio.e2e.cy.js

AI tool: ChatGPT

Test procedure:
1. Start the website in local-audio development mode.
2. Intercept the English Home hero MP3 request.
3. Return HTTP status 404.
4. Visit the Home page.
5. Activate the Home hero section audio control.
6. Verify that the intercepted request returned 404.
7. Verify the required unavailable-recording message.
8. Verify that the audio control becomes inactive.
9. Verify that native audio remains paused at time zero.
10. Verify that no playing event or text-to-speech occurs.

AI quality evaluation:
The generated test covered the required failure-handling
behaviour and exercised native browser media loading.

The initial execution failed because chained Cypress
attribute assertions changed the assertion subject.

The assertion structure was corrected without changing
the application or weakening the expected results.

Initial result: 0 of 1 passed.
Revised result: 1 of 1 passed.

Validation outcome:
Requirement ID 106 passed in the tested local-audio
development environment.

Limitation:
This result does not establish that production recordings
are approved, deployed or available. Validation must be
repeated on the final integrated website using its
applicable recording configuration.

## 4. Test Results Summary

| Specification | Initial | Final |
|---|---:|---:|
| SectionAudioButton reference | 4/4 | 4/4 |
| AccessibilityTab AI | 5/5 | 5/5 |
| Bottom-up integration | 1/4 | 4/4 |
| ID 106 validation | 0/1 | 1/1 |
| Total | 10/14 | 14/14 |

Final pass rate for these four specifications: 100%.

These results are separate from the earlier full
component regression run of 250 passing and 18 failing
tests. They do not establish a 100% website-wide pass rate.

## 5. Reproduction Commands

Component tests:

    npx cypress run --component --spec cypress/components/SectionAudioButton.reference.cy.jsx,cypress/components/AccessibilityTab.ai.cy.jsx,cypress/components/integration/section-audio.int.cy.jsx

Start the local-audio development server:

    npm run dev:frontend -- --mode local-audio --port 5180 --strictPort

Validation test:

    npx cypress run --e2e --config baseUrl=http://127.0.0.1:5180 --spec cypress/e2e/id-106-unavailable-audio.e2e.cy.js

## 6. Historical Outstanding Work (December 5, 2026)

- Resolve the independent manual-authorship deliverable.
- Incorporate this report into the team's final STPP.
- Reconcile tests with the team's language-support decision.
- Run the tests against the final integration branch.
- Complete website-wide regression testing.

No production application changes were required to achieve
the final results documented in this report.


## 7. Final Individual STPP Results

Date: December 6, 2026
Student: Sharwen Ahmed
Branch: feature/rooted-ui-integration-v2
Application baseline: 8cd2895

These results supersede the outstanding testing items
listed in Section 6.

### Manually Authored Component Test

File: cypress/components/section-audio-manual.cy.jsx

Authorship: Written by Sharwen Ahmed, as reported by
the student. ChatGPT provided conceptual guidance
and subsequent code review.

The test verifies:
- Correct section audio button identification.
- Initial inactive state.
- Play and stop behaviour.
- Unavailable recording feedback.
- Playback stopping when the selected language changes.

First execution: 1/1 passed (613 ms).
Consolidated execution: 1/1 passed (671 ms).

The test uses simulated audio and does not establish
actual audible playback quality.

### Final Results

| Test | Passed | Failed |
|---|---:|---:|
| Manual SectionAudioButton | 1 | 0 |
| AccessibilityTab AI | 5 | 0 |
| Bottom-up integration | 4 | 0 |
| ID106 validation | 1 | 0 |
| Additional AI-assisted reference | 4 | 0 |
| Total | 15 | 0 |

All four required individual testing deliverables
have passed.

The consolidated component and integration run
passed 14/14 tests in approximately three seconds.

The separate ID106 validation run against the
production preview passed 1/1 in approximately
four seconds.

No tests failed, were pending, or were skipped.

### Supporting Execution Evidence

- evidence/DEFCON-Sharwen-STPP-Component-Results.txt
- evidence/DEFCON-Sharwen-STPP-Validation-Results.txt

### Final Limitations

Component and integration tests use simulated audio.
The validation test verifies unavailable-recording
handling in the local production preview.

These results do not establish full client acceptance,
live backend operation, or narration quality.

The 15 individual test results overlap with the
website-wide regression results and must not all
be added to the previous regression total.

### Outstanding Submission Tasks

- Commit and push the manual test and final evidence.
- Provide the individual testing report to the team.
- Complete the team submission and required review.
