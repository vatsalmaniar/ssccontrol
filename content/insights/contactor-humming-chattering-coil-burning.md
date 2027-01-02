---
title: 'Contactor Humming, Chattering or Burning Out: How to Find the Cause'
metaTitle: 'Contactor Humming or Chattering? Find the Cause'
date: 2027-01-02
category: Technical Guides
author: Ajay
authorRole: Engineer
excerpt: 'Measure the voltage at coil terminals A1 and A2 while the contactor is misbehaving. That one reading shows if the fault is the control circuit or the contactor.'
cover: /insights/contactor-humming-chattering-coil-burning/coil-voltage-three-readings.svg
coverAlt: 'Three readings at coil terminals A1 and A2 of a contactor with a 240 V coil. If the voltage jumps between 0 and 240 V, the control circuit is switching it: check loose terminals and sensor contacts. If it is steady but low, for example 190 V, which is below the 204 V minimum, check the supply, transformer and cable. If it is steady at 238 V and the contactor still hums, the contactor is at fault: check for dirt, rust or a broken shading ring.'
coverCaption: 'One measurement at A1 and A2 tells you which half of the panel to search. Readings are examples for a 240 V coil.'
summary:
  - 'Measure the voltage at coil terminals A1 and A2 while the contactor is humming or chattering, not at the supply.'
  - 'If the voltage jumps on and off, the fault is in the control circuit: a loose terminal, a sensor contact or an interlock.'
  - 'If it is steady but below 85% of the coil rating, the contactor cannot close fully and the coil can burn.'
  - 'If the voltage is correct and it still hums, look for dirt or rust on the magnet faces, or a broken shading ring.'
  - 'A new coil will burn again if the low voltage or blocked magnet that killed the first one is not corrected.'
faq:
  - q: 'Is it normal for a contactor to hum?'
    a: 'A faint hum is normal for an AC coil. A loud buzz you can hear outside the closed panel is not. It usually means the two halves of the magnet are not closing fully, because of low voltage, dirt, rust or a broken shading ring.'
  - q: 'Can a humming contactor burn out?'
    a: 'Yes. If the magnet is not fully closed, the coil draws more current than it is designed to carry continuously. On a Mitsubishi S-T21 the coil takes 75 VA while closing but only 7 VA once closed. Left partly open, it overheats.'
  - q: 'Why does my contactor chatter only when the motor starts?'
    a: 'The starting current pulls the supply voltage down. If the control supply comes from the same line, the coil voltage drops too and the contactor lets go. The load disappears, the voltage recovers, and it closes again. Measure the coil voltage during a start.'
  - q: 'Why does the contactor stay on after I press stop?'
    a: 'Three common causes are welded main contacts, a mechanically stuck magnet, and a long AC control cable whose capacitance keeps the coil fed. Isolate the supply and treat it as a safety fault. Do not use the machine until the cause is found.'
  - q: 'Can I clean the contactor magnet with sandpaper?'
    a: 'No. The faces are ground very flat so that they close tightly, and sanding spoils that fit. With the supply isolated, wipe off loose dirt with a clean dry cloth. If the faces are rusted or worn, replace the contactor.'
tags:
  - Contactor
  - Troubleshooting
  - Motor Starter
  - Coil Voltage
  - Control Wiring
  - Switchgear
related:
  - label: ABB Contactors
    href: /partners/abb/contactors
  - label: Mitsubishi Contactors
    href: /partners/mitsubishi/contactors
  - label: Motor Starter Selection Tool
    href: /tools/motor-starter
  - label: 'Guide: Why an Overload Relay Keeps Tripping'
    href: /insights/overload-relay-keeps-tripping
---

To find why a contactor hums, chatters or burns its coil, measure the voltage at coil terminals A1 and A2 while the fault is happening. If it jumps, the control circuit is at fault. If it is steady but low, look at the supply or cable. If it is correct, the contactor itself is the problem.

Many contactors are replaced when the real fault is a loose wire or a weak control supply, and the new one fails the same way. This guide starts with the reading and then covers each cause.

> **Safety first.** Measuring a live coil is for a qualified person with the right protective equipment. Before opening, cleaning or replacing a contactor, isolate both the main and the control supply, lock them off and prove them dead. The control supply often comes from a different source.

## Humming, chattering or burnt: what is the difference?

| What you notice | What is happening | Most likely causes |
|---|---|---|
| **Loud, steady hum or buzz** | The magnet is held in but not closed tightly | Low voltage, dirt or rust on the magnet faces, broken shading ring |
| **Rapid clicking or chatter** | The contactor is closing and opening again and again | Loose control wire, flickering sensor contact, voltage dip at motor start |
| **Burnt smell, dark or swollen coil** | The coil has carried too much current or run too hot | Low voltage, jammed magnet, wrong coil voltage, hot panel |
| **Stays on after stop** | The contacts or magnet cannot release, or the coil is still fed | Welded contacts, stuck magnet, long control cable |

Chatter is the most urgent. Each bounce makes and breaks the motor current, so the contacts heat up and can weld together.

## Why a contactor needs full voltage to close

A coil takes a large current for a moment to pull the magnet in, then a small one to hold it. These are Mitsubishi's figures for AC coils:

| Contactor | Motor rating at 380 to 440 V | While closing | Once closed |
|---|---|---|---|
| [S-T10](/partners/mitsubishi/s-t10/) | 9 A | 45 VA | 7 VA |
| [S-T21](/partners/mitsubishi/s-t21/) | 23 A | 75 VA | 7 VA |
| [S-T50](/partners/mitsubishi/s-t50/) | 50 A | 110 VA | 10 VA |
| [S-T100](/partners/mitsubishi/s-t100/) | 105 A | 210 VA | 23 VA |

The S-T21 takes more than ten times as much while closing. **If anything stops the magnet from closing fully, the current stays high and the coil overheats.** That is how low voltage burns a coil, although most people expect only high voltage to do it.

The normal working range is **85% to 110%** of the coil voltage. Once closed, an AC contactor tested to the IEC standard must release somewhere between 75% and 20%.

| Coil marking | 85% (lowest to close) | 110% (highest) |
|---|---|---|
| 24 V | 20.4 V | 26.4 V |
| 110 V | 93.5 V | 121 V |
| 240 V | 204 V | 264 V |
| 415 V | 353 V | 457 V |

Some coils are marked with a range, such as 200 to 240 V. Check the limits for that coil in the maker's catalogue.

## Step 1: Measure at A1 and A2 during the fault

Put the meter on the coil terminals, not on the control transformer or the supply. The voltage lost in between is often the fault.

1. Read the coil marking. It shows the coil voltage, which may differ from the motor voltage.
2. Measure while the contactor is humming or chattering.
3. Use the **min/max** setting if the meter has one. A normal display is too slow to show a short dip.
4. Measure once more while the largest motor on that supply starts.

## Reading A: the voltage jumps on and off

The contactor is doing what it is told. Something in the control circuit is opening and closing.

- **Loose terminals.** Check every joint in the coil circuit, including the neutral or common wire.
- **A sensor at its limit.** A float, pressure or limit switch that vibrates at its set point switches the coil many times a second. Add a time delay or adjust the switch.
- **The holding contact.** A worn or dirty auxiliary contact breaks the circuit for a moment.
- **An interlock or relay output.** Watch the PLC output light. If it flickers, the cause is in the program or its input.
- **The overload relay or stop button.** Look for a worn contact, or a wire that moves when the door opens. If the relay is really tripping, see [why an overload relay keeps tripping](/insights/overload-relay-keeps-tripping/).

## Reading B: the voltage is steady but low

Below 85%, the magnet may not pull in, or may pull in without closing tightly.

- **A small control transformer.** It must supply the closing VA of every contactor that can close together, plus the lamps, relays and contactors already on.
- **A weak supply at motor start.** If the voltage dips only then, feed the control circuit from a steadier source, or reduce the starting current. Compare [star-delta, soft starter and VFD](/insights/star-delta-vs-soft-starter-vs-vfd/).
- **A long, thin control cable.** This matters most at 24 V. See the worked example below.
- **The wrong coil.** A 415 V coil on 240 V will buzz and may burn.

**High voltage also shortens coil life.** Mitsubishi advises keeping the average coil voltage at 95% to 100% of its rating, because the insulation ages faster above 100%.

## Reading C: the voltage is right, but it still hums

Now the contactor is the suspect. Isolate the supply before you open it.

- **Dirt on the magnet faces.** A metal chip or plastic shaving holds the faces apart. It often arrives when someone drills the panel, then cleans it with an air gun. Use a vacuum cleaner.
- **Rust.** Common in humid or corrosive sites and after long storage.
- **A broken shading ring.** This small metal ring is set into the magnet face of many AC contactors. It keeps some pull on the magnet while the AC current passes through zero. If it cracks, the contactor buzzes loudly even at the correct voltage. Replace the contactor.
- **Something binding.** Look for a badly fitted auxiliary block, a distorted housing or over-tight mounting.
- **A loose mounting.** A thin plate or loose DIN rail makes a normal hum sound much louder.

How quiet should it be? Mitsubishi measured small S-T contactors, 9 A to 50 A, in a soundproof room with 30 dB of background noise. At the coil's rated voltage they gave only 30 to 33 dB. **A healthy small contactor is almost silent.**

## Worked example: a 24 V coil at the end of a 120 m cable

A start button is 120 m from the panel. It switches a Mitsubishi S-T21 with a **24 V AC coil** through 1.5 mm² copper cable. The contactor buzzes, and two coils have burnt in a year. The transformer reads a steady 24 V.

**Cable resistance:** 1.5 mm² copper is about 12.1 Ω per km. The current goes out and back, so 2 × 0.120 × 12.1 = **2.9 Ω**.

**Closing current:** 75 VA ÷ 24 V = **3.1 A**

**Voltage lost:** 3.1 × 2.9 = **about 9 V**, or 38%

On this estimate only 15 V reaches the coil. In practice the current also falls a little, so the meter shows about 18 V. Either way it is below the 20.4 V minimum. The magnet never closes properly, and the coil carries closing current until it burns.

**Would a higher coil voltage solve it?** It cures the voltage drop, but brings a second limit. Two wires running side by side act as a small capacitor. On a long AC control cable, enough current can pass through it to **hold the contactor in after the button opens**.

Eaton gives this guide formula for 50 Hz, with the command contact at the far end:

- Two-wire control: maximum length in metres = 1,700,000 × holding VA ÷ voltage²
- Three-wire control (start and stop buttons): 850,000 × holding VA ÷ voltage²

For this S-T21, with 7 VA holding power and start and stop buttons at 120 m:

| Coil voltage | Voltage lost at closing | Longest three-wire cable | Result at 120 m |
|---|---|---|---|
| 24 V | about 9 V (38%) | over 10,000 m | Does not close properly |
| **110 V** | **2 V (1.8%)** | **492 m** | **Suitable** |
| 240 V | 0.9 V (0.4%) | 103 m | May not release on stop |

**The answer is a 110 V coil**, part code S-T21 AC100V, which covers 100 to 127 V. The 240 V coil would have closed well, then possibly stayed on when someone pressed stop.

These are guide values. Cable capacitance varies, and cables sharing a duct with power cables must be checked by measurement. Always test that the contactor releases every time before handing the machine over.

<figure>
  <img src="/insights/contactor-humming-chattering-coil-burning/control-cable-coil-voltage-120m.svg" alt="Mitsubishi S-T21 contactor controlled from start and stop buttons 120 m away through 1.5 square mm cable. A 24 V coil loses 38 percent of its voltage at closing, more than the 15 percent allowed, so it does not close properly. A 110 V coil loses 1.8 percent and can release on cables up to 492 m, so it is suitable. A 240 V coil loses 0.4 percent but its release limit is 103 m, so it may stay on after stop." width="800" height="450" loading="lazy" />
  <figcaption>Too low a voltage and it will not close. Too high, and it may not let go.</figcaption>
</figure>

## The coil has burnt. What should you check before fitting a new one?

1. **The marking on the old coil** against the voltage you actually measure.
2. **The magnet.** With the supply isolated, press the moving part by hand. It should travel freely and spring back.
3. **The voltage at A1 and A2** as the new contactor closes, with other loads running.
4. **The panel temperature.** Heat shortens coil life. See [how to find the cause of an overheating panel](/insights/control-panel-overheating-causes/).
5. **Drives nearby.** Mitsubishi warns that harmonics from inverter circuits can cause buzzing and burn a coil. Do not feed control coils from a VFD output.
6. **The main contacts.** If it chattered before it failed, check them for welding and heavy pitting. Replace the whole contactor if they are damaged.

Age counts too. Mitsubishi recommends replacing a contactor after 10 years, or when it reaches its rated number of operations, whichever comes first.

## Can a different contactor prevent this?

If the supply is weak and you cannot improve it, the coil type makes a real difference.

- **Electronic coil.** [ABB AF contactors](/partners/abb/contactors/) control the coil electronically, and ABB describes them as hum-free. One coil covers 100 to 250 V, AC or DC, so a 240 V supply that dips to 190 V is still well inside its range.
- **DC-excited magnet.** [Mitsubishi S-T65 to S-T100](/partners/mitsubishi/contactors/) take an AC supply but hold the magnet with DC, which avoids AC buzz.
- **DC coil.** It does not have the AC hum, and cable capacitance does not hold it in. Check the voltage drop carefully at 24 V.

None of these cures a loose wire or a flickering sensor. Fix the control circuit first. For a new starter, our [Motor Starter Selection Tool](/tools/motor-starter) lists the matching breaker, contactor and overload relay.

## What not to do

- **Do not hold a contactor in by hand or with a wedge.** It defeats the stop circuit.
- **Do not sand or file the magnet faces.** They must stay flat.
- **Do not oil the magnet.** Oil collects dust and makes the faces stick.
- **Do not keep replacing coils.** A second burnt coil means the cause is still there.
- **Do not ignore chatter.** Welded contacts can keep a motor running after stop is pressed.

## Quick checklist

1. Measure A1 to A2 during the fault, with min/max on.
2. Jumping: tighten terminals, then check sensors, interlocks and the holding contact.
3. Steady but below 85%: check the transformer, motor-start dip, cable and coil marking.
4. Correct but noisy: isolate, then look for dirt, rust, binding or a broken shading ring.
5. Check the main contacts after any chatter.
6. Test that it closes cleanly and releases every time.

## Need help with a contactor that keeps failing?

[Send our engineers](/enquiry/?brand=abb&product=Contactor+humming+or+burning+out) a photo of the contactor label, the coil voltage you measured, the motor rating and the length of the control cable. We will help you find the cause and choose the right contactor and coil.
