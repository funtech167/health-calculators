# Free Health Calculators

Free, simple health tools by [DailyHealthLeaf.com](https://dailyhealthleaf.com/). No sign-up, no tracking, and no internet needed after the page loads. Open `index.html` in any browser, or use the live version:

**Live tool:** https://funtech167.github.io/health-calculators/

## What's inside

- **Daily water intake calculator** - how much water to drink each day, based on your weight, exercise, weather, and pregnancy or breastfeeding.
- **BMI calculator** - your Body Mass Index and a healthy weight range for your height (cm/kg or ft/lb).
- **Calorie calculator (TDEE)** - calories you burn each day, plus targets to lose, keep or gain weight. Uses the Mifflin-St Jeor formula.
- **Sleep cycle calculator** - the best time to go to bed or wake up, based on 90-minute sleep cycles.
- **Intermittent fasting calculator** - your eating and fasting window for 12:12, 14:10, 16:8, 18:6 and 20:4 plans.

Want more detail? The full versions, with tips and charts, are on DailyHealthLeaf.com:

| Tool | Full version |
|---|---|
| Water intake | [Daily Water Intake Calculator](https://dailyhealthleaf.com/health-tools/water-intake-calculator/) |
| BMI | [BMI Calculator](https://dailyhealthleaf.com/health-tools/bmi-calculator/) |
| Calories | [Calorie Calculator](https://dailyhealthleaf.com/health-tools/calorie-calculator/) |
| Sleep | [Sleep Calculator](https://dailyhealthleaf.com/health-tools/sleep-calculator/) |
| Fasting | [Intermittent Fasting Calculator](https://dailyhealthleaf.com/health-tools/intermittent-fasting-calculator/) |

See all tools, including the [Blood Sugar Risk Assessment](https://dailyhealthleaf.com/health-tools/blood-sugar-risk-assessment/) and [Herb & Tea Benefit Finder](https://dailyhealthleaf.com/herb-tea-benefit-finder/), at **[dailyhealthleaf.com/health-tools](https://dailyhealthleaf.com/health-tools/)**.

## How the numbers are worked out

| Tool | Method |
|---|---|
| Water | About 33 ml per kg of body weight, plus about 350 ml for each 30 minutes of exercise, +10% for warm and +20% for hot weather, +300 ml if pregnant, +700 ml if breastfeeding. |
| BMI | Weight (kg) / height (m)². Adult WHO groups: under 18.5, 18.5-24.9, 25-29.9, 30 and up. |
| Calories | Mifflin-St Jeor BMR times an activity factor (1.2 to 1.9). Weight loss target is 500 kcal less, never below 1,200 (women) or 1,500 (men). |
| Sleep | 4, 5 or 6 cycles of 90 minutes, plus the time it takes you to fall asleep. |
| Fasting | Eating window starts at your first meal and lasts the plan's eating hours. |

All the maths is in [`health-calc.js`](health-calc.js). It is plain JavaScript with no libraries.

## Use it on your own site

The tool is one HTML file and one JS file. You can copy it, link to it, or embed it:

```html
<iframe src="https://funtech167.github.io/health-calculators/" width="100%" height="900" style="border:0" title="Free Health Calculators by DailyHealthLeaf.com"></iframe>
<p>Health calculators by <a href="https://dailyhealthleaf.com/">DailyHealthLeaf.com</a></p>
```

Open straight to one tool by adding `#water`, `#bmi`, `#calories`, `#sleep` or `#fasting` to the link.

## Not medical advice

These tools give general estimates for healthy adults. They are for learning only and do not replace advice from a doctor, nurse or dietitian. Talk to a professional before big changes to your diet, water, sleep or exercise, especially if you are pregnant, under 18, have a health condition or take medicine.

## License

MIT. Free to use, change and share. A link back to [DailyHealthLeaf.com](https://dailyhealthleaf.com/) is kindly appreciated.

