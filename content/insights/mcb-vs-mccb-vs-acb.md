---
title: "MCB vs MCCB vs ACB: Which Circuit Breaker Do You Need?"
metaTitle: 'MCB vs MCCB vs ACB: Differences & How to Choose'
date: 2026-12-26
category: Technical Guides
author: Ajay
authorRole: Engineer
summary:
  - 'MCBs protect final circuits up to 125 A, MCCBs cover about 16 A to 1,600 A, and ACBs serve incomers from about 630 A to 6,300 A.'
  - 'A breaker''s breaking capacity must be at least the prospective fault level where it is installed.'
  - 'ACBs add short-time withstand (Icw), which allows selectivity so only the breaker nearest a fault trips.'
  - 'For critical feeders, check service breaking capacity (Ics) as well as ultimate breaking capacity (Icu).'
faq:
  - q: 'What is the difference between an MCB and an MCCB?'
    a: 'Current and breaking capacity. MCBs are DIN-rail breakers up to 125 A, typically 6 to 10 kA, with fixed trips. MCCBs run from about 16 A to 1,600 A, break 25 to 100+ kA, and offer adjustable protection.'
  - q: 'When do I need an ACB instead of an MCCB?'
    a: 'Typically above 1,600 A, at the main incomer from a transformer, or where you need short-time withstand for selectivity and draw-out construction for maintenance without shutdown.'
  - q: 'What is the difference between Icu and Ics?'
    a: 'Icu is the highest fault current a breaker can interrupt once. Ics is the fault current it can interrupt and remain in service, expressed as 25%, 50%, 75% or 100% of Icu.'
  - q: 'Which MCB curve should I use?'
    a: 'C-curve is the usual default. B-curve suits resistive loads and long cable runs; D-curve suits high-inrush loads such as transformers, motors and welding sets.'
excerpt: 'The practical differences between MCB, MCCB and ACB circuit breakers: current range, breaking capacity, trip settings, standards, and how to choose one.'
cover: /insights/mcb-vs-mccb-vs-acb/breaker-ranges.svg
coverAlt: 'Log-scale chart of typical rated current: MCB up to 125 A (commonly 6 to 63 A, 6 to 10 kA breaking capacity); MCCB about 16 to 1,600 A (25 to 100+ kA); ACB about 630 to 6,300 A (50 to 150 kA).'
coverCaption: 'Typical rated-current ranges. MCB and MCCB overlap from 16 to 125 A, and MCCB and ACB from 630 to 1,600 A.'
tags:
  - MCB
  - MCCB
  - ACB
  - Circuit Breakers
  - Low Voltage Switchgear
related:
  - label: ABB MCBs
    href: /partners/abb/mcb
  - label: ABB MCCBs
    href: /partners/abb/mccb
  - label: ABB Air Circuit Breakers
    href: /partners/abb/acb
  - label: Mitsubishi Electric ACBs
    href: /partners/mitsubishi/acb
  - label: Price Lists & Catalogues
    href: /downloads
---

All three do the same basic job: they carry current normally and open the circuit automatically when there is an overload or short circuit. What separates them is **how much current they carry**, **how big a fault they can safely break**, and **how much you can adjust them**.

## The short answer

| | MCB | MCCB | ACB |
|---|---|---|---|
| Full name | Miniature Circuit Breaker | Moulded Case Circuit Breaker | Air Circuit Breaker |
| Typical current range | Up to 125 A (commonly 6 to 63 A) | About 16 A to 1,600 A | About 630 A to 6,300 A |
| Typical breaking capacity | 6 to 10 kA (up to about 25 kA) | 25 to 100+ kA | 50 to 150 kA |
| Trip settings | Fixed | Fixed, or adjustable on electronic models | Fully adjustable electronic release |
| Standard | IS/IEC 60898-1 (household); IEC 60947-2 (industrial) | IEC 60947-2 | IEC 60947-2 |
| Mounting | DIN rail | Fixed or plug-in, panel mounted | Fixed or draw-out |
| Typical use | Final circuits: lighting, sockets, small loads | Feeders, motor circuits, sub-distribution | Incomers, main switchboards, transformers |

## MCB: final circuit protection

The MCB is the small DIN-rail breaker in every distribution board. It protects **final circuits**, the individual lighting, socket and small-equipment circuits.

**Trip curves** decide how much inrush the MCB tolerates before tripping magnetically:

| Curve | Instantaneous trip | Use for |
|---|---|---|
| B | 3 to 5 × rated current | Resistive loads, lighting, sockets, long cable runs |
| C | 5 to 10 × rated current | General commercial and industrial loads, small motors |
| D | 10 to 20 × rated current | High-inrush loads: transformers, motors, welding sets |

A C-curve MCB is the usual default. If an MCB trips every time a small transformer or motor is switched on, the curve is probably too low.

## MCCB: the workhorse of industrial distribution

When the current goes above what an MCB can handle, or the fault level at that point is too high, you move to an MCCB. It is a larger, sturdier breaker in a moulded insulating case.

What MCCBs add:

- **Much higher breaking capacity.** Essential close to a transformer, where fault currents are high.
- **Adjustable protection.** Thermal-magnetic MCCBs let you adjust the overload setting. Electronic-release MCCBs allow separate adjustment of long-time, short-time and instantaneous protection, plus earth fault on some models.
- **Accessories.** Shunt trips, undervoltage releases, auxiliary contacts, motor operators and rotary handles.
- **Motor-protection versions.** Magnetic-only MCCBs for use with a separate overload relay in [Type-2 coordinated starters](/insights/type-2-coordination-motor-starter-selection).

## ACB: the main incomer

At the top of the system, typically the main incomer from a transformer or the bus coupler in a large switchboard, you'll find an ACB. ACBs handle the highest currents and add features that matter at that level:

- **Short-time withstand rating (I<sub>cw</sub>).** An ACB can stay closed through a fault for a short, set time (for example up to 1 second), letting a downstream breaker clear it first. This is how you get **selectivity**: only the breaker nearest the fault trips, so the rest of the plant stays on.
- **Draw-out construction.** The breaker can be racked out for maintenance or replacement without shutting down the whole board.
- **Advanced protection relays.** Metering, communication, event logs and protection settings for generator, transformer or ring-main schemes.
- **Long maintainable life.** Contacts and arc chutes can be inspected and replaced.

## Two ratings people confuse: I<sub>cu</sub> and I<sub>cs</sub>

Both appear on MCCB and ACB datasheets:

- **I<sub>cu</sub> (ultimate breaking capacity):** the highest fault current the breaker can interrupt once. It may not be fit for further service afterwards.
- **I<sub>cs</sub> (service breaking capacity):** the fault current the breaker can interrupt and remain in service. It is expressed as a percentage of I<sub>cu</sub> (25%, 50%, 75% or 100%).

For critical feeders, check I<sub>cs</sub> as well as I<sub>cu</sub> against the fault level. A breaker with a high I<sub>cu</sub> but a low I<sub>cs</sub> may need replacing after a single serious fault.

## How to choose, in four questions

1. **What current does the circuit carry?** Up to about 63 A, an MCB is usually enough. Up to about 1,600 A, an MCCB. Above that, an ACB.
2. **What is the prospective fault level at that point?** The breaker's breaking capacity must be at least this value. The closer you are to the transformer, the higher it is, which is why breakers near the incomer need higher ratings even at modest current.
3. **Do you need adjustable settings or selectivity?** If upstream and downstream breakers must coordinate so only the nearest one trips, you need adjustable MCCBs and, at the top, an ACB with short-time withstand.
4. **How critical is maintenance without shutdown?** If the board must stay live, choose draw-out ACBs or plug-in MCCBs.

## A typical arrangement

In a typical factory supplied by a 1,000 kVA transformer:

<figure>
  <img src="/insights/mcb-vs-mccb-vs-acb/typical-arrangement.svg" alt="A 1,000 kVA transformer feeds a 1,600 A draw-out ACB incomer. MCCB feeders, typically 100 to 630 A, supply the MCC, sub-distribution boards and the lighting and small-power board, where MCBs of 6 to 32 A with RCCBs or RCBOs protect the final circuits." width="800" height="450" loading="lazy" />
  <figcaption>ACB at the incomer, MCCBs on the feeders and MCBs in the final circuits.</figcaption>
</figure>

- **Main incomer:** a 1,600 A ACB, draw-out, with an electronic release.
- **Outgoing feeders to MCCs and sub-distribution boards:** MCCBs from 100 A to 630 A.
- **Lighting and small-power distribution boards:** MCBs from 6 A to 32 A, with RCCBs or RCBOs for earth-leakage protection where people are at risk.

## Need help selecting?

SSC Control supplies MCBs, MCCBs and ACBs from ABB and Mitsubishi Electric. Download the latest [price lists and catalogues](/downloads), or [send us your single-line diagram](/enquiry/?brand=abb&product=ABB+MCCB) and our team will propose a coordinated breaker selection.
