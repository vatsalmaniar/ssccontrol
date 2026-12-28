---
title: "VFD Sizing Guide: Why Motor kW Alone Isn't Enough"
metaTitle: 'How to Size a VFD: Current, Duty and Derating'
date: 2026-11-29
category: Technical Guides
author: Ashish
authorRole: Engineer
reviewedBy: Mehul
summary:
  - 'Size a VFD so its rated output current at the required duty is at least the motor nameplate current.'
  - 'Fans and centrifugal pumps can use a light-duty rating; conveyors, mixers, crushers and hoists need normal duty.'
  - 'The same drive has a lower kW rating at normal duty, so a 22 kW conveyor needs an FR-A840-00620, not the 00470.'
  - 'Derate for high ambient temperature, altitude above 1,000 m, high carrier frequency and long motor cables.'
faq:
  - q: 'Can I select a VFD by motor kW?'
    a: 'Only for simple fans and pumps with a standard 4-pole motor. Otherwise size by current: the drive''s rated current at the required duty must be at least the motor nameplate current.'
  - q: 'What is the difference between light duty and normal duty on a VFD?'
    a: 'The overload capacity. On the Mitsubishi FR-A800, light duty allows 120% for 1 minute and normal duty 150% for 1 minute. Normal duty suits loads that start under full torque or see shock loads.'
  - q: 'When does a VFD need derating?'
    a: 'When the ambient temperature exceeds the rated maximum, above 1,000 m altitude, at a raised carrier frequency, or with long motor cables. Check the manufacturer''s derating curves.'
  - q: 'Do I need a braking resistor?'
    a: 'If the load decelerates quickly or overhauls the motor, such as a lowering hoist or a large flywheel, the drive can trip on overvoltage without a braking resistor or regenerative unit.'
excerpt: 'How to size a variable frequency drive using motor current, duty rating and derating rather than motor kW alone, with Mitsubishi FR-A840 examples.'
cover: /insights/vfd-sizing-guide/vfd-duty-ratings.svg
coverAlt: 'The same FR-A840-00470 drive is rated 22 kW and 47 A at super light duty, 22 kW and 43 A at light duty, but only 18.5 kW and 38 A at normal duty. A 22 kW conveyor needing normal duty therefore needs the FR-A840-00620, rated 22 kW and 44 A at normal duty.'
coverCaption: 'The same drive is rated lower at normal duty, so a 22 kW conveyor needs the next frame up.'
tags:
  - VFD
  - Inverter
  - Drive Sizing
  - Mitsubishi Electric
  - FR-A800
related:
  - label: VFD Selection Tool
    href: /tools/vfd
  - label: Mitsubishi Electric Inverters
    href: /partners/mitsubishi/inverter
  - label: Panel AC Sizing Calculator
    href: /tools/panel-ac
  - label: 'Guide: Mitsubishi VFD Fault Codes'
    href: /insights/mitsubishi-vfd-fault-codes
---

The quickest way to choose a VFD (variable frequency drive, also called an inverter) is to match its kW rating to the motor's kW. For a simple fan or pump that often works. For anything with a heavy load, frequent starts, or an unusual motor, it is how drives end up tripping on overcurrent within the first week.

This guide covers the three things that matter more than the kW figure: **current**, **duty rating** and **derating**.

## 1. Size by current, not just kW

A VFD is limited by the current its output transistors can carry, not by kW. The kW figure on a drive is only a convenient label for "a typical 4-pole motor of this size".

Your motor may draw more than the typical figure if it is:

- A **6-pole or 8-pole** (slower) motor. These draw more current than a 4-pole motor of the same kW.
- An **older or lower-efficiency** motor.
- A **rewound** motor.
- A **special-purpose** motor, such as a submersible pump motor.

**Rule:** the drive's rated output current, at the duty you need, must be at least the motor nameplate current.

## 2. Choose the right duty rating

Most industrial drives carry several ratings on the same hardware, depending on how much overload the application needs. On the Mitsubishi Electric FR-A800 series they are:

| Duty | Overload capacity | Typical applications |
|---|---|---|
| Super Light Duty (SLD) | 110% for 1 min, 120% for 3 s | Centrifugal fans and pumps |
| Light Duty (LD) | 120% for 1 min, 150% for 3 s | Fans and pumps with some load variation |
| Normal Duty (ND) | 150% for 1 min, 200% for 3 s | Conveyors, mixers, extruders, crushers, hoists |

Fans and centrifugal pumps need very little torque at low speed and almost never overload, so a **light-duty** rating is fine. A loaded conveyor has to break away from standstill with full torque, and a crusher sees shock loads, so they need **normal duty** and its higher overload capacity.

The same drive hardware gives a **higher kW rating at light duty** and a **lower kW rating at normal duty**. Picking the wrong duty is the single most common sizing error.

## Worked example: same motor, two applications

A 22 kW, 4-pole, 415 V motor. From the Mitsubishi FR-A840 ratings:

| Application | Duty | Drive | Rating at that duty |
|---|---|---|---|
| Cooling-tower fan | SLD | FR-A840-00470 | 22 kW, 47 A |
| Loaded belt conveyor | ND | FR-A840-00620 | 22 kW, 44 A |

For the conveyor, the 00470 drive's normal-duty rating is only 18.5 kW, so you have to move up a frame to the 00620. Same motor, one size larger drive, purely because of the duty.

Now suppose the conveyor motor is a 6-pole unit with a nameplate current of 46 A. At normal duty the 00620 is rated 44 A, which is too small, so you would go up again to the 00770 (30 kW, 57 A at ND). Checking current caught a problem that a kW-only selection would have missed.

## 3. Apply derating

Drive ratings assume standard conditions. Outside them, a drive has to be derated, which means choosing a larger one:

- **Ambient temperature.** Ratings assume a set maximum ambient (for example 40 °C or 50 °C depending on duty). In a hot panel, check the manufacturer's derating curve, or [cool the panel properly](/insights/panel-ac-heat-load-calculation).
- **Altitude.** Above 1,000 m, thinner air cools the heatsink less effectively, so output current must be reduced.
- **High carrier (switching) frequency.** Raising the carrier frequency to make the motor quieter increases drive losses. Many drives derate above their default setting.
- **Long motor cables.** Long runs increase capacitive charging current, which can cause nuisance trips. An output reactor or a larger drive may be needed. Check the maximum cable length in the manual.

## 4. A few other checks

- **One drive, several motors.** Size the drive for the sum of all motor currents plus margin, and give each motor its own thermal overload, because the drive cannot protect them individually.
- **Braking.** Fast deceleration or overhauling loads (lowering a hoist, stopping a large flywheel) push energy back into the drive. You may need a braking resistor or regenerative unit, otherwise the drive trips on overvoltage.
- **Single-phase supply.** Running a three-phase drive from a single-phase supply needs heavy derating. Confirm with the manufacturer first.
- **Heat.** A drive dissipates roughly 3% of its rated power as heat inside the panel. Include it in your [panel cooling calculation](/tools/panel-ac).

## Quick checklist

1. Motor nameplate current, kW, voltage and pole count.
2. Application type, then duty rating (light or normal).
3. Drive current at that duty ≥ motor current.
4. Derating for ambient, altitude, carrier frequency and cable length.
5. Braking requirement.
6. Panel cooling for the drive's heat loss.

## Use the selection tool

Our [VFD Selection Tool](/tools/vfd) has the full Mitsubishi FR-A840 / FR-A842 400 V range built in. Enter the motor kW or HP, choose the duty, and it shows the matching drive and its rated current. Then check that current against your motor nameplate as described above.

For applications that need derating, braking or multi-motor control, [send us the details](/enquiry/?brand=mitsubishi&product=Mitsubishi+VFD) and our drives team will size it with you.
