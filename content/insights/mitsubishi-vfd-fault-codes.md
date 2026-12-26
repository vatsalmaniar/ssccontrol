---
title: "Mitsubishi VFD Fault Codes (E.OC1, E.OV2, E.THM and More): Causes and Fixes"
metaTitle: 'Mitsubishi Inverter Fault Codes: E.OC, E.OV, E.THM Fixes'
date: 2026-12-26
category: Technical Guides
author: Ashish
authorRole: Engineer
summary:
  - 'E.OC1, E.OC2 and E.OC3 are overcurrent trips during acceleration, constant speed and deceleration respectively.'
  - 'E.OV trips are usually regeneration: lengthen deceleration time (Pr. 8), enable regeneration avoidance or add a braking resistor.'
  - 'Nuisance E.THM trips are often caused by a wrong motor rated current in Pr. 9; set it to the nameplate value.'
  - 'If a drive still shows an overcurrent trip with the motor cable disconnected, the fault is probably in the drive itself.'
faq:
  - q: 'What does E.OC1 mean on a Mitsubishi inverter?'
    a: 'An overcurrent trip during acceleration. The usual causes are an acceleration time that is too short, a load too heavy to start, or torque boost set too high. Try increasing Pr. 7 and check the load.'
  - q: 'How do I fix E.OV3 on a Mitsubishi inverter?'
    a: 'E.OV3 is regenerative overvoltage during deceleration. Increase the deceleration time (Pr. 8), enable regeneration avoidance (Pr. 882 on FR-A800 and FR-F800), or fit a braking resistor for high-inertia loads.'
  - q: 'What is the difference between E.THM and E.THT?'
    a: 'E.THM is the motor electronic thermal protection, often caused by a wrong Pr. 9 setting or long periods at low speed. E.THT is the drive''s own thermal protection and usually means the drive is undersized for the duty.'
  - q: 'How do I reset a Mitsubishi inverter after a trip?'
    a: 'After fixing the cause, press STOP/RESET on the operation panel, switch on the RES input, or cycle the power. Don''t keep resetting a drive that trips repeatedly.'
excerpt: 'Causes and first checks for common Mitsubishi inverter fault codes: E.OC overcurrent, E.OV overvoltage, E.THM and E.THT overload, undervoltage and phase loss.'
cover: /insights/mitsubishi-vfd-fault-codes/fault-timing.svg
coverAlt: 'The number in a Mitsubishi inverter overcurrent or overvoltage code tells you when it tripped. E.OC1 and E.OV1: during acceleration, often acceleration time too short. E.OC2 and E.OV2: at constant speed, often a jam, short circuit or overhauling load. E.OC3 and E.OV3: during deceleration, often deceleration too fast for the load.'
coverCaption: 'The number in an E.OC or E.OV code tells you which stage of the speed profile the drive tripped in.'
tags:
  - Mitsubishi Electric
  - VFD Fault Codes
  - Inverter Troubleshooting
  - FR-A800
  - FR-E800
related:
  - label: Mitsubishi Electric Inverters
    href: /partners/mitsubishi/inverter
  - label: VFD Selection Tool
    href: /tools/vfd
  - label: Contact Our Drives Team
    href: /contact
---

When a Mitsubishi Electric inverter trips, the display shows a code starting with **E.** (for "error"). The code tells you what the drive detected. It doesn't always tell you the root cause, but it narrows the search a lot.

This guide covers the codes we are asked about most often on the FR-A800, FR-F800 and FR-E800 series. Exact codes and parameter numbers can vary slightly between series, so always confirm against the instruction manual for your model.

> **Safety first.** A drive's DC bus capacitors stay charged after power is removed. Wait at least 10 minutes after switching off, and confirm the voltage across P/+ and N/− is safe with a meter, before touching any terminals.

## Overcurrent: E.OC1, E.OC2, E.OC3

The output current rose above the drive's overcurrent limit. The exact level depends on the series, so check your manual. The number tells you **when** it happened:

| Code | When | Most likely causes |
|---|---|---|
| E.OC1 | During acceleration | Acceleration time too short; load too heavy to start; torque boost set too high |
| E.OC2 | At constant speed | Sudden load change or jam; output short circuit or earth fault |
| E.OC3 | During deceleration | Deceleration time too short; mechanical brake applied while the motor is still driven |

**What to check:**

1. **Disconnect the motor cable and try running the drive alone.** If it still trips on overcurrent, the fault is probably in the drive. If it runs, look at the cable, motor or load. Do this test in V/F control: without a motor, vector control may not run normally and output phase loss (E.LF) can appear.
2. Megger the motor and cable for insulation failure. Never megger with the drive connected.
3. Increase acceleration time (**Pr. 7**) or deceleration time (**Pr. 8**).
4. Check the mechanical load for jams, seized bearings or a slipping brake.
5. Confirm the drive is not undersized for the application. See our [VFD sizing guide](/insights/vfd-sizing-guide).

## Regenerative overvoltage: E.OV1, E.OV2, E.OV3

The DC bus voltage went too high. This almost always means the **motor is acting as a generator** and pushing energy back into the drive.

| Code | When | Most likely causes |
|---|---|---|
| E.OV1 | During acceleration | Unstable supply; load briefly driving the motor |
| E.OV2 | At constant speed | Overhauling load, e.g. a downhill conveyor or a lowering hoist |
| E.OV3 | During deceleration | Deceleration too fast for a high-inertia load such as a large fan or flywheel |

**What to check:**

1. Increase deceleration time (**Pr. 8**). This is the most common fix for E.OV3.
2. Enable the regeneration avoidance function (**Pr. 882** on FR-A800 and FR-F800) so the drive automatically extends deceleration.
3. If the load overhauls continuously, fit a **braking resistor** or regenerative unit, sized for the energy involved.
4. Check the incoming supply for surges, especially if E.OV1 appears with no obvious load cause.

## Overload: E.THM and E.THT

| Code | What tripped | Most likely causes |
|---|---|---|
| E.THM | Motor electronic thermal protection | Motor running overloaded for a long time; wrong motor rated current set in **Pr. 9**; standard motor running for long periods at low speed |
| E.THT | Inverter (drive) thermal protection | Drive overloaded relative to its own rating; drive too small for the duty |

**What to check:**

1. Confirm **Pr. 9** is set to the motor's nameplate current. A wrong value is a very common cause of nuisance E.THM trips.
2. Measure actual motor current with a clamp meter and compare it with the nameplate.
3. A standard self-cooled motor loses cooling at low speed. For continuous low-speed operation, consider a forced-ventilation fan on the motor.
4. Frequent E.THT usually means the drive is undersized, or selected at light duty for a heavy-duty load.

## Heatsink overheat: E.FIN

The drive's heatsink temperature is too high.

- Check the cooling fan is running and the heatsink fins are not clogged with dust.
- Measure the air temperature inside the panel. If it is above the drive's rated ambient, the panel needs better ventilation or an air conditioner. Our [panel AC heat load guide](/insights/panel-ac-heat-load-calculation) shows how to size one.
- Check the clearance above and below the drive matches the manual.

## Undervoltage and phase loss: E.UVT, E.ILF, E.LF

| Code | Meaning | What to check |
|---|---|---|
| E.UVT | Supply voltage dropped too low | Supply dips when large motors start; loose incoming terminals; undersized supply cable |
| E.ILF | Input phase loss | A blown fuse or tripped pole on the incoming supply; loose input connection (this protection may need enabling in parameters) |
| E.LF | Output phase loss | Loose motor terminal; broken cable core; open motor winding |

For E.ILF and E.LF, check every connection under power-off conditions, then measure phase voltages and currents under load.

## Earth fault: E.GF

An overcurrent caused by an earth (ground) fault on the output side.

- Disconnect the motor and megger the cable and motor separately.
- Look for cable damage, water ingress in the motor terminal box, or failed motor insulation.
- Long, unshielded motor cables can also cause leakage-current trips.

## Stall prevention stop: E.OLT

The drive held the frequency down for too long while trying to stop the current from rising (stall prevention), and gave up.

- The load is too heavy for the drive or motor at that speed.
- Check the stall prevention level (**Pr. 22**) has not been set too low.
- Look for mechanical binding.

## Resetting after a trip

Once you have found and fixed the cause, reset the drive by pressing **STOP/RESET** on the operation panel, switching the RES input on, or cycling power. Don't keep resetting a drive that trips repeatedly without finding the cause. Repeated overcurrent trips stress the output transistors.

## When to call for help

If the drive still trips on overcurrent with the motor disconnected, shows a hardware-related code, or you cannot find the cause, [contact our drives team](/enquiry/?brand=mitsubishi&product=Mitsubishi+VFD). As an authorised Mitsubishi Electric partner, we can help diagnose the fault, select a replacement drive if one is needed, and copy your parameters across where possible.
