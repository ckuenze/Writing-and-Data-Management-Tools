# Fun practice datasets (all made up)

Eight simulated datasets for playing with the data visualization lab. The groups are silly; the numbers are in
realistic ranges. **None of these are real participants or real findings.** Every ID starts with `SIM-`.

Load them two ways: pick one under **Fun practice datasets** in step 1 of the tool (no file needed), or upload the
CSV like your own data (good practice for the upload, variable and missing-value steps).

To regenerate them: `node make_fun_data.js` (seeded, so the output is identical each time). The script also
re-embeds the data in `../index.html`.

| File | Design | Starts as | Things to try |
|---|---|---|---|
| `01_morning_beverage_grip_strength.csv` | 60 people randomly given a triple espresso, green tea, decaf (placebo) or pickle juice; grip strength, reaction time, jitteriness, sex, dominant hand | Dot plot | **Find the data-entry error** (one grip of 412 kg, i.e. 41.2 without the decimal). Watch how it wrecks the bar chart's mean and SD but stands out in a dot plot. Add Sex as a second factor or as panels. Reaction time vs jitteriness as a scatter. |
| `02_rehab_playlist_IKDC_long_format.csv` | 48 simulated ACLR patients rehabbing to yacht rock, death metal, lo-fi beats or silence; IKDC and KOOS QOL at 3, 6, 9, 12 months; **long format** with dropouts | Spaghetti plot | Long layout setup (ID, time, value). Unequal n across visits. Death metal "wins" early, then everyone converges. IKDC at 12 months as a histogram shows a **ceiling effect**. |
| `03_pets_steps_VO2max.csv` | 80 adults who own a dog, cat, goldfish or pet rock; daily steps (thousands), VO₂max, age, sex, resting HR | Scatter | One line per pet (slope interaction test). **Age as a continuous moderator** (simple slopes: steps matter more in older adults). Dog owners take more steps, so is it the dog or the steps? |
| `04_superhero_pose_jump_pre_post.csv` | 36 athletes held a superhero pose, slouched or scrolled their phone between two countermovement jumps; jump height and confidence before and after; **wide format** | Paired plot | Color lines by direction of change. Then switch the timepoint columns to the confidence pair: **confidence goes up, jump height doesn't**. Spaghetti vs paired. |
| `05_40yd_dash_gates_vs_stopwatch_vs_eyeball.csv` | 44 players timed by electronic gates, a hand stopwatch and the coach's eyeball | Bland–Altman | Stopwatch vs gates: consistent bias (hand timing reads ~0.16 s fast) with tight limits. Eyeball vs gates: little average bias but wide limits and **proportional bias** (pulls everyone toward the middle). Compare with a scatter: both correlate with the gates. |
| `06_minutes_late_to_8am_lab.csv` | 90 graduate students: sleep, coffee, snooze presses, distance to the lab, minutes late | Histogram | Minutes late is **very skewed with many zeros** and one legend (94 min). Histogram bin widths, Q–Q plot, mean vs median and IQR. Missing value coded as the word `missing`. Snooze presses is a count. |
| `07_pregame_meal_by_game_time_sprint.csv` | 72 players ate pancakes, pizza or a kale smoothie before a morning or evening game; 20 m sprint time, stomach happiness | Interaction plot | A **crossing interaction**: pancakes win in the morning, pizza in the evening, so "which meal is best?" has no single answer. Compare the interaction plot with a dot plot split by game time. |

| `08_landing_force_dinosaur_costume_waveforms_long.csv` | 30 athletes did a drop landing in sneakers, socks or an inflatable dinosaur costume; vertical ground reaction force (body weights) every 2% of the landing; **long format** waveforms | Waveform plot | Socks give the highest, earliest impact peak; the costume softens and delays it, then the tail hits the floor at ~60%. SD vs 95% CI bands. Panels by landing gear. Why bands that separate at one instant are not a test of the whole curve. |

Datasets 3 (pets) and 6 (minutes late) also work well as **correlation heatmaps**. The tool's built-in Sample 5 is a
wide-format waveform example (knee flexion across stance, 3 trials per participant).

## Missing-value codes used on purpose

Blank cells, `NA`, `-999` and `missing` all appear somewhere. The tool treats all of them as missing by default
(step 1, "Codes that mean missing"). Try deleting `-999` from that list and see what happens to dataset 1.
