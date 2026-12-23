# Android execution checkpoint

Run 20261223-003701-IST · 23 December 2026 IST. Completed read-only batch. Evidence paths resolve from QA_Testing. The original handover is unchanged. The device authorization blocker from Phase 01 cleared. All 101 source hashes matched at preflight and verification. Git HEAD ffb064d24c87ffb35fe531fc2989df24b4924be9 is the parent baseline, not an installed revision.

## Execution boundary

Physical CPH2717, Android 17 API 37, portrait 1080 × 2392, density 480, font scale 1.0, dark theme. Android accessibility service flag 0. Installed com.nativechat.app 1.0.0 (1), target SDK 36, DEBUGGABLE with Expo launcher and actual foreground WebView. The user confirmed a synthetic session and regular and group admin test scope. The selected group's detail fields were disabled. No independent role attribution. No signed-out fixture provided. Metro /status returned running on the matching host project at 8081. No USB reverse observed. Exact EAS profile, artifact ID, live Metro client, delivered JS hash and service origin not established. No external endpoint, database or packet inspection. Host project configuration alone is not runtime evidence.

## Reconciliation

170 planned = 48 PASS + 1 FAIL + 105 BLOCKED + 4 NOT RUN + 10 NOT APPLICABLE + 2 REQUIREMENT CLARIFICATION. Coverage 49/160 (30.6%). Pass rate 48/49 (98.0%). Cases reference all 70 discovery records. Executed cases link 29 screens, 14 component groups, 57 control declarations, 15 field references and 39 workflows. Links are contextual, not tests of every action or API. No claim of complete testing. Unexecuted cases have disposition timestamps. The field matrix counts a related set of variations as one planned case per applicable declaration. Controls on blocked screens are grouped by journey. Partial interaction is not full field coverage.

## Checkpoints and evidence

Redacted snapshots and action records were saved at each step under EVIDENCE/20261223-003701-IST/. Android UIAutomator dumps from /dev/tty were filtered to the target package. Only allowlisted labels and geometry retained. Screenshots retain selected non-account control rectangles only. Gray regions are masks. Keypress, activity and UI dumps were independent observations. No raw identity, QR, status bar or launcher screenshot retained. Screen coordinates in action records are device-specific. Insets and keyboard can move controls. Reacquire bounds before replay. Screenshots are half-size. Commands were based on adb shell dumpsys package, wm size/density, adb shell am start -W -n com.nativechat.app/.MainActivity, adb exec-out uiautomator dump /dev/tty, adb exec-out screencap -p, adb shell input tap, input keyevent 4 and 3, input text, and scoped logcat and meminfo. See AUTOMATION/device.py, observe.py and probe.py. Ad hoc batches H, J normalized Members labels and waited for loading. I dismissed keyboard before cancellation. K lost foreground, so input stopped and L reacquired the target. The scripts describe this run. Use a new run ID and output folder before replay.

| Batch | Checkpoint |
|---|---|
| A, B, F | Android Back returned launcher 3/3 with filter menu expanded. Fback.json records one-second probe. TC-004 → BUG-001. |
| C, G | Filters and five settings sections. Control Back from Settings returned to Chat. |
| D, Q | Dock, Friends, Discover safety, local query and hot resume. No safety action submitted. |
| E, L | Dialog cancellation, privacy, ID and global empty search. No API status inferred. |
| H, I, J | Group tabs, profile, social editors and verified alternate dismissal. H04 used a moving target, H13–14 had collapsed bounds behind keyboard, so excluded. Rechecked with J and I. |
| K | No outcome scored after focus guard stopped input. |

Static finding only: the source mobile-back filter listener should consume the event before root fallback. Live handler ordering unknown. Single scoped memory and log sample in logs/preflight.json. No fatal signature in sampled process buffer is not evidence of crash-free operation. App left at Chat after L05. No changes to app code, device settings or test records on the service.

## Verification and remaining scope

All unique IDs, counts, referenced files, target screenshot decodes, DOCX containers and document body checks passed. Automated pattern scan found no matching credential or personal contact literals in result/summary data. Standard renderer unavailable without soffice. Word automation stalled and was closed. Document reopens and structural checks are not a visual rendering guarantee. No iOS or release extrapolation. Use a new versioned run after obtaining EAS attribution, controlled account and peer fixtures, and explicit authorization for state changes. See TEST_RESULTS.json for each blocked or pending case.

| Case | Screen | Status | Evidence batch |
|---|---|---|---|
| TC-001 | SCREEN-001 | PASS | preflight.json |
| TC-002 | SCREEN-005 | PASS | A00.json |
| TC-003 | SCREEN-006 | PASS | A00.json |
| TC-004 | SCREEN-006 | FAIL | A00.json |
| TC-005 | SCREEN-001 | PASS | back.log |
| TC-006 | SCREEN-006 | PASS | C00.json |
| TC-007 | SCREEN-006 | PASS | C01.json |
| TC-008 | SCREEN-006 | PASS | C02.json |
| TC-009 | SCREEN-006 | PASS | C04.json |
| TC-010 | SCREEN-006 | PASS | C07.json |
| TC-011 | SCREEN-006 | PASS | C10.json |
| TC-012 | SCREEN-013 | PASS | C12.json |
| TC-013 | SCREEN-014 | PASS | C13.json |
| TC-014 | SCREEN-015 | PASS | C15.json |
| TC-015 | SCREEN-016 | PASS | C17.json |
| TC-016 | SCREEN-017 | PASS | C19.json |
| TC-017 | SCREEN-018 | PASS | C21.json |
| TC-018 | SCREEN-019 | PASS | C23.json |
| TC-019 | SCREEN-013 | PASS | C25.json |
| TC-020 | SCREEN-042 | PASS | D00.json |
| TC-021 | SCREEN-044 | PASS | D01.json |
| TC-022 | SCREEN-047 | PASS | D02.json |
| TC-023 | SCREEN-010 | PASS | D03.json |
| TC-024 | SCREEN-011 | PASS | D04.json |
| TC-025 | SCREEN-012 | PASS | D05.json |
| TC-026 | SCREEN-007 | PASS | D07.json |
| TC-027 | SCREEN-009 | PASS | D09.json |
| TC-028 | SCREEN-007 | PASS | D12.json |
| TC-029 | SCREEN-005 | PASS | D14.json |
| TC-030 | SCREEN-001 | PASS | D16.json |
| TC-031 | SCREEN-021 | PASS | E00.json |
| TC-032 | SCREEN-020 | PASS | E04.json |
| TC-033 | SCREEN-038 | PASS | E06.json |
| TC-034 | SCREEN-050 | PASS | E08.json |
| TC-035 | SCREEN-048 | PASS | E12.json |
| TC-036 | SCREEN-013 | PASS | G00.json |
| TC-037 | SCREEN-005 | PASS | Q00.json |
| TC-038 | SCREEN-005 | PASS | Q02.json |
| TC-039 | SCREEN-021 | PASS | E03.json |
| TC-040 | SCREEN-022 | PASS | H00.json |
| TC-041 | SCREEN-008 | PASS | H07.json |
| TC-042 | SCREEN-045 | PASS | H10.json |
| TC-043 | SCREEN-045 | PASS | I00.json |
| TC-044 | SCREEN-043 | PASS | I02.json |
| TC-045 | SCREEN-007 | PASS | I06.json |
| TC-046 | SCREEN-067 | PASS | J02.json |
| TC-047 | SCREEN-006 | PASS | J08.json |
| TC-048 | SCREEN-007 | PASS | D08.json |
| TC-049 | SCREEN-069 | PASS | L00.json |
| TC-102 | SCREEN-002 | BLOCKED | preflight.json |
| TC-103 | SCREEN-003 | BLOCKED | preflight.json |
| TC-104 | SCREEN-004 | BLOCKED | preflight.json |
| TC-123 | SCREEN-023 | BLOCKED | preflight.json |
| TC-124 | SCREEN-024 | BLOCKED | preflight.json |
| TC-125 | SCREEN-025 | BLOCKED | preflight.json |
| TC-126 | SCREEN-026 | BLOCKED | preflight.json |
| TC-127 | SCREEN-027 | BLOCKED | preflight.json |
| TC-128 | SCREEN-028 | BLOCKED | preflight.json |
| TC-129 | SCREEN-029 | BLOCKED | preflight.json |
| TC-130 | SCREEN-030 | BLOCKED | preflight.json |
| TC-131 | SCREEN-031 | BLOCKED | preflight.json |
| TC-132 | SCREEN-032 | BLOCKED | preflight.json |
| TC-133 | SCREEN-033 | BLOCKED | preflight.json |
| TC-134 | SCREEN-034 | BLOCKED | preflight.json |
| TC-135 | SCREEN-035 | BLOCKED | preflight.json |
| TC-136 | SCREEN-036 | BLOCKED | preflight.json |
| TC-137 | SCREEN-037 | BLOCKED | preflight.json |
| TC-139 | SCREEN-039 | BLOCKED | preflight.json |
| TC-140 | SCREEN-040 | BLOCKED | preflight.json |
| TC-141 | SCREEN-041 | BLOCKED | preflight.json |
| TC-146 | SCREEN-046 | BLOCKED | preflight.json |
| TC-149 | SCREEN-049 | BLOCKED | preflight.json |
| TC-151 | SCREEN-051 | BLOCKED | preflight.json |
| TC-152 | SCREEN-052 | BLOCKED | preflight.json |
| TC-153 | SCREEN-053 | REQUIREMENT CLARIFICATION | preflight.json |
| TC-154 | SCREEN-054 | BLOCKED | preflight.json |
| TC-155 | SCREEN-055 | NOT APPLICABLE | preflight.json |
| TC-156 | SCREEN-056 | NOT APPLICABLE | preflight.json |
| TC-157 | SCREEN-057 | NOT APPLICABLE | preflight.json |
| TC-158 | SCREEN-058 | NOT APPLICABLE | preflight.json |
| TC-159 | SCREEN-059 | NOT APPLICABLE | preflight.json |
| TC-160 | SCREEN-060 | NOT APPLICABLE | preflight.json |
| TC-161 | SCREEN-061 | NOT APPLICABLE | preflight.json |
| TC-162 | SCREEN-062 | NOT APPLICABLE | preflight.json |
| TC-163 | SCREEN-063 | NOT APPLICABLE | preflight.json |
| TC-164 | SCREEN-064 | BLOCKED | preflight.json |
| TC-165 | SCREEN-065 | BLOCKED | preflight.json |
| TC-166 | SCREEN-066 | BLOCKED | preflight.json |
| TC-168 | SCREEN-068 | BLOCKED | preflight.json |
| TC-170 | SCREEN-070 | BLOCKED | preflight.json |
| TC-201 | SCREEN-001 | BLOCKED | preflight.json |
| TC-202 | SCREEN-001 | BLOCKED | preflight.json |
| TC-203 | SCREEN-001 | BLOCKED | preflight.json |
| TC-204 | SCREEN-019 | BLOCKED | preflight.json |
| TC-205 | SCREEN-008 | BLOCKED | preflight.json |
| TC-206 | SCREEN-010 | BLOCKED | preflight.json |
| TC-207 | SCREEN-011 | BLOCKED | preflight.json |
| TC-208 | SCREEN-012 | BLOCKED | preflight.json |
| TC-209 | SCREEN-047 | BLOCKED | preflight.json |
| TC-210 | SCREEN-043 | BLOCKED | preflight.json |
| TC-211 | SCREEN-045 | BLOCKED | preflight.json |
| TC-212 | SCREEN-021 | BLOCKED | preflight.json |
| TC-213 | SCREEN-067 | BLOCKED | preflight.json |
| TC-214 | SCREEN-017 | BLOCKED | preflight.json |
| TC-215 | SCREEN-015 | BLOCKED | preflight.json |
| TC-216 | SCREEN-001 | BLOCKED | preflight.json |
| TC-217 | SCREEN-023 | BLOCKED | preflight.json |
| TC-218 | SCREEN-005 | BLOCKED | preflight.json |
| TC-219 | SCREEN-023 | BLOCKED | preflight.json |
| TC-220 | SCREEN-001 | BLOCKED | preflight.json |
| TC-221 | SCREEN-001 | NOT RUN | preflight.json |
| TC-222 | SCREEN-005 | REQUIREMENT CLARIFICATION | preflight.json |
| TC-223 | SCREEN-005 | BLOCKED | preflight.json |
| TC-224 | SCREEN-001 | NOT APPLICABLE | preflight.json |
| TC-300 | SCREEN-002 | BLOCKED | preflight.json |
| TC-301 | SCREEN-002 | BLOCKED | preflight.json |
| TC-302 | SCREEN-002 | BLOCKED | preflight.json |
| TC-305 | SCREEN-029 | BLOCKED | preflight.json |
| TC-306 | SCREEN-029 | BLOCKED | preflight.json |
| TC-307 | SCREEN-029 | BLOCKED | preflight.json |
| TC-308 | SCREEN-036 | BLOCKED | preflight.json |
| TC-309 | SCREEN-023 | BLOCKED | preflight.json |
| TC-310 | SCREEN-023 | BLOCKED | preflight.json |
| TC-311 | SCREEN-030 | BLOCKED | preflight.json |
| TC-312 | SCREEN-030 | BLOCKED | preflight.json |
| TC-313 | SCREEN-030 | BLOCKED | preflight.json |
| TC-315 | SCREEN-022 | BLOCKED | preflight.json |
| TC-316 | SCREEN-022 | BLOCKED | preflight.json |
| TC-317 | SCREEN-022 | BLOCKED | preflight.json |
| TC-318 | SCREEN-021 | BLOCKED | preflight.json |
| TC-319 | SCREEN-021 | BLOCKED | preflight.json |
| TC-320 | SCREEN-049 | BLOCKED | preflight.json |
| TC-321 | SCREEN-043 | BLOCKED | preflight.json |
| TC-322 | SCREEN-043 | BLOCKED | preflight.json |
| TC-323 | SCREEN-043 | BLOCKED | preflight.json |
| TC-324 | SCREEN-043 | BLOCKED | preflight.json |
| TC-325 | SCREEN-043 | BLOCKED | preflight.json |
| TC-326 | SCREEN-043 | BLOCKED | preflight.json |
| TC-327 | SCREEN-054 | BLOCKED | preflight.json |
| TC-328 | SCREEN-052 | BLOCKED | preflight.json |
| TC-329 | SCREEN-052 | BLOCKED | preflight.json |
| TC-330 | SCREEN-050 | BLOCKED | preflight.json |
| TC-331 | SCREEN-050 | BLOCKED | preflight.json |
| TC-332 | SCREEN-050 | BLOCKED | preflight.json |
| TC-333 | SCREEN-042 | BLOCKED | preflight.json |
| TC-334 | SCREEN-033 | NOT RUN | preflight.json |
| TC-335 | SCREEN-038 | NOT RUN | preflight.json |
| TC-336 | SCREEN-009 | BLOCKED | preflight.json |
| TC-337 | SCREEN-005 | NOT RUN | preflight.json |
| TC-338 | SCREEN-008 | BLOCKED | preflight.json |
| TC-339 | SCREEN-008 | BLOCKED | preflight.json |
| TC-340 | SCREEN-008 | BLOCKED | preflight.json |
| TC-341 | SCREEN-008 | BLOCKED | preflight.json |
| TC-342 | SCREEN-010 | BLOCKED | preflight.json |
| TC-349 | SCREEN-015 | BLOCKED | preflight.json |
| TC-350 | SCREEN-016 | BLOCKED | preflight.json |
| TC-351 | SCREEN-016 | BLOCKED | preflight.json |
| TC-352 | SCREEN-016 | BLOCKED | preflight.json |
| TC-353 | SCREEN-016 | BLOCKED | preflight.json |
| TC-354 | SCREEN-016 | BLOCKED | preflight.json |
| TC-355 | SCREEN-016 | BLOCKED | preflight.json |
| TC-356 | SCREEN-017 | BLOCKED | preflight.json |
| TC-357 | SCREEN-017 | BLOCKED | preflight.json |
| TC-358 | SCREEN-017 | BLOCKED | preflight.json |
| TC-359 | SCREEN-017 | BLOCKED | preflight.json |
| TC-360 | SCREEN-017 | BLOCKED | preflight.json |
| TC-361 | SCREEN-017 | BLOCKED | preflight.json |
| TC-362 | SCREEN-018 | BLOCKED | preflight.json |
| TC-363 | SCREEN-018 | BLOCKED | preflight.json |
| TC-364 | SCREEN-018 | BLOCKED | preflight.json |
