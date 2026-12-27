---
title: 'Tube Extrusion Line Automation: A 400 m/min Winder with Automatic Spool Transfer'
metaTitle: 'Extrusion Line Automation: 400 m/min Automatic Winder'
date: 2026-12-27
category: Project Stories
author: SSC Control
excerpt: 'How we automated a 400 m/min tube extrusion line: a 100% automatic servo winder with spool transfer, FX5U PLCs, CC-Link IE, 10 VFDs and SCADA.'
cover: /insights/three-layer-tube-extrusion-line-automation/control-system.svg
coverAlt: 'Control system of a three-layer tube extrusion line. SCADA, an extruder HMI and a winder HMI connect to four FX5U PLCs over an Ethernet network with CC-Link IE. The first controls the extruder and capstan drives, the second extruders 1 and 2, the third extruder 3, and the fourth the winder servos.'
coverCaption: 'Four PLCs run the line, linked by CC-Link IE, with SCADA and two operator screens.'
summary:
  - 'The winder is 100% automatic. It winds a 3 mm, three-layer PVC tube at 400 m/min and transfers to a new spool at 3,000 m without stopping the line.'
  - 'Four Mitsubishi Electric FX5U PLCs, 10 VFDs, MR-JE-A servos and ICONICS SCADA run as one system, using CC-Link IE.'
  - 'Winder hunting was solved by tuning the dancer PID and adding acceleration and deceleration control in the PLC program.'
  - 'The 26 heating zones hold to within 1 °C after repeated auto-tuning and manual adjustment.'
  - 'Tube diameter is held to 0.02 mm, and SCADA creates a report for every drum.'
faq:
  - q: 'What is automatic spool transfer in a winder?'
    a: 'The winder moves the product from a full spool to an empty one by itself, without stopping the line. It needs two winding stations. On this line, the transfer happens at 3,000 metres, within 10 metres, at a line speed of 400 m/min.'
  - q: 'What does an extrusion line control system include?'
    a: 'Usually PLCs, temperature control for the barrel and die zones, VFDs for the extruders and capstans, a servo or VFD winder, operator screens and SCADA. On this line, four FX5U PLCs control 26 temperature zones, 10 VFDs and a servo winder.'
  - q: 'How is a winder kept in step with an extrusion line?'
    a: 'A dancer roller between the line and the winder moves when their speeds differ. The PLC reads that movement and corrects the winder speed with PID control. As the spool fills, the winder must also turn more slowly to keep the same line speed.'
  - q: 'Why does a winder hunt or change speed continuously?'
    a: 'Common causes are PID gains that are too high, a dancer signal that is noisy or slow, and acceleration steps that are too sharp. On this line, PID tuning with added acceleration and deceleration control solved it.'
  - q: 'Does the FX5U PLC support CC-Link IE?'
    a: 'Yes. The FX5U has a CC-Link IE Field Network Basic master function in its built-in Ethernet port, and can connect up to 16 remote stations. The same port can also be used for general Ethernet. Older units may need a firmware update.'
  - q: 'How many temperature zones can an FX5U PLC control?'
    a: 'It depends on the number of temperature modules. Each FX5-4LC module has four PID control loops, so 26 zones need at least seven modules. This line divides the zones between two PLCs.'
tags:
  - Extrusion Line Automation
  - FX5U PLC
  - CC-Link IE
  - Automatic Winder
  - VFD
  - SCADA
related:
  - label: Mitsubishi Electric PLCs
    href: /partners/mitsubishi/plc
  - label: Mitsubishi Electric Servo Systems
    href: /partners/mitsubishi/servo
  - label: Mitsubishi Electric VFDs
    href: /partners/mitsubishi/inverter
  - label: Mitsubishi Electric HMIs
    href: /partners/mitsubishi/hmi
  - label: ICONICS SCADA Software
    href: /solutions/industrial-software
  - label: PLC Control Panels
    href: /solutions/panel-manufacturing/plc-panel
  - label: Panel Manufacturing
    href: /solutions/panel-manufacturing
  - label: Solutions for Machine Builders
    href: /solutions/machine-builders
---

This tube extrusion line makes a 3 mm, three-layer PVC tube and winds it at 400 metres a minute. The main automation is the winder: it is 100% automatic and transfers from a full spool to an empty one without stopping the line.

Four FX5U PLCs, 10 VFDs, servos and SCADA run the line as one system. This project story covers the control design, the three problems we met during commissioning, and how we solved each one.

## Project at a glance

| Item | Detail |
|---|---|
| Product | 3 mm, three-layer PVC tube |
| Line speed | 400 m/min |
| Line length | About 49 m |
| PLC | 4 × Mitsubishi Electric [FX5U](/partners/mitsubishi/plc) |
| Drives | 10 × Mitsubishi Electric [FR-A, FR-D and FR-E series VFDs](/partners/mitsubishi/inverter) |
| Winder | Mitsubishi Electric [MR-JE-A servos](/partners/mitsubishi/servo), 100% automatic with spool transfer |
| Temperature control | 26 PID zones with FX5-4LC modules |
| Operator screens | Mitsubishi Electric [GS series HMIs](/partners/mitsubishi/hmi) |
| SCADA | [ICONICS GENESIS](/solutions/industrial-software) on an industrial PC |
| Network | Ethernet with CC-Link IE |
| Enclosures | [nVent Hoffman](/partners/nvent) |

## The product: a three-layer tube

The finished tube is 3 mm across, with an inner, a middle and an outer layer. The first two extruders form the inner layers and the third adds the outer one. The diameter is held to 0.02 mm.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/three-layer-tube.svg" alt="Cutaway drawing of the finished 3 mm tube showing the inner layer, middle layer and orange outer layer. Extruders 1 and 2 form the first two layers and extruder 3 adds the outer layer." width="800" height="450" loading="lazy" />
  <figcaption>The finished tube, with each layer cut back.</figcaption>
</figure>

## The winder: 100% automatic, with automatic spool transfer

The winder was the main automation in this project. It winds the tube, transfers to a new spool and carries on, without an operator and without stopping the line.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/winder.jpg" alt="The automatic winder on the tube extrusion line, a blue and white enclosed machine with a spool of orange tube inside, fed through a tall set of guide rollers" width="552" height="590" loading="lazy" />
  <figcaption>The automatic winder. Tube comes in over the rollers on the left.</figcaption>
</figure>

It has two winding stations, each with its own servo. A traverse moves the tube evenly across the spool as it winds.

The automatic spool transfer works like this:

1. **Winding:** the tube winds onto the first spool while an empty spool waits on the second station.
2. **Transfer:** at 3,000 metres, the winder moves the tube to the empty spool. The line keeps running at speed.
3. **Exchange:** the full spool comes out, an empty one goes in, and the cycle repeats.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/spool-transfer.svg" alt="Automatic spool transfer in three steps. Spool A fills while empty spool B waits. At 3,000 metres the tube moves to spool B without stopping the line. The full spool comes out and an empty one goes in." width="800" height="450" loading="lazy" />
  <figcaption>The line does not stop when a spool is full.</figcaption>
</figure>

The transfer happens within 10 metres of the set length. At 400 m/min, 10 metres pass in **1.5 seconds**. A 3,000 metre spool fills in seven and a half minutes, so the winder makes this transfer about eight times an hour.

## Why is winding at 400 m/min difficult?

At 400 m/min, tube reaches the winder at **6.7 metres a second**. A delay of just 0.1 seconds means 0.67 metres of tube that is too tight or too loose.

The spool adds a second difficulty. Its speed must fall as it fills:

**Spool speed (rpm) = line speed (m/min) ÷ (π × spool diameter in metres)**

Take a spool that grows from 0.25 m to 0.5 m across, as an example. At 400 m/min it must slow from about 509 rpm to 255 rpm, smoothly, while the line keeps running.

## How is the line arranged?

The first two extruders sit on a raised platform, with the third further along. In between, the tube is cooled, stretched and relaxed, with capstans pulling it from one stage to the next.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/line-layout.svg" alt="Side view of the tube extrusion line, about 49 metres long. Extruders 1 and 2 stand on a raised platform, followed by cooling, capstans, a diameter check, extruder 3, a cooling trough, a hot stretching bath, hot air relaxation, final cooling with a diameter check, and the automatic winder." width="800" height="450" loading="lazy" />
  <figcaption>Every stage has to stay in step, from the first extruder to the winder.</figcaption>
</figure>

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/extruder.jpg" alt="One of the extruders on the line, with a steel hopper on top, a heated barrel and a green and yellow machine base" width="765" height="718" loading="lazy" />
  <figcaption>One of the three extruders. The steel hopper on top feeds the plastic.</figcaption>
</figure>

## The control system

Each PLC has its own part of the line, so a machine section can be tested and tuned separately.

| PLC | What it controls |
|---|---|
| Main drive PLC | VFDs for the extruders and capstans |
| Extruder 1 and 2 PLC | Heaters and sensors, with PID temperature control |
| Extruder 3 PLC | Heaters and sensors, with PID temperature control |
| Winder PLC | Two winder servos, the traverse servo and the traverse VFD |

Together they handle:

| Signal type | Points |
|---|---|
| Digital inputs | 105 |
| Digital outputs | 95 |
| Temperature channels | 30 |
| Analog inputs | 10 |
| Analog outputs | 4 |

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/panel-line-up.jpg" alt="The finished control panels, SCADA console and winder operator station lined up on a blue workshop floor" width="560" height="290" loading="lazy" />
  <figcaption>The panels and operator stations, in the workshop.</figcaption>
</figure>

### Communication: CC-Link IE and Ethernet

A change in one part of the line has to reach the others quickly, so communication was central to the design.

- **PLCs, HMIs and SCADA** share one Ethernet network, using **CC-Link IE** and Mitsubishi Electric's simple CPU communication to exchange data.
- **PLC to VFDs:** the drives use the inverter communication protocol. The PLC sends speed commands and reads back the running data.
- **Extruder HMI:** it connects to all four PLCs, so the operator sees the whole line on one screen.

CC-Link IE Field Network Basic is built into the FX5U's Ethernet port. It runs beside general Ethernet traffic, so control data and SCADA can share the same cabling.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/inside-panels.jpg" alt="Two open control panels. The left panel holds rows of Mitsubishi Electric variable frequency drives. The right panel holds a PLC, terminal blocks, relays and switchgear on neatly wired mounting rails." width="1210" height="800" loading="lazy" />
  <figcaption>Left: the drive panel. Right: a control panel with its PLC and switchgear.</figcaption>
</figure>

### Servo selection: MR-JE-A in place of MR-J4

The first design used MR-J4 servos with a motion module. We changed to the MR-JE-A series and handled the motion in the PLC program.

MR-JE-A is a general-purpose servo that takes pulse or analog commands, so it does not need a servo network. This reduced the hardware cost. In return, acceleration, deceleration and spool transfer had to be written and tuned in the PLC.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/panel-details.jpg" alt="Three close-up photos: the SCADA console with its screen, two rows of Mitsubishi Electric drives inside a panel, and rows of relays and terminals with neat wiring" width="920" height="400" loading="lazy" />
  <figcaption>The SCADA console, the drives, and the relays and terminals.</figcaption>
</figure>

## Three commissioning problems, and how we solved them

### 1. The winder servo kept hunting

**Problem:** the winder takes its speed correction from a dancer roller. The servo speed kept rising and falling around that reference.

**Solution:** we tuned the PID control, then added separate acceleration and deceleration adjustment in the PLC program. The winder now follows the line smoothly.

### 2. Ten motors would not stay synchronised

**Problem:** the extruder and capstan motors did not follow changes in line speed together. They cannot simply run at one speed, because the tube is stretched between stages.

**Solution:** we added calculations to set each motor's speed from the line speed, with matching acceleration and deceleration. All 10 motors now speed up and slow down together.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/scada-motors.jpg" alt="SCADA motor control page showing set speed, actual speed and current for three extruders, the capstans and the draw gear, each with start and stop buttons" width="565" height="392" loading="lazy" />
  <figcaption>The motor page during ramp-up. Every motor shows its set speed, actual speed and current.</figcaption>
</figure>

### 3. Temperature accuracy across 26 zones

**Problem:** the first tuning did not hold every zone accurately enough.

**Solution:** we ran auto-tuning several times, then adjusted the PID settings by hand. Each zone now holds to within 1 °C.

<figure>
  <img src="/insights/three-layer-tube-extrusion-line-automation/scada-temperature.jpg" alt="SCADA console showing the extruder 3 page, with heater and blower status, set temperature, actual temperature and alarm limits for each heating zone" width="1020" height="575" loading="lazy" />
  <figcaption>The extruder 3 page. Each zone shows its set and actual temperature, with alarm limits.</figcaption>
</figure>

## What did the line achieve?

| Measure | Result |
|---|---|
| Line speed | 400 m/min |
| Tube diameter accuracy | 0.02 mm on a 3 mm tube |
| Winding | 100% automatic |
| Automatic spool transfer | At 3,000 m, within 10 m, without stopping |
| Temperature control | Within 1 °C in all 26 zones |

## SCADA and drum reports

SCADA records data from every VFD and temperature zone. For each drum it creates a report with:

- Date and time
- Unique drum number
- Tube length
- Variation in tube diameter

If a question comes up about a drum later, its production record is there.

## What do you need to plan a similar line?

Have these ready before choosing any hardware:

1. Tube or pipe size, material and number of layers
2. Target line speed
3. Motor list, with kW and speed range
4. Number of heating zones and heater ratings
5. Empty and full spool diameter, spool weight and length per spool
6. Data and reports you want to keep

For the drives, start with our [VFD sizing guide](/insights/vfd-sizing-guide) or the [VFD selection tool](/tools/vfd).

[Tell our engineers about your line](/enquiry/?brand=mitsubishi&product=Extrusion+line+automation), and we will plan the PLC, drives, servos, SCADA and panels with you.
