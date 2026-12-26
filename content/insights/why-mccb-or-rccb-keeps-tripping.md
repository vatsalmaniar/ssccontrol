---
title: 'Why Your MCCB or RCCB Keeps Tripping, and How to Find the Cause'
metaTitle: 'MCCB or RCCB Keeps Tripping? Causes and Checks'
date: 2026-12-26
category: Technical Guides
author: Ajay
authorRole: Engineer
excerpt: 'Overload, short circuit or earth leakage? Work out which trip you have from when it happens, then make the right checks in the right order.'
cover: /insights/why-mccb-or-rccb-keeps-tripping/three-kinds-of-trip.svg
coverAlt: 'Three kinds of breaker trip. An MCCB that trips after minutes or hours points to overload or heat, so measure the current. An MCCB that trips at once points to a short circuit or inrush, so test before closing again. An RCCB trip points to current leaking to earth, so isolate the circuits one by one.'
coverCaption: 'Which device tripped, and how quickly, tells you which fault to look for.'
summary:
  - 'An MCCB that trips after running for a while points to overload or heat. One that trips the moment it closes points to a short circuit or inrush.'
  - 'An RCCB trips on current leaking to earth. It does not react to overload, so a bigger rating will not cure it.'
  - 'An RCCB can trip from half its rated sensitivity. A 100 mA device may trip from 50 mA of 50 Hz leakage.'
  - 'After an instant MCCB trip, treat the circuit as faulty. Isolate and test it before closing the breaker again.'
  - 'Never bypass an RCCB or fit a less sensitive one just to stop the tripping.'
faq:
  - q: 'Can I reset an MCCB after it trips?'
    a: 'If it tripped after running for a while, let it cool, find the overload, then reset. If it tripped instantly, do not close it again until the circuit has been isolated and tested. Repeated closing onto a fault can injure people and damage the breaker.'
  - q: 'Why does my RCCB trip when nothing is switched on?'
    a: 'The fault may be in the fixed wiring, or between neutral and earth. Switching off a single-pole MCB does not disconnect the neutral, so the RCCB can still see that fault. An electrician must isolate and test the neutrals as well.'
  - q: 'Why does my RCCB trip when the VFD starts?'
    a: 'Drive filters and shielded motor cables leak current to earth, with a surge at switch-on. Several drives on one RCCB add up. Check the total leakage, the RCCB type and the drive manual before changing anything.'
  - q: 'Can I replace a 30 mA RCCB with a 100 mA one to stop tripping?'
    a: 'Not where the 30 mA device is there to protect people from electric shock. Find the leakage, or divide the loads among several 30 mA devices.'
  - q: 'How do I know if the breaker itself is faulty?'
    a: 'Suspect it only after the current, terminals, temperature, settings and circuit insulation have all checked out. A breaker with a cracked case, burn marks or heat damage should be replaced without further testing.'
tags:
  - MCCB
  - RCCB
  - Earth Leakage
  - Troubleshooting
  - Circuit Breakers
related:
  - label: ABB MCCBs
    href: /partners/abb/mccb
  - label: Mitsubishi Electric RCCB and ELCB
    href: /partners/mitsubishi/rccb
  - label: Mitsubishi Electric MCCBs
    href: /partners/mitsubishi/mccb
  - label: 'Guide: MCB vs MCCB vs ACB'
    href: /insights/mcb-vs-mccb-vs-acb
---

First note which device tripped, and when. An MCCB that trips after running for a while points to overload or heat. An MCCB that trips the moment it closes points to a short circuit or high inrush. An RCCB trips because current is leaking to earth.

These are three different faults, and each needs a different check. This guide takes them one at a time.

> **Safety first.** Work inside a panel is for a qualified person with the right protective equipment. Except for live current readings, isolate the supply, lock it off and prove it dead. If you see smoke, burn marks or a cracked breaker, or smell burning, leave it off and call an engineer.

## Which trip do you have?

| What happens | Most likely | Go to |
|---|---|---|
| MCCB trips after minutes or hours | Overload, loose terminal, hot panel | Case 1 |
| MCCB trips as soon as it is closed | Short circuit | Case 2 |
| MCCB trips only when a motor or transformer starts | Inrush above the instantaneous setting | Case 2 |
| RCCB trips and will not reset | Steady earth fault | Case 3 |
| RCCB trips at random, or in wet weather | Moisture, or leakage already near the limit | Case 3 |
| RCCB trips when drives switch on | Filter and cable leakage | Case 3 |

**Check what the device actually does.** An RCCB detects earth leakage only. An RCBO, and many ELCBs, also trip on overload and short circuit, so all three cases can apply. An MCCB may have an earth fault function too. If it has a trip indicator or display, record what it shows before you reset it.

## Case 1: the MCCB trips after running for a while

This is the thermal, or long-time, protection. It responds to current that stays too high for too long.

1. **Measure the current in every phase** under normal load. Compare it with the breaker setting, not only with the frame size printed on the front. A 250 A frame may be set to 200 A.
2. **If the current is above the setting,** the breaker is right. Look for added loads, a jammed machine, or a motor running on two phases.
3. **If the current is normal, look for heat.** With the supply isolated, check the terminals for discoloured metal, soft or melted insulation and a burnt smell. A loose or oxidised joint heats up and passes that heat into the breaker.
4. **Check the panel temperature.** A thermal-magnetic MCCB carries less current in a hot panel. Use the derating table in its datasheet. If the panel is the problem, see [panel fan or panel AC](/insights/panel-fan-or-panel-ac).
5. **Only then suspect the breaker.** Worn internal contacts also create heat.

If it is the motor's overload relay that trips, and not the MCCB, use our guide to [overload relay tripping](/insights/overload-relay-keeps-tripping).

## Case 2: the MCCB trips at once

This is the magnetic, or instantaneous, protection. It responds to very high current.

**Do not close it again to "see if it holds".** Treat the circuit as faulty until tests show otherwise.

1. Isolate the circuit, lock it off and prove it dead.
2. Look for damage: crushed cable, water in a terminal box, burnt terminals, a tool or loose strand left in the panel.
3. Disconnect the load, so that you can test the cable and the machine separately.
4. Test the insulation between phases and from each phase to earth. **Disconnect drives, meters and other electronics first**, because the test voltage can destroy them.
5. Inspect the breaker before returning it to service. One that has cleared a major fault may need testing or replacement, even if it resets.

**If the insulation is good and it trips only on starting,** suspect inrush. Motors and transformers draw many times their normal current for a short time. Compare the starting current with the instantaneous setting. Any increase needs an engineer's check that the breaker will still trip on the smallest short circuit at the far end of the cable. A soft starter or VFD may be the better answer. See [star-delta, soft starter or VFD](/insights/star-delta-vs-soft-starter-vs-vfd).

## Case 3: the RCCB or ELCB trips

An RCCB compares the current going out with the current coming back. If some of it returns through earth instead, the two do not match and the device trips.

### Find the faulty circuit

1. Switch off all the outgoing breakers below the RCCB.
2. Reset the RCCB. If it holds, switch the circuits on one at a time.
3. If one circuit trips it straight away, isolate that circuit and test its insulation to earth.
4. If the RCCB trips only when several circuits are on, no single circuit may be faulty. The leakage is adding up.
5. If it will not reset with everything off, suspect the wiring, a neutral-to-earth fault or the RCCB. Stop resetting and have it tested.

**Remember the neutral.** A single-pole MCB leaves the neutral connected. A neutral touching earth, or shared with a circuit from another RCCB, can cause tripping even with that MCB switched off.

### Common causes

- Moisture in outdoor sockets, junction boxes, pumps and motor terminal boxes
- Heating elements with damaged insulation
- Cable worn through where it enters a gland or crosses a sharp edge
- Neutral and earth joined on the load side of the RCCB
- Many electronic loads, each with a small normal leakage

### Why it can trip below its rating

For ordinary 50 Hz earth leakage, an RCCB trips somewhere between 0.5 and 1 times its rated sensitivity. A 30 mA device may therefore trip from 15 mA, and a 100 mA device from 50 mA. That is normal, not a defect.

## Worked example: three drives on one RCCB

Three VFDs share one 100 mA RCCB. Each has 40 m of shielded motor cable. Siemens gives the leakage of shielded cable as roughly 0.2 to 1 mA per metre. Taking 0.5 mA per metre:

- Each drive: 40 m × 0.5 mA = **20 mA**
- Three drives: 3 × 20 mA = **60 mA**

<figure>
  <img src="/insights/why-mccb-or-rccb-keeps-tripping/leakage-adds-up.svg" alt="Leakage from three drives on one 100 mA RCCB. Each drive adds 20 mA. One drive gives 20 mA and two give 40 mA, both below the 50 mA point where the RCCB may start to trip. Three drives give 60 mA, inside the 50 to 100 mA band where it may trip." width="800" height="450" loading="lazy" />
  <figcaption>No drive is faulty, but together they reach the band where the RCCB may trip. Simplified example; drive filters add more.</figcaption>
</figure>

The total is already above 50 mA, before counting the drive filters. This is an estimate, since drive leakage contains several frequencies and RCCB types respond to them differently. It does show why the third drive starts the trouble.

What helps:

- **Divide the drives** among several RCCBs.
- **Shorten the motor cables**, and connect the shields as the drive manual says.
- **Avoid switching all the drives on together.**
- **Use the right RCCB type.** A drive with a three-phase supply can produce smooth DC fault current, which AC, A and F types cannot detect reliably. That calls for Type B. Follow the drive manual.
- **Ask about low-leakage filters.** Do not remove a filter without checking with the drive maker.

If the drive itself shows an earth fault, see our [Mitsubishi VFD fault code guide](/insights/mitsubishi-vfd-fault-codes).

## What not to do

- **Do not keep resetting.** Each attempt can feed the fault again.
- **Do not fit a bigger breaker** to stop an overload trip. The cable may then overheat with nothing to protect it.
- **Do not bypass the RCCB,** even for one shift.
- **Do not cut the earth wire** to stop the tripping. The metal body of the machine can then become live.
- **Do not trust the test button alone.** It shows that the RCCB can trip. It does not show that the circuit is healthy.

## Quick checklist

1. Note which device tripped, when, and what had just been switched on.
2. Record any trip indicator before resetting.
3. Slow MCCB trip: measure current, then check terminals and temperature.
4. Instant MCCB trip: leave it off, isolate and test the insulation.
5. RCCB trip: switch circuits on one at a time, and remember the neutral.
6. No single faulty circuit: add up the leakage and divide the loads.
7. Fix the cause, then reset once.

## Still tripping?

[Send our engineers](/enquiry/?brand=abb&product=Breaker+tripping+problem) a photo of the breaker label, its settings, the load it feeds and when it trips. We will help you find the cause, and select the right breaker or RCCB if one needs changing.
