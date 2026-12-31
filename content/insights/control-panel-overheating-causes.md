---
title: 'Control Panel Overheating: How to Find the Cause'
metaTitle: 'Control Panel Overheating? Find the Cause in 3 Steps'
date: 2026-12-31
category: Technical Guides
author: Jay
authorRole: Engineer
excerpt: 'Measure the air outside and inside the panel, then look for one hot spot. The readings show if the cause is the site, the airflow, added heat or a loose joint.'
cover: /insights/control-panel-overheating-causes/three-overheating-patterns.svg
coverAlt: 'Three patterns of control panel overheating, for a panel designed to run 10 degrees C above the outside air. First, 45 degrees outside and 55 inside: the rise is normal, so the site is too hot for a fan. Second, 36 outside and 56 inside: the rise is 20 degrees, so airflow is blocked or heat was added. Third, 36 outside and 46 inside, but one terminal at 71 degrees: the air is fine, so check that joint.'
coverCaption: 'Three panels, three different faults. Compare the rise with what the panel was designed for. Temperatures are examples.'
summary:
  - 'Measure the air outside the panel and the air inside it. The difference, called the temperature rise, tells you where to look.'
  - 'Normal rise but a hot site means a fan cannot fix it. A rise well above design means blocked airflow or added heat.'
  - 'If the air is fine but one terminal or device is hot, look for a loose joint or an overload at that point.'
  - 'Expected rise with a fan in °C = 3.1 × heat in watts ÷ airflow in m³/h. Double the expected rise means about half the airflow.'
  - 'Opening the panel door is not a fix. It exposes live parts and lets dust in.'
faq:
  - q: 'What is the maximum temperature allowed inside a control panel?'
    a: 'It is set by the most sensitive component in the panel, not by one general number. A Mitsubishi FX5U PLC is rated up to 55 °C. An FR-A800 drive is rated up to 50 °C at normal duty and 40 °C at super light duty. Take the lowest limit in your panel.'
  - q: 'Why does my panel overheat only in summer?'
    a: 'A fan-cooled panel always runs a fixed number of degrees above the outside air. If the rise is 10 °C, a 45 °C afternoon means 55 °C inside. The panel may have no fault at all, but it now needs a panel AC or less heat inside.'
  - q: 'Can I keep the panel door open to cool it?'
    a: 'No. An open door exposes people to live parts, lets in dust and moisture, and upsets the airflow path of the fan. If the panel runs only with the door open, that proves a cooling problem which needs a proper fix.'
  - q: 'My panel AC is running but the panel is still hot. Why?'
    a: 'Usually the condenser or its filter is dirty, the unit is drawing in its own hot air, or the panel is not sealed and hot air is leaking in. If all three are fine, compare the heat load today with the AC capacity. Added drives may have outgrown it.'
  - q: 'How often should panel filters be cleaned?'
    a: 'There is no single interval, because it depends on the dust at your site. Check monthly at first and note how fast they clog. Then set the interval so that filters are changed before the temperature rise starts to climb.'
tags:
  - Panel Cooling
  - Control Panel
  - Troubleshooting
  - Heat Load Calculation
  - Panel AC
  - Thermal Imaging
related:
  - label: Panel AC Selection Tool
    href: /tools/panel-ac
  - label: Hicool Compact Fans
    href: /partners/hicool/compact-fans
  - label: nVent Hoffman Panel Accessories
    href: /partners/nvent/panel-accessories
  - label: 'Guide: Panel Fan or Panel AC?'
    href: /insights/panel-fan-or-panel-ac
---

To find why a control panel is overheating, measure two temperatures: the air outside the panel and the air inside it. If the difference is normal, the site is too hot for the cooling method. If it is too large, airflow is blocked or heat has been added. If the air is fine, look for one hot component or joint.

Fitting a bigger fan before taking these readings often changes nothing. This guide shows how to measure, what each pattern means, and which repair suits it.

> **Safety first.** Readings inside a live panel are for a qualified person with the right protective equipment. Before cleaning, tightening or changing anything, isolate the supply, lock it off and prove it dead. Drives hold a dangerous charge after switch-off, so wait the time given in the manual.

## Signs that a panel is too hot

- A VFD trips on heatsink or motor overheat, mostly in the afternoon. See our list of [Mitsubishi VFD fault codes](/insights/mitsubishi-vfd-fault-codes/).
- Breakers or [overload relays trip](/insights/overload-relay-keeps-tripping/) although the load has not changed.
- The PLC, HMI or power supply restarts or stops with no clear reason.
- Insulation is brown or brittle near one terminal, or there is a burnt smell.
- The panel works normally as soon as someone opens the door.

## Step 1: Take the right readings

Measure at the hottest time of day, with the machine at full load for at least an hour or two.

1. **Outside air.** Measure beside the panel, at the air inlet, out of direct sun. Do not use the weather report.
2. **Inside air.** Put the probe in the air just below the most sensitive device, usually the drive or PLC, and take a second reading near the top. Do not let the probe touch metal.
3. **Hot spots.** Scan terminals, breakers, contactors and busbar joints with a thermal camera, from a safe distance.

If you can, leave a small temperature logger inside for 24 hours. It shows if the peak follows the weather, the production load or the shift pattern.

Then work out one number: **temperature rise = inside air − outside air**.

## What should the rise be?

You need a figure to compare with. If the panel drawings do not give one, estimate it.

| Cooling | Expected rise |
|---|---|
| Filter fan | 3.1 × heat (W) ÷ airflow (m³/h) |
| Sealed panel, no fan | heat (W) ÷ (k × surface area in m²) |
| Panel AC | None. The inside should stay near the AC set point |

For painted steel, k is 5.5 W/m²·°C. Use the airflow with the filter fitted, not the free-air figure in the catalogue. The fan formula ignores the heat that leaves through the walls, so a healthy panel usually runs a little cooler than the result.

**For the heat figure, use the maker's data.** Mitsubishi publishes these losses for the FR-A840 at normal duty, rated current and 2 kHz carrier frequency:

| FR-A840 model | Total heat | Left inside if the heatsink is outside the panel |
|---|---|---|
| 7.5K | 220 W | 60 W |
| 15K | 390 W | 115 W |
| 30K | 690 W | 210 W |
| 55K | 1,290 W | 400 W |

## Pattern A: normal rise, hot site

**Example: 45 °C outside, 55 °C inside, 10 °C rise by design.** The cooling works as it was built to. The air it uses is simply too hot.

A fan can never bring the inside below the outside temperature, so a bigger fan gives only a few degrees. Panels are also normally designed for outside air of up to 40 °C, the usual indoor service condition in IEC 61439-1. Many shop floors in Gujarat pass that in May.

What helps:

- Shade the panel, or move it away from the furnace, oven or sunny wall.
- Take heat out of the panel, for example by mounting the drive heatsink outside.
- Seal the panel and fit a panel AC. Our guide to [choosing a panel fan or panel AC](/insights/panel-fan-or-panel-ac/) shows where the limit lies.

## Pattern B: the rise is too big

**Example: 36 °C outside, 56 °C inside, when 10 °C was expected.** Either less air is moving, or there is more heat to remove.

**Check the airflow first**, because it is the quickest to put right:

1. **Filter mats.** A mat that looks grey may already pass far less air. Clean or replace both the inlet and the exhaust.
2. **The fan.** Is it turning, at full speed and in the right direction? Listen for worn bearings.
3. **The thermostat.** It may be set too high, or have failed.
4. **The exhaust.** Boxes stacked against the grille stop a good fan from working.
5. **The path inside.** Wiring ducts, cables or a new device may block the air, or the air may go straight from inlet to exhaust without passing the drive.

**Then check for added heat:**

1. **New equipment.** Was a drive, power supply or HMI added after the panel was built?
2. **Higher load.** A drive gives off more heat as its load rises.
3. **Carrier frequency.** Raising it to quieten the motor increases drive losses.
4. **Heat from outside.** Look for new hot pipes, another panel's exhaust or afternoon sun on the door.

**If the panel has an AC**, clean the condenser and its filter, check that hot exhaust air is not drawn back in, and close every gap. Old fan openings left open are a common cause.

## Pattern C: the air is fine, one point is hot

**Example: 36 °C outside, 46 °C inside, but one terminal at 71 °C.** More cooling will not cure this. Something at that point is making heat.

Compare it with the same part on the other phases, at the same load. The electrical testing association NETA gives these guide values:

| Difference between similar parts, similar load | Suggested action |
|---|---|
| 1 to 3 °C | Possible fault, investigate |
| 4 to 15 °C | Probable fault, repair as time permits |
| Above 15 °C | Major fault, repair immediately |

If two poles are at 49 °C and the third is at 71 °C, the difference is 22 °C. Plan a shutdown now. Check, in this order:

- **The current in each phase.** A phase that carries more current runs hotter. Rule this out first.
- **The joint.** It may be loose, undersized or badly crimped. Isolate the supply, remake it if it is damaged, and tighten it to the maker's torque.
- **The device.** Worn contacts in a contactor or breaker heat one pole.

Two cautions. Heating rises with roughly the square of the current, so a joint that is warm at half load can be dangerous at full load. And bare, shiny metal reads falsely low on a thermal camera, so measure on insulation or tape beside the joint.

## Worked example: a drive that trips every afternoon

A floor-standing painted steel panel, 600 mm wide × 1,800 mm high × 400 mm deep, holds a 15 kW FR-A840 (390 W) and about 110 W of other devices. **Total heat: 500 W.** Its fan was chosen to move 155 m³/h with the filter fitted. The drive is used at its normal duty rating, so its limit is 50 °C.

**Expected rise:** 3.1 × 500 ÷ 155 = **10 °C**

**Measured in December:** 36 °C outside, 56 °C inside. The rise is **20 °C**, which is pattern B.

**What the airflow must be:** 3.1 × 500 ÷ 20 = 78 m³/h at most. That is **half the design airflow**. Nothing has been added to the panel, so the filters come first. The mats are packed with dust.

**After fitting new mats:** 36 + 10 = **46 °C**. The tripping stops.

**But look ahead to May.** With 45 °C outside, the same healthy panel reaches 45 + 10 = **55 °C**, above the drive limit. December's pattern B becomes pattern A in summer.

For a panel AC that holds 35 °C inside:

- Surface area: 2 × (0.6×1.8 + 0.4×1.8 + 0.6×0.4) = 4.08 m²
- Heat through the walls: 5.5 × 4.08 × 10 = 224 W
- Total with 20% margin: (224 + 500) × 1.20 = **869 W**

The next standard size is a **1.2 kW** unit. You can check it in our [Panel AC Selection Tool](/tools/panel-ac).

<figure>
  <img src="/insights/control-panel-overheating-causes/clogged-filter-and-summer-temperature.svg" alt="Inside temperature of one 500 W fan-cooled panel against a 50 degree C drive limit. With clogged filters and 36 degrees outside it reaches 56 degrees. With clean filters and 36 degrees outside it is 46 degrees. With clean filters and 45 degrees outside in May it reaches 55 degrees, above the limit again. With a 1.2 kW panel AC and 45 degrees outside it is held at 35 degrees." width="800" height="450" loading="lazy" />
  <figcaption>New filters solve December. They do not solve May.</figcaption>
</figure>

## What heat does to the components

Heat causes nuisance faults well before anything burns. Many devices carry less current when they are hot. ABB gives these values for S200 miniature circuit breakers, B, C and D curves:

| MCB rating at 30 °C | At 40 °C | At 50 °C | At 60 °C |
|---|---|---|---|
| 16 A | 15.1 A | 14.1 A | 13.1 A |
| 32 A | 30.2 A | 28.2 A | 26.1 A |
| 63 A | 59.4 A | 55.6 A | 51.4 A |

So a 32 A MCB carrying a steady 29 A is fine at 40 °C but overloaded at 50 °C. The breaker is not faulty. MCBs packed side by side need a further reduction, given in the maker's data. If a breaker is what trips, see [why an MCCB or RCCB keeps tripping](/insights/why-mccb-or-rccb-keeps-tripping/).

## What not to do

- **Do not run with the door open.** It exposes live parts, and dust collects on the boards.
- **Do not remove the filter mats.** The air flows better for a week, then the dust is inside the panel.
- **Do not add a fan to a sealed panel with an AC.** It pulls in hot, humid air.
- **Do not set the panel AC very low.** Condensation forms on cold surfaces. 35 °C is a common target.
- **Do not fit a larger breaker to stop the tripping.** The cable is then no longer protected.

## Quick checklist

1. Measure outside air, inside air and hot spots at the hottest time, at full load.
2. Work out the rise and compare it with the expected figure.
3. Normal rise, hot site: remove heat, shade the panel or fit an AC.
4. Rise too big: check filters, fan, exhaust and airflow path, then look for added heat.
5. One hot point: compare phases, check current, then remake the joint or replace the device.
6. Measure again after the repair, and work out the figure for the hottest day of the year.

## Still running hot?

[Send our engineers](/enquiry/?brand=nvent&product=Control+panel+overheating) the panel size, the list of main components, your outside and inside readings and a photo of the panel. We will work out the heat load and suggest the right fix, from a [fan](/partners/hicool/compact-fans/) to a panel AC.
