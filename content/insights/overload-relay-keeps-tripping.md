---
title: 'Overload Relay Keeps Tripping: How to Find the Cause'
metaTitle: 'Overload Relay Keeps Tripping? Causes and Fixes'
date: 2026-12-26
category: Technical Guides
author: Ajay
authorRole: Engineer
excerpt: 'Measure the current in all three phases first. The reading tells you if the cause is the load, the supply, a lost phase, the setting or the relay itself.'
cover: /insights/overload-relay-keeps-tripping/three-current-readings.svg
coverAlt: 'Finding why an overload relay trips from three clamp meter readings on a 7.5 kW motor with a 15.5 A nameplate current. Readings of 18.8, 18.9 and 18.7 A are equal and high, so look at the load or supply voltage. Readings of 0, 20 and 20 A mean a lost phase, so stop and check fuses, contacts and terminals. Readings of 14.8, 14.9 and 14.7 A are equal and normal, so check the relay setting, terminals and heat around the relay.'
coverCaption: 'Three readings, three different faults. Measure before you touch the dial. Currents shown are examples.'
summary:
  - 'Measure the current in all three phases before changing anything. The pattern tells you where the fault is.'
  - 'Equal and high currents point to the load or supply voltage. One phase at zero means a lost phase. Equal and normal currents point to the setting, the terminals or the relay.'
  - 'Set the relay to the motor nameplate current. In star-delta with the relay in the phase circuit, set it to 0.58 times that current.'
  - 'A correctly set relay holds at 1.05 times its setting and must trip at 1.2 times within two hours.'
  - 'Never raise the setting above the nameplate current to stop the tripping. That removes the motor protection.'
faq:
  - q: 'Can I increase the overload setting to stop it tripping?'
    a: 'Not above the motor nameplate current. The relay is telling you that the motor is drawing too much or that something else is wrong. Raise the setting only if it was below the nameplate value to begin with.'
  - q: 'Why does my overload relay trip only when the motor starts?'
    a: 'The start takes longer than the trip class allows. The load may be heavy, the voltage may drop during starting, or the motor may be starting too often. Check the starting time first, then whether a slower class suits the motor.'
  - q: 'Why does it trip only in the afternoon or in summer?'
    a: 'Heat. The panel may be hotter than the range the relay can compensate for, or supply voltage may sag at that time of day and raise the current. Measure the temperature beside the relay and the voltage when it trips.'
  - q: 'How long should I wait before resetting an overload relay?'
    a: 'A few minutes, so that the bimetal strips and the motor cool. If the reset will not hold, it is still hot. Find the cause before restarting, because each restart heats the motor again.'
  - q: 'How do I know if the overload relay itself is faulty?'
    a: 'If all three currents are equal and below the setting, the terminals are tight and cool, and the panel is within the relay temperature range, the relay is suspect. Replace it with one of the same type and range.'
tags:
  - Overload Relay
  - Motor Protection
  - Troubleshooting
  - Star-Delta
  - Contactors
related:
  - label: ABB Overload Relays
    href: /partners/abb/overload-relays
  - label: Mitsubishi Electric Overload Relays
    href: /partners/mitsubishi/overload-relay
  - label: Motor Starter Selection Tool
    href: /tools/motor-starter
  - label: 'Guide: Type 2 Coordination'
    href: /insights/type-2-coordination-motor-starter-selection
---

When an overload relay keeps tripping, measure the current in all three phases with the motor running under load. Equal and high currents mean the motor is overloaded or the voltage is low. One phase at zero means a lost phase. Equal and normal currents mean the setting, the connections or the relay itself is at fault.

That one measurement saves most of the guesswork. This guide shows how to read it, and what to check next in each case.

> **Safety first.** Measuring current in a live panel is a job for a qualified person with the right protective equipment. For every other check, isolate the supply, lock it off and prove it dead. If the relay is on automatic reset, the motor can restart without warning.

## What the relay is telling you

A thermal overload relay has a bimetal strip in each phase. Motor current heats the strips, they bend, and after a time they open the control contact (95-96). The contactor drops out and the motor stops.

Three facts help when you are fault finding:

- **The dial is the motor current, not the trip current.** ABB states for its thermal relays that they do not trip at 1.05 times the setting, and do trip at 1.2 times the setting. IEC 60947-4-1 allows up to two hours at 1.2 times, starting from the warm state.
- **Higher current trips it faster.** A small overload takes many minutes. A stalled motor takes seconds.
- **A lost phase trips it sooner.** Most modern relays are phase loss sensitive, so they react at a lower current when one phase is missing.

A relay that trips is usually doing its job. Start by assuming it is right.

## Step 1: Note when it trips

| When it trips | Look here first |
|---|---|
| During starting | Long starting time, heavy load, voltage drop, wrong trip class |
| Seconds after starting | Jammed load, lost phase, star-delta changeover fault |
| After several minutes or more | Steady overload, low voltage, setting too low |
| After several starts in a row | Too many starts per hour |
| On hot afternoons | Panel temperature, low supply voltage, poor motor cooling |
| At random | Loose terminal, worn contactor contacts, load that jams now and then |

## Step 2: Measure all three phases

Clamp each phase in turn on the motor side, under normal load. Write down the three currents, the three line voltages at the same moment, the nameplate current and the relay setting.

### Case A: equal and above the nameplate current

The relay is right and the motor is overloaded. Check:

1. **The driven load.** Bearings, gearbox, belt tension, a blocked pump, a fan running with its damper wide open, material building up in a conveyor.
2. **The supply voltage at the motor.** For the same load, a motor draws more current when the voltage is low. Compare it with the nameplate.
3. **The motor connection.** A motor wired in delta that should be in star, or the reverse, draws the wrong current from the first start.
4. **The motor size.** If the process has changed since the motor was chosen, it may now be too small.

### Case B: one phase at zero, or clearly different

Stop the motor. Running on two phases quickly overheats the windings. Check:

1. **The incoming supply:** a blown fuse or a tripped or worn pole.
2. **The contactor:** burnt or worn main contacts on one pole. This is a common and often missed cause.
3. **Every terminal** from the breaker to the motor terminal box.
4. **The motor windings:** compare the resistance of the three windings, and test the insulation with the motor disconnected from the panel.

If all three phases are present but unequal, measure the voltages. A small voltage unbalance causes a much larger current unbalance. If the voltages are balanced and the currents are not, suspect the motor or a poor joint.

### Case C: equal and at or below the nameplate current

The motor is fine, so look at the relay and what surrounds it:

1. **The setting.** It may be below the nameplate current, or knocked during maintenance.
2. **The terminals.** A loose joint gets hot and passes that heat into the relay. Look for discoloured insulation.
3. **The panel temperature.** Thermal relays compensate for ambient temperature only within a range. For ABB TA relays, compensated operation is stated from −25 to +55 °C. See our guide to [choosing a panel fan or panel AC](/insights/panel-fan-or-panel-ac).
4. **Heat from neighbours.** Relays packed tightly beside drives, resistors or large contactors run hotter.
5. **The control circuit.** Check that the relay itself has tripped. A loose wire at 95-96 or a failing contactor coil also stops the motor, and looks the same from outside.

## Is the setting right?

**Direct on line:** set the dial to the motor nameplate current.

Take a 7.5 kW, 415 V motor with a nameplate current of 15.5 A, protected by a relay with a 13 to 19 A range. Set it to 15.5 A.

<figure>
  <img src="/insights/overload-relay-keeps-tripping/setting-and-trip-points.svg" alt="An overload relay with a 13 to 19 A dial set to a motor nameplate current of 15.5 A. Up to 1.05 times the setting, 16.3 A, it does not trip. At 1.2 times the setting, 18.6 A, it must trip within two hours. Between the two it may or may not trip." width="800" height="450" loading="lazy" />
  <figcaption>Set the dial to the nameplate current. The relay already includes its own margin.</figcaption>
</figure>

- It holds up to 1.05 × 15.5 = **16.3 A**.
- It must trip at 1.2 × 15.5 = **18.6 A**, within two hours.
- So there is no need to add 10 or 20% "to be safe". The relay already has that margin built in.

**Star-delta:** where the relay sits decides the setting. In the phase circuit, which is the usual position, it carries only 58% of the line current. A 22 kW motor with a 41 A nameplate current needs a setting of 0.58 × 41, which is about **24 A**. If someone has set it to 41 A, the motor has no useful overload protection. If the relay is in the line instead, set it to the full 41 A.

If the nameplate current is outside the dial range, change the relay. Do not run it at the end of the scale and hope.

## Tripping on start: check the trip class

The trip class is the longest time the relay takes to trip at 7.2 times its setting from cold, roughly the current of a stalled motor.

| Class | Trips at 7.2 × setting within | Typical use |
|---|---|---|
| 10A | 2 to 10 s | Normal starts |
| 10 | 4 to 10 s | Normal starts |
| 20 | 6 to 20 s | Heavy starts: large fans, crushers, loaded conveyors |
| 30 | 9 to 30 s | Very long starts |

Time the start with a stopwatch. If a healthy motor needs longer to reach speed than the relay allows, there are two good answers:

- **A slower class**, if the motor maker allows that starting time. The breaker, contactor and cable must also suit it.
- **A gentler start.** A [soft starter](/partners/abb/soft-starters) or VFD limits the starting current. Set its own motor protection to match.

An electronic relay such as the ABB EF19 or EF45 has a selectable class, so one relay can cover normal and heavy starts.

## Too many starts

Every start heats both the motor and the relay. ABB gives up to **15 operations per hour** as acceptable for its T and TA thermal relays. More is possible, up to about 60 per hour at 40% duty, only when the start takes no more than one second and the current stays within 6 times the rated value.

If the process needs frequent starting, a thermal relay is the wrong tool. Use motor thermistors with a thermistor relay, or a VFD.

## What not to do

- **Do not raise the setting** above the nameplate current. The tripping stops, and the motor burns out later.
- **Do not bridge 95-96.** The motor is then unprotected.
- **Do not leave it on automatic reset** where a restart could hurt someone. It also hides the fault by restarting the motor again and again.
- **Do not keep pressing reset.** Each start adds heat to a motor that is already hot.
- **Do not replace the relay first.** It is the cause least often, so prove it with the three readings.

## Quick checklist

1. Note when it trips: on start, after minutes, in the heat, or at random.
2. Measure three currents and three voltages under load.
3. Compare them with the nameplate and the relay setting.
4. Equal and high: check load, voltage and connection.
5. Unequal or zero: stop, then check supply, contactor contacts, terminals and windings.
6. Equal and normal: check setting, terminals, temperature and control wiring.
7. Fix the cause, let everything cool, reset once and measure again.

## Still tripping?

[Send our engineers](/enquiry/?brand=abb&product=Overload+relay+problem) the motor nameplate, the relay type and setting, the starting method and your six readings. We will help you find the cause, and select a relay or a coordinated starter if one needs changing. For a new starter, use the [Motor Starter Selection Tool](/tools/motor-starter).
