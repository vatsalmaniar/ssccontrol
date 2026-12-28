---
title: "Type-2 Coordination Explained: How to Select the MCCB, Contactor and Overload for Your Motor"
metaTitle: 'Type-2 Coordination: Motor Starter Selection Guide'
date: 2026-11-29
category: Technical Guides
author: Ajay
authorRole: Engineer
reviewedBy: Mehul
summary:
  - 'Type-2 coordination (IEC 60947-4-1) means the contactor and overload relay survive a short circuit and return to service after inspection.'
  - 'Type-2 is a property of a tested breaker, contactor and overload relay combination, not of any single device.'
  - 'A coordination table is only valid at the voltage and fault level it was tested at, for example 415 V and 50 kA.'
  - 'Select from the motor nameplate current, starting method and fault level, then confirm the current sits inside the overload setting range.'
  - 'In a star-delta starter with the overload in the delta circuit, set it to 0.58 × motor full-load current.'
faq:
  - q: 'What is the difference between Type-1 and Type-2 coordination?'
    a: 'Both must clear a short circuit without danger to people. Under Type-1 the contactor and overload relay may be damaged and need replacing. Under Type-2 they must stay usable after inspection, apart from light welding of contact tips that can be easily separated.'
  - q: 'Can I buy a Type-2 contactor?'
    a: 'No. Type-2 is proven by the manufacturer testing a specific breaker, contactor and overload relay together at a specific voltage and fault level. Changing any one device, even to a larger size, breaks the claim.'
  - q: 'When should I use a manual motor starter instead of an MCCB?'
    a: 'A manual motor starter suits smaller motors, typically up to about 30 kW, and includes overload protection. Use an MCCB with a separate overload relay for larger motors or where the specification asks for a moulded-case breaker.'
  - q: 'What should the overload be set to in a star-delta starter?'
    a: 'When the relay is in the delta (phase) circuit, set it to 0.58 × motor full-load current. For a 22 kW motor with a 41 A full-load current, that is about 24 A.'
excerpt: 'What Type-1 and Type-2 coordination mean under IEC 60947-4-1, and a step-by-step method to pick a matched MCCB, contactor and overload relay for any motor.'
cover: /insights/type-2-coordination-motor-starter-selection/type-2-feeder.svg
coverAlt: 'Two Type-2 coordinated combinations for a 7.5 kW, 415 V motor with 15.5 A full-load current on a 50 kA bus. Route A: ABB MS132-16 manual motor starter (10 to 16 A) with A30 contactor. Route B: XT2S160 MA 20 MCCB, A30 contactor and TA25DU19 overload relay (13 to 19 A).'
coverCaption: 'Two Type-2 coordinated combinations for a 7.5 kW motor, from the ABB table: the MMS route and the MCCB plus overload relay route.'
tags:
  - Type-2 Coordination
  - Motor Starter
  - MCCB
  - Contactor
  - Overload Relay
  - IEC 60947-4-1
related:
  - label: Type-2 Motor Starter Selection Tool
    href: /tools/motor-starter
  - label: ABB Manual Motor Starters
    href: /partners/abb/manual-motor-starters
  - label: ABB Contactors
    href: /partners/abb/contactors
  - label: ABB MCCBs
    href: /partners/abb/mccb
  - label: 'Guide: Why an Overload Relay Keeps Tripping'
    href: /insights/overload-relay-keeps-tripping
  - label: 'Guide: MCB vs MCCB vs ACB'
    href: /insights/mcb-vs-mccb-vs-acb
---

Almost every motor control centre (MCC) and panel specification issued in India today has the line *"starters shall be Type-2 coordinated as per IEC 60947-4-1"*. It is one of the most commonly specified, and most commonly misunderstood, requirements in panel building.

This guide explains what coordination means, how Type-1 and Type-2 differ, and how to select a matched set of protection devices for a motor without guessing.

## What "coordination" means

A motor feeder has three jobs, usually done by three devices:

- **Short-circuit protection:** the MCCB or manual motor starter (MMS), also called the SCPD (short-circuit protective device).
- **Switching:** the contactor, which starts and stops the motor thousands of times over its life.
- **Overload protection:** the thermal or electronic overload relay (OLR), which trips if the motor draws too much current for too long.

Coordination is about what happens to these devices **when a short circuit occurs** on the motor side. The breaker has to clear the fault fast enough that the contactor and overload relay survive it. How well they survive is what Type-1 and Type-2 define.

## Type-1 vs Type-2

IEC 60947-4-1 defines two levels of coordination:

| | Type-1 | Type-2 |
|---|---|---|
| Danger to people or installation | None allowed | None allowed |
| Damage to contactor and overload | Allowed; may need repair or replacement | Not allowed, except light welding of contactor tips that can be easily separated |
| Starter usable after the fault | Not guaranteed | Yes, after inspection |
| Downtime after a fault | Hours to days (find and fit spares) | Minutes |
| Upfront cost | Lower | Somewhat higher |

In plain terms: with **Type-1**, a short circuit is contained safely, but you will probably be replacing the contactor. With **Type-2**, the starter is back in service after a quick check.

For any process plant, where one motor stopping can stop a line, Type-2 pays for itself the first time a fault happens. That is why consultants specify it as standard.

## The rule most people miss

**Type-2 is a property of the combination, not of any single device.**

You cannot buy a "Type-2 contactor". Type-2 coordination is proven by the manufacturer testing a specific breaker, a specific contactor and a specific overload relay together, at a specific voltage and fault level. The result is published as a coordination table.

That means:

- Mixing a breaker from one table with a contactor from another breaks the claim, even if both are from the same brand.
- Choosing a larger contactor "to be safe" can also break it, because the tested combination is no longer the one you built.
- The table is only valid at the fault level it was tested at (for example 50 kA at 415 V). If your switchboard fault level is higher, you need a table tested at that level.

## How to select a Type-2 starter, step by step

### 1. Start from the motor nameplate

Note the **rated power (kW)**, **full-load current (FLC, in amps)** and **voltage**. Always use the nameplate current where you have it. Two 7.5 kW motors from different makes, or with different pole counts, can have noticeably different currents.

### 2. Decide the starting method

- **DOL (direct-on-line):** the motor is switched straight onto the supply. Simple, but inrush current is roughly 6 to 8 times FLC.
- **Star-delta:** the motor starts in star at reduced voltage, then switches to delta. It uses three contactors (line, delta and star) and reduces starting current to about one third of DOL.

### 3. Choose the short-circuit device: MMS or MCCB

- **Manual motor starter (MMS)** for smaller motors, typically up to about 30 kW. The MMS combines short-circuit and overload protection in one device, so no separate overload relay is needed.
- **MCCB with a separate overload relay** for larger motors, or where the specification asks for a moulded-case breaker. Motor-protection MCCBs have magnetic-only trip units sized for motor inrush.

### 4. Confirm the fault level

Check the prospective short-circuit current at the MCC bus. Most standard tables are published at 50 kA, 415 V. If the bus is rated higher, ask for the matching table.

### 5. Read the matched combination from the table

The table gives you the breaker, contactor and overload relay as one line. Pick the row for your motor kW and **check that your nameplate current falls inside the overload setting range**.

## Worked example: 7.5 kW motor, DOL

A 7.5 kW, 415 V motor with an FLC of about 15.5 A, on a 50 kA bus. From the ABB Type-2 tables:

| Route | Short-circuit device | Contactor | Overload |
|---|---|---|---|
| MMS | MS132-16 (setting range 10 to 16 A) | A30 | Built into the MMS |
| MCCB | XT2S160 MA 20 | A30 | TA25DU19 (13 to 19 A) |

On both routes you set the overload to the motor's FLC, here 15.5 A. If the nameplate said 17 A instead, the MS132-16 would no longer fit, because 17 A is outside its 10 to 16 A range. You would move to the next MMS size whose setting range covers 17 A.

## Star-delta: set the overload correctly

In a star-delta starter the overload relay is normally wired in the delta (motor phase) circuit, not the line. Phase current in delta is line current divided by √3, so:

**Overload setting = 0.58 × motor FLC**

<figure>
  <img src="/insights/type-2-coordination-motor-starter-selection/star-delta-overload.svg" alt="Star-delta starter: MCCB, line contactor KM1, overload relay, motor windings, delta contactor KM2 and star contactor KM3. The overload relay carries phase current, so it is set to 0.58 times motor full-load current: about 24 A for a 22 kW motor with 41 A full-load current. KM1 and KM2 carry about 58% of line current; KM3 about 33%, only while starting." width="800" height="450" loading="lazy" />
  <figcaption>The overload relay sits in the delta circuit and carries phase current, so it is set to 0.58 × FLC.</figcaption>
</figure>

For a 22 kW motor with an FLC of 41 A, set the overload to about 24 A, not 41 A. Setting it to the full line current is one of the most common commissioning mistakes, and it leaves the motor effectively unprotected against overload.

The line and delta contactors carry about 58% of line current. The star contactor carries about 33% and only for the starting period, which is why the star contactor in a coordination table is often a frame smaller.

## Common mistakes

- **Mixing tables.** Using the breaker from an MMS table and the contactor from an MCCB table.
- **Upsizing one device.** A bigger contactor than the table lists may look safer, but it is no longer the tested combination.
- **Ignoring fault level.** A table tested at 50 kA does not cover a 65 kA bus.
- **Selecting by kW alone.** Always check the nameplate current against the overload setting range.
- **Wrong star-delta overload setting.** Use 0.58 × FLC when the relay is in the delta circuit.

## Use the selection tool

Our [Type-2 Motor Starter Selection Tool](/tools/motor-starter) has ABB's 415 V, 50 kA coordination tables built in for MMS and MCCB, DOL and star-delta. Enter the motor kW and it returns the matched combination, ready to copy into your bill of materials.

If your motor, voltage or fault level falls outside these tables, [send us the details](/enquiry/?brand=abb&product=ABB+motor+starter) and our team will share the correct manufacturer table.
