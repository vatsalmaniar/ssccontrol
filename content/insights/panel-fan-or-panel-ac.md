---
title: 'Panel Fan or Panel AC: Which One Does Your Control Panel Need?'
metaTitle: 'Panel Fan or Panel AC? How to Choose, with Examples'
date: 2026-12-26
category: Technical Guides
author: Jay
authorRole: Engineer
excerpt: 'A fan works only when the outside air is cooler than the panel may get. See the temperature test, the airflow formula and one panel worked at three sites.'
cover: /insights/panel-fan-or-panel-ac/fan-or-ac-three-sites.svg
coverAlt: 'The same 500 W control panel at three sites. At 35 degrees C outside with a 45 degree limit inside, the 10 degree margin lets a filter fan of about 186 m3/h do the job. At 45 degrees outside with a 50 degree limit, the 5 degree margin needs about 372 m3/h, so it is borderline. At 45 degrees outside with a 35 degree limit there is no margin, so it needs an 850 W panel AC.'
coverCaption: 'The same 500 W panel at three sites. The temperature margin decides, not the size of the panel.'
summary:
  - 'A panel fan can never cool the inside below the outside air temperature. If the inside must stay at or below ambient, you need a panel AC.'
  - 'Subtract the hottest outside temperature from the highest inside temperature allowed. Around 10 °C or more usually suits a fan; under 5 °C usually needs an AC.'
  - 'Fan airflow in m³/h = 3.1 × heat in watts ÷ allowed temperature rise in °C, plus a margin for filters.'
  - 'Dust, oil mist, corrosive air or washdown can rule out a fan even when the temperatures allow one, because a fan brings outside air into the panel.'
faq:
  - q: 'Can a panel fan cool below room temperature?'
    a: 'No. A fan replaces the air inside the panel with air from outside, so the inside always ends up a few degrees warmer than the outside. Only a panel AC, or another system with active cooling, can go below ambient.'
  - q: 'How do I calculate the fan size for a control panel?'
    a: 'Airflow in m³/h = 3.1 × heat load in watts ÷ allowed temperature rise in °C. For 500 W and a 10 °C rise that is 155 m³/h. Add about 20% and use the airflow with the filter fitted, not the free-air figure.'
  - q: 'Is a panel AC always better than a fan?'
    a: 'No. If the outside air is clean and cool enough, a filter fan is simpler, uses less power and has less to maintain. A panel AC is for sites where the margin is too small or the air must stay out.'
  - q: 'Can I add a second fan instead of an AC?'
    a: 'Only if there is a temperature margin to work with. A second fan brings the inside closer to the outside temperature, but never below it. If the outside is already at the limit, more fans will not help.'
  - q: 'Should I run a filter fan and a panel AC together?'
    a: 'No. A panel AC needs a sealed enclosure. A fan pulls hot, humid air in, which adds load and can cause condensation. Close off the fan and filter openings when you fit an AC.'
tags:
  - Panel Cooling
  - Filter Fan
  - Panel AC
  - Heat Load Calculation
  - Enclosure
related:
  - label: Panel AC Selection Tool
    href: /tools/panel-ac
  - label: Hicool Compact Fans
    href: /partners/hicool/compact-fans
  - label: nVent Hoffman Panel Accessories
    href: /partners/nvent/panel-accessories
  - label: 'Guide: Panel AC Heat Load Calculation'
    href: /insights/panel-ac-heat-load-calculation
---

Use a panel fan when the outside air is clean and stays well below the highest temperature your components allow. Use a panel AC when the inside must stay at or below the outside temperature, or when dust, oil or moisture must be kept out.

The deciding number is the gap between those two temperatures. This guide shows how to work it out, how to size the fan if one will do, and what changes when the same panel moves to a hotter site.

## What each one can and cannot do

| | Filter fan | Panel AC |
|---|---|---|
| How it cools | Pushes outside air through the panel | Cools the air already inside, in a closed loop |
| Lowest inside temperature | Always a few degrees above outside | Can be below outside |
| Outside air enters the panel | Yes, through a filter | No, if the panel is sealed |
| What limits it | Outside temperature and filter condition | Cooling capacity in watts |
| Regular maintenance | Clean or replace filter mats | Clean the condenser and filter, check the drain |
| Best for | Clean, ventilated electrical rooms | Hot shop floors, dusty or humid areas, large VFD panels |

## The temperature test

Work out one number before anything else:

**Temperature margin = highest inside temperature allowed − hottest outside temperature**

- **Highest inside temperature allowed:** take the lowest limit among the components in the panel. Check drives with care. A Mitsubishi FR-A800, for example, is rated at 50 °C for normal duty but only 40 °C at its super light duty rating.
- **Hottest outside temperature:** measure the air next to the panel on a summer afternoon. A shop floor near a furnace, oven or tin roof can be far hotter than the weather report.

Then read the result:

| Margin | What it usually means |
|---|---|
| 10 °C or more | A filter fan is normally enough |
| 5 to 10 °C | A fan may work, but the airflow needed is high. Calculate it |
| Below 5 °C | A fan becomes impractical. Plan for a panel AC |
| Zero or less | A fan cannot work at any size. Use a panel AC |

These bands are a practical starting point, not a standard. The calculation below gives the real answer for your panel.

## How to size a panel fan

**Airflow (m³/h) = 3.1 × heat load (W) ÷ temperature rise (°C)**

The heat load is the total watt loss of everything inside the panel. Our [heat load guide](/insights/panel-ac-heat-load-calculation) shows how to add it up. The temperature rise is the margin from the test above. The 3.1 comes from the heat that a cubic metre of warm air can carry near sea level. At high altitude the air is thinner, so more airflow is needed.

Then add about 20% for filters that clog between cleanings.

<figure>
  <img src="/insights/panel-fan-or-panel-ac/airflow-vs-temperature-rise.svg" alt="Airflow needed to remove 500 W from a control panel, before margin. A 15 degree C rise needs 103 m3/h, 10 degrees needs 155 m3/h, 5 degrees needs 310 m3/h and 3 degrees needs 517 m3/h. Halving the allowed rise doubles the airflow." width="800" height="450" loading="lazy" />
  <figcaption>Halve the allowed temperature rise and the airflow needed doubles.</figcaption>
</figure>

**Fan ratings need care.** Catalogue airflow is measured in free air. A filter mat, grille and packed panel all reduce it, often by a lot. Use the airflow of the fan with its filter, or read the fan curve at the expected pressure. Many fans are also rated in CFM: 1 CFM is about 1.7 m³/h.

## Worked example: one panel, three sites

A floor-standing painted steel panel, 600 mm wide × 1,200 mm high × 400 mm deep, with 500 W of heat inside.

### Site 1: ventilated electrical room

It reaches 35 °C outside the panel, and the components allow 45 °C inside. **The margin is 10 °C.**

- Airflow: 3.1 × 500 ÷ 10 = 155 m³/h
- With 20% margin: **186 m³/h**, or about 110 CFM

A standard 120 mm fan such as the [Hicool 12A](/partners/hicool/compact-fans), at 95 to 102 CFM in free air, falls short. The 172 mm 17A, at 190 to 235 CFM in free air, leaves room for filter losses. **A filter fan is the right choice.**

### Site 2: hot shop floor, tolerant components

It reaches 45 °C outside, and every component is rated for 50 °C. **The margin is only 5 °C.**

- Airflow: 3.1 × 500 ÷ 5 = 310 m³/h
- With 20% margin: **372 m³/h**, or about 219 CFM

Twice the airflow is needed for the same heat. The 17A only just reaches this figure in free air, so it would fall short with a filter fitted. A larger fan could do it on paper, but every component would then run close to its limit all summer. **This is borderline, and an AC is the safer choice.**

### Site 3: the same hot shop floor, 35 °C needed inside

It is still 45 °C outside, but the panel now holds a PLC and drives that you want to keep at 35 °C. **The margin is minus 10 °C, so no fan can do it.**

Now heat also flows in through the walls, so the calculation changes:

- Surface area: 2 × (0.6×1.2 + 0.4×1.2 + 0.6×0.4) = 2.88 m²
- Heat through the walls: 5.5 × 2.88 × 10 = 158 W
- Total with 20% margin: (158 + 500) × 1.20 = **790 W**

The next standard size is an **850 W panel AC**. You can run the same numbers in our [Panel AC Selection Tool](/tools/panel-ac).

## When the air decides, not the temperature

A fan pushes outside air over your electronics all day. Even with a good temperature margin, choose a closed system if the air carries:

- **Conductive or heavy dust**, such as metal, carbon or cement dust. Filters clog quickly and fine dust still gets through.
- **Oil mist**, common near machine tools. It coats boards and holds dust.
- **Corrosive vapour**, as in chemical, plating and some dye plants.
- **Water**, from washdown or rain. Check the IP rating of the fan and exhaust filter. The panel is only as well protected as its weakest opening.

If the outside air is cool but dirty, an **air-to-air heat exchanger** is a third option. It keeps the two air streams apart, but like a fan it cannot cool below the outside temperature.

## Fitting a fan so that it works

- **Air in low, air out high.** Warm air rises, so work with it.
- **Blow filtered air in** rather than sucking air out. The slight pressure inside helps keep dust from entering through gaps.
- **Fit an exhaust filter** of matching size. A fan with no way out moves very little air.
- **Leave a clear path.** Do not let wiring ducts or a large drive block the airflow, and keep the clearances in the drive manual.
- **Add a thermostat.** The fan then runs only when needed and the filters last longer.
- **Put filter cleaning on the maintenance plan.** A blocked filter is one of the first things to check on an overheating panel.

## Fitting a panel AC so that it works

- **Seal the panel first.** Close old fan cutouts, unused gland holes and gaps in door seals.
- **Do not set it too cold.** 35 °C is a common target. A very low setting wastes power and brings condensation.
- **Route the condensate drain** away from the panel, without kinks.
- **Leave space around the unit** so that the hot air it blows out is not drawn back in.

## Common mistakes

- **Adding more fans to a panel at the same temperature as the room.** There is no margin left to use.
- **Using the weather forecast** instead of the temperature next to the panel.
- **Sizing on free-air CFM** and forgetting the filter.
- **Leaving fan openings open** after fitting an AC.
- **Ignoring future drives.** One more VFD can turn a fan panel into an AC panel.

## Need a second opinion?

If the outside is hotter than the inside should be, start with the [Panel AC Selection Tool](/tools/panel-ac). If your panel is in the 5 to 10 °C band, [send our engineers the panel size, the list of components and the site temperature](/enquiry/?brand=nvent&product=Panel+cooling+selection). We will work out the heat load and recommend a filter fan, a heat exchanger or a panel AC.
