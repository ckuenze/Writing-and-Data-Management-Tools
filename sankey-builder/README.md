# Sankey Plot Builder

Show how patients move between statuses across timepoints (for example, return-to-sport status at 6, 12 and 24 months after ACLR), and export the figure as a high-resolution PNG or an editable SVG.

## What it does

- **Data:** open a CSV or Excel (.xlsx) file with one row per patient. Pick two or more columns that hold each patient's status at successive timepoints, and put them in order. Multi-sheet workbooks are supported.
- **Flows:** counts each status at each timepoint (nodes) and the patients moving between consecutive timepoints (links). Nodes show n and/or the % of patients shown at that timepoint. Links can show n, n (%), or % of the source node.
- **Missing values:** blank cells and codes you list (default: NA, N/A, ., -, missing, not assessed) count as missing. Choose to show them as a "Missing / lost to follow-up" category, hide them, or keep complete cases only.
- **Labels and colors:** rename timepoint headings and status categories, reorder or hide categories, and pick a color per status (palettes: colorblind-safe Okabe–Ito, UVA, blues, greyscale). Links can take the source color, the target color, or one neutral color. Statuses that differ only in capitalization or spacing are merged (can be turned off).
- **Descriptives:** for continuous columns (e.g., quadriceps LSI, IKDC), show mean ± SD, median (IQR), min–max and/or n for the patients in each node, with a decimal-places setting and an on/off toggle. Per-timepoint columns are matched by name (LSI_6mo goes with Status_6mo); you can override the match.
- **Text boxes:** add titles, notes or footnotes; drag them in the preview or move them with the arrow keys; set size, bold/italic, color and alignment; delete them.
- **Export:** PNG at 300, 600 or 1200 dpi (resolution recorded in the file), SVG (vector, editable in Illustrator, Inkscape or PowerPoint), and a summary table (.csv) of counts, transitions and descriptives.
- **Settings file:** save the figure setup (timepoints, labels, colors, descriptives, text boxes, appearance) as .json and reapply it to an updated dataset. The settings file contains no patient data.
- **Checks:** reports rows used, missing counts by timepoint, excluded patients, and layout problems (squeezed nodes, labels running into the next column, overlapping headings). A transitions table lists every count.

## How to use it

1. Open `index.html` in Chrome or Edge (Firefox and Safari also work).
2. Click **Sample: 2 timepoints** or **Sample: 4 timepoints** to try it, or choose your own CSV/.xlsx file.
3. Work down steps 1–6 on the left; the preview updates as you go. Double-click a label in the preview to jump to its setting.
4. Download PNG or SVG.

## Privacy

Everything runs in the browser. The file is read locally, is never uploaded, and is not saved when you close the page. The page sets a Content-Security-Policy that blocks all network connections. Only appearance settings (sizes, fonts, colors of links and so on) are remembered in the browser between visits; no patient data are stored.

The sample datasets are simulated (made up) and labeled as such on the page.

## Notes and limits

- Older Excel `.xls` files are not supported; save as `.xlsx` or CSV. Excel files need a current browser (Chrome/Edge 80+, Firefox 113+, Safari 16.4+).
- Dates and formulas in Excel are read as their stored values. Status columns should hold text or codes.
- Descriptives use the sample SD (n − 1) and percentiles by linear interpolation (R type 7, Excel PERCENTILE.INC). Nodes with fewer than 5 patients are flagged.
- With 4 or more timepoints, long labels may not fit at 170 mm. Middle-column labels wrap automatically; if the Checks panel still warns, widen the figure, reduce the font, or put the count on the same line as the label. Link labels that would overlap other text are left out (all counts remain in the Transitions table and the summary CSV).
- No undo; the settings file is the way to keep a version of a figure.
- The SVG uses system fonts (Arial, Times New Roman or Calibri); text stays editable.

## Details

- **File:** `index.html` (self-contained; no internet connection needed; no external libraries)
- **Author:** Christopher Kuenze, PhD, ATC, FNATA
- **Last updated:** December 2026
