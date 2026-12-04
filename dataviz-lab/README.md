# Data visualization lab

A single-file, offline browser tool for building honest, accessible research figures, made for a sports medicine
doctoral lab on data visualization. Students load their own CSV or Excel data, pick a chart, and work through
best-practice and accessibility checks that update as they edit.

## Privacy

- Everything runs in the browser window. Files are read locally and never uploaded or saved.
- The page has a Content-Security-Policy that blocks all network connections (`connect-src 'none'`), and it loads
  no external scripts, fonts or images.
- The summary-statistics export holds group statistics only, never participant rows.
- The R/Python plot-data file, and a script with the data embedded, do hold participant-level values (the plotted
  points). Store and share them like the original data file.
- Saved settings files (.json) hold no data rows, but they do include column names, group labels, and the alt text
  and caption (which can contain summary statistics).

## How to use

1. Open `index.html` in a current Chrome or Edge (double-click it; no server needed).
2. Load a CSV or `.xlsx` file (first row = variable names), a built-in sample, or a fun practice dataset:
   - **Sample 1, group comparison**: 49 simulated participants in 3 groups (control, ACLR, ACLR revision; the last
     has n = 7 on purpose) with sex, quadriceps strength and jump height.
   - **Sample 2, repeated measures**: 27 simulated participants (training vs control), VO2peak at pre, week 6 and
     week 12 in wide layout, with a few missing values on purpose.
   - **Sample 3, correlation**: 48 simulated participants, thigh lean mass vs peak knee extension torque, by sex,
     with age as a moderator.
   - **Sample 4, agreement**: 40 simulated jumps measured by a force plate and a phone app.
   - **Sample 5, waveforms**: 28 simulated participants (ACLR vs control), 3 walking trials each, knee flexion at
     every 1% of stance in wide layout (101 columns), with one blank trial.
   - **Fun practice datasets**: eight whimsical simulated datasets (morning beverage and grip strength, rehab
     playlist and IKDC, pets and VO2max, superhero pose and jump height, coach-eyeball sprint timing, minutes late
     to the 8 a.m. lab, pre-game meal × game time, landing force in an inflatable dinosaur costume). See
     `practice-data/README.md`; the CSVs are there too.
3. Pick a chart type, choose variables, set labels (remembered per variable), size in mm, font and colors.
4. Work through the **Checks** panel. Many items have a one-click fix.
5. Edit the drafted **alt text and caption** (replace the [bracketed] parts), then download PNG (300/600/1200 dpi)
   or SVG, plus the alt text/caption (.txt) and summary statistics (.csv). For finer edits, export an **R or
   Python script** that redraws the chart (see below).
6. Optional: split into **panels** (step 7), combine charts into a **multi-panel figure** (step 10), and **save
   settings** to reuse with the same or updated data (step 11).

The page has three tabs:

- **Build a figure**: the steps above, with the live preview, checks and export.
- **Good practices**: general guidance on effective and accessible figures (message first, showing data and
  uncertainty, choosing a chart, axes, text and legends, color, accessibility beyond color, decluttering, panels,
  integrity) and a before-you-submit checklist.
- **Practice datasets**: a card for each built-in sample and fun dataset with its design, every variable, things to
  try, a spoiler listing exactly what was simulated into the data, and an "Open in the builder" button.

## Legend and statistics placement

- **Legend position** (step 6): above the plot (left, centered or right), below the plot (left, centered or right),
  to the right of the plot (top or centered), or inside a plot corner on a white box. Nudge it in mm.
- **Statistics text** (step 5, scatter and interaction plots): top or bottom, left, center or right, or hidden.
  Nudge it in mm.
- Checks flag a legend inside the plot (it can cover data) and a legend in the same corner as the statistics text.

## Error bars and mean lines

- **Possible range of the measure** (step 5): enter the lowest and/or highest possible value (e.g. 0 and 100 for
  IKDC or KOOS). Error bars and waveform bands stop at those limits, the automatic y axis stops there too, and the
  caption says the bars were truncated. Only the drawing is clipped; exported summary statistics are not. Checks flag
  values outside the range (likely data-entry errors) and note that bars hitting a limit suggest a floor or ceiling
  effect.
- **Line connecting the means** (spaghetti, paired and interaction plots): solid, dashed or dotted, with its own
  opacity.

## Axes, points and fitted lines

- **Axis range and tick spacing** (step 6): set the y (and, for scatter, Bland–Altman and distribution plots, x)
  minimum, maximum and tick spacing, or leave them blank for automatic.
- **Tick marks**: outside (default), inside, or none, set separately for each axis.
- **Point spread** (any chart with individual points): a width multiplier, and a jitter pattern number. "New pattern"
  draws a different random spread; the same number always gives the same spread, so a figure can be reproduced.
- **Scatter plots**: the shaded band can show the 95% confidence band of the line, ± 1 standard error, or the 95%
  prediction band (where new individuals are expected), with its own opacity and either the line's color or a
  chosen color. The single fitted line's color can be changed too.

## Export to R or Python

The Export card can save the current chart as an editable **R script** (ggplot2 + dplyr) or **Python script** (pandas,
matplotlib, scipy) for changes the lab can't make.

- The script redraws the chart from a **plot-data table**: one row per plotted value, after the lab's missing-value
  codes, labels, hidden groups, reshaping and trial averaging. Download it with "Plot data for the script (.csv)"
  and keep it next to the script, or tick "Put the data inside the script" for a single file.
- Colors, labels, font and sizes, error bars (and the possible range), mean line style, point spread and seed, axis
  ranges and ticks, tick direction, legend position, panels, and the scatter band carry over. Each script opens with
  a settings block to edit.
- Expect small differences: beeswarm spacing becomes random jitter, and label placement is approximate.
- The scripts print the matching tests where the lab shows one (interaction F, slopes by group, moderator model,
  Bland–Altman bias and proportional bias) and save a PNG at the chosen dpi (R) or a PNG and SVG (Python).
- Scripts are made for single charts; export each panel of a multi-panel figure on its own.

## Chart types

| Question | Charts |
|---|---|
| Compare groups | Dot/strip (mean ± SD, 95% CI, SE, or median + IQR, beside or over the points), raincloud, box + points, bar + points. Any of these can add a **second factor** (e.g. sex) that splits and colors each group (up to 8 levels). |
| Two factors | **Interaction plot**: means ± error for each combination, one line per level of the second factor, with the interaction F test. |
| Change over time | Spaghetti plot with group means and error bars (individual participant lines can be turned off to show means only, or means plus points); paired pre/post (color lines by group, direction of change, or grey). |
| Curves (waveforms) | **Waveform plot**: group mean curves with ± SD, 95% CI or ± SE bands and optional individual curves, for time-normalized data such as joint angles or forces across 0–100% of stance or a landing. Wide (one column per point; x from the trailing numbers in the column names) or long (ID, time, value). Rows sharing an ID are averaged into one curve per participant first. |
| Many variables | **Correlation heatmap**: Pearson or Spearman for 2–15 variables, fixed −1 to +1 scale with white at 0 that follows the palette (first color negative, second positive; greyscale shows strength only) or uses the standard blue–white–red, lower triangle or full matrix, r (and optionally n) printed in each cell, labels set next to the variable list. |
| Relationships | Scatter with least-squares line and 95% CI band; Pearson r or Spearman rho, R², equation, n, p; one line overall, **one line per group** (with a test of different slopes), or **simple slopes** at −1 SD, mean and +1 SD of a continuous moderator. |
| Agreement | **Bland–Altman**: difference vs mean, bias with 95% CI, 95% limits of agreement, proportional-bias check. |
| Distributions | Histogram (count or percent, bin control), density plot (bandwidth control), **normal Q–Q plot**. |

Repeated measures can be **wide** (one row per participant, one column per timepoint) or **long** (one row per
observation with ID, time and value columns).

## Panels and multi-panel figures

- **Small multiples (step 7)**: one panel per level of a variable (sex, limb, site), with shared axis ranges by
  default, a label on each panel, and the y-axis title only on the first column. Size applies to the whole figure.
- **Multi-panel figure (step 10)**: add the current chart as panel A, build the next chart, add it as panel B, and so
  on (up to 12). Set columns, overall size and panel letters; reorder, edit, replace or remove panels. Switch the
  preview to "Multi-panel figure" to see it; exports then save the whole figure. The figure has its own alt text and
  caption, drafted from the panels. Checks flag problems in any panel and mixed fonts or text sizes.

## Palettes

- **Accessible**: Okabe–Ito (default), Paul Tol bright, UVA navy and orange, viridis (ordered groups), greyscale.
- **Journal-inspired**: Nature (NPG), The Lancet, JAMA, NEJM (hex values from the ggsci R package).
- **Just for fun**: The Simpsons, Futurama, Rick and Morty, Star Trek, Tron: Legacy (ggsci), and five Wes Anderson
  films (wesanderson R package). Many fail the contrast or color-vision checks, which makes them a good teaching
  moment; the Checks panel says so.
- **Teaching demo**: a red–green palette that fails the checks on purpose.

## Built-in prompts (Checks panel)

- Bars or boxes hiding the raw data; small n for bars, boxes and density clouds; groups with too few values for SD/CI;
  empty cells in two-factor designs.
- Truncated axes on bars and histograms; data hidden by manual axis limits; panels with different axis ranges;
  3D effects and dual axes are left out on purpose.
- Color: contrast of marks against white (3:1), greyscale distinguishability, red–green color-vision simulation, more
  than 6 colors. A **View as** menu previews greyscale, deuteranopia, protanopia and tritanopia (exports stay in color).
- Text below 7 pt at final size; thin lines; figures wider than a two-column journal figure.
- Legends where direct labels would work; legends that repeat axis labels; axis labels that are raw column names or
  lack units; titles on figures.
- Error bars: whether the caption says what they show (SD, SE, CI, IQR); SE explained.
- Missing data and dropped rows, incomplete pairs, unequal n across timepoints, duplicate ID × time values.
- Interactions: the F test with a plain-language reading, unstable per-group slopes, sample size for moderation.
- Agreement: proportional bias, imprecise limits with small n, "agreement is not correlation".
- Normality: how to read a Q–Q plot, and why small samples wander.
- Waveforms: trials averaged per participant (n is participants), an ID column that repeats but isn't selected,
  misaligned time values (not time-normalized), gaps, SD vs CI bands, and that pointwise bands are not a test (SPM).
- Heatmaps: palette scale ends that look alike (also with red–green color-vision deficiency) or are too light,
  greyscale hiding the sign, number of correlations and chance findings, pairwise n, values printed for greyscale, the strongest pair
  with a one-click jump to its scatter plot, raw column names as labels.
- Missing or placeholder alt text and caption, for single charts and for multi-panel figures.

## Methods notes

- SD uses n − 1; 95% CIs use the t distribution; quartiles use the R type 7 / Excel PERCENTILE.INC method.
- Box whiskers reach the most extreme values within 1.5 × IQR. Values beyond them (outliers) are drawn as open
  circles when the points are hidden (default); step 5 can instead always circle them, or not mark them at all.
- Density curves and raincloud clouds use a Gaussian kernel with Silverman's bandwidth × the smoothing factor.
- Regression is ordinary least squares; the band is the 95% CI for the mean prediction by default (or ± 1 SE, or the
  95% prediction interval). The r CI uses Fisher's z (for Spearman, with the Fieller et al. standard error, √(1.06 / (n − 3))).
  With Spearman selected, rho and its p value are rank-based, while R², the line and the equation stay OLS.
- Two-factor interaction: F test comparing the cell-means model with the additive model (the interaction test of a
  two-way ANOVA; with unbalanced cells it matches a Type II/III test only when no cell is empty).
- Slopes by group: F test of the X × group terms in a linear model. Moderator: OLS with X, M and X·M; simple slopes
  at the moderator's mean ± 1 SD; t test on the X·M coefficient.
- Bland–Altman: bias ± 1.96 SD of the differences; bias CI from the t distribution; approximate CI of each limit
  ± t × SD × √(3/n); proportional bias = slope of difference on mean.
- Q–Q: Blom plotting positions; reference line from each group's mean and SD.
- Waveforms: each participant's rows (trials) are averaged point by point, then group mean, SD, SE and t-based 95% CI
  are computed at each point across participants. Bands are pointwise, not simultaneous.
- Heatmap: pairwise complete cases per cell; Fisher-z CIs and t-test p values in the summary table, unadjusted.

## Limits

- A figure and teaching tool, not a statistics package. The tests shown are simple linear-model tests to support
  interpretation; report the tests from the planned analysis (mixed models, ANCOVA, etc.).
- Interaction tests treat observations as independent; they are not repeated-measures tests.
- Long-format time values in spaghetti and paired plots are treated as ordered categories, evenly spaced (waveform
  plots do use the actual numeric time values).
- Waveforms must already be time-normalized (the tool does not resample or filter), and there is no SPM test.
- `.xls` (old Excel) and decimal commas are not supported. The `.xlsx` reader is the same one used in the Sankey builder.
- Text widths are measured with the browser's fonts. If the SVG is opened on a machine without the chosen font,
  spacing may shift slightly.
- Categorical status changes over time (e.g. return-to-sport status) belong in the companion Sankey plot builder.
