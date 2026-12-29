---
title: 'Mitsubishi PLC Error Codes (FX5 and iQ-R): Meanings, Causes and First Checks'
metaTitle: 'Mitsubishi PLC Error Codes: FX5 and iQ-R Fixes'
date: 2026-12-29
category: Technical Guides
author: Ashish
authorRole: Engineer
excerpt: 'ERR LED on or flashing? How to read the error code on a Mitsubishi FX5 or iQ-R PLC, what the common codes mean, and what to check first for each one.'
cover: /insights/mitsubishi-plc-error-codes/plc-error-code-ranges.svg
coverAlt: 'Mitsubishi FX5 and iQ-R CPU error codes fall into three ranges. 1000H to 1FFFH is a minor error and the program usually keeps running. 2000H to 3BFFH is a moderate error and the program usually stops: check the program, parameters and modules. 3C00H to 3FFFH is a major error, which points to a hardware fault.'
coverCaption: 'The first digits of the code already tell you how serious the error is.'
summary:
  - 'Read the code first: in GX Works3, open Diagnostics, System Monitor and double-click the module in error. The code is also stored in register SD0.'
  - 'Codes 1000H to 1FFFH are minor, 2000H to 3BFFH are moderate and 3C00H to 3FFFH are major, on both FX5 and iQ-R.'
  - '2400H means the CPU has lost a module it expects. Check module power, seating and extension cables before replacing anything.'
  - 'An HMI may show the code in decimal: 9216 is 2400H, and 8737 is 2221H.'
  - 'With default settings, a divide by zero (3400H) lets an FX5 CPU continue but stops an iQ-R CPU.'
faq:
  - q: 'Why is the ERR LED flashing on my new FX5U?'
    a: 'A new FX5U has no program in it, and the ERR LED flashes in that state. Write the system parameters, CPU parameters and program from GX Works3, then switch the power off and on. If it still flashes, read the error code in module diagnostics.'
  - q: 'How do I read the error code without GX Works3?'
    a: 'Show register SD0 on the HMI. It holds the latest error code from the CPU. Display it in hexadecimal so that it matches the manual, and keep SD0 on a maintenance screen so that the operator can read it out over the phone.'
  - q: 'How do I clear an error on a Mitsubishi FX5 or iQ-R PLC?'
    a: 'Remove the cause first. If the CPU is still running, clear the error in module diagnostics or with special relay SM50. If the CPU has stopped, correct the fault and then hold the switch at RESET for about one second. The machine must be safe to restart before you do this.'
  - q: 'What is error 2400H on a Mitsubishi PLC?'
    a: 'It is a module verification error. The CPU can no longer find a module that was there at power-on, or the connection to it has failed. The usual checks are the module supply, how the module is seated, and the extension cable.'
  - q: 'Will I lose the program if the PLC battery is low?'
    a: 'On FX5U and FX5UC, the optional battery backs up device memory and clock data. What you can lose is latched data such as counters, recipes and totals. Save the project and device data before you change the battery, and follow the replacement steps in the manual.'
tags:
  - Mitsubishi Electric
  - PLC Error Codes
  - MELSEC iQ-F FX5U
  - MELSEC iQ-R
  - GX Works3
  - Troubleshooting
related:
  - label: Mitsubishi Electric PLCs
    href: /partners/mitsubishi/plc
  - label: Mitsubishi Electric I/O Modules
    href: /partners/mitsubishi/modular-io
  - label: 'Guide: Mitsubishi VFD Fault Codes'
    href: /insights/mitsubishi-vfd-fault-codes
---

When a Mitsubishi PLC stops with its error LED on, the CPU has already stored a four-digit code that says why. Read that code before you switch the power off or change any part. On FX5 and iQ-R CPUs, it is in GX Works3 module diagnostics and in register SD0.

This guide covers the [MELSEC iQ-F (FX5S, FX5UJ, FX5U, FX5UC) and iQ-R PLCs](/partners/mitsubishi/plc/). It does not cover the older FX3, Q and L series, which use different code lists.

> **Safety first.** Clearing an error or resetting the CPU can restart the machine. When a CPU stops on an error, some outputs may also be set to hold their last state. Isolate the machine, keep people clear, and switch off the power before you touch a module, cable or terminal.

## How do you read the error code?

1. **Write down the LEDs** on the CPU and on each module.
2. Connect GX Works3 and open **Diagnostics > System Monitor**. The module in error is marked.
3. **Double-click that module** to open module diagnostics. It shows the code, the cause and the action to take.
4. For a program or parameter error, press **Error Jump** to go to the step or setting at fault.
5. Open **Event History**. It keeps earlier errors, even after a reset or power-off, so you can see what happened first.
6. **Save the program, parameters and device memory** before you change anything.

### If your HMI shows a number like 9216

The manuals list codes in hexadecimal, which is what the H at the end means. Many HMI screens show SD0 as a decimal number, and then it matches nothing in the manual. Set the display to hexadecimal, or use this table:

| HMI shows | Error code | Meaning |
|---|---|---|
| 4240 | 1090H | Battery error |
| 6144 | 1800H | Annunciator on |
| 8736 | 2220H | Parameters corrupted |
| 8737 | 2221H | Parameter value out of range |
| 9216 | 2400H | Module missing or connection lost |
| 9473 | 2501H | Scan time too long |
| 12544 | 3100H | Program error |
| 13312 | 3400H | Divide by zero |
| 15360 | 3C00H | Hardware failure |

## What do the ERR and READY LEDs mean?

**iQ-R CPU:** the two LEDs together tell you how serious the error is.

| READY | ERROR | Meaning | Program |
|---|---|---|---|
| On | Off | Normal | Running |
| On | On | Minor error | Running |
| On | Flashing | Moderate error | Stopped |
| Off | On or flashing | Major error: hardware failure | Stopped |
| Off | Off | No power, or hardware failure | Stopped |

**FX5 CPU:** the ERR LED alone does not tell you how serious the error is, so look at P.RUN as well.

| LED | What it can mean |
|---|---|
| PWR off | No supply, or the 24 V DC service supply is overloaded or shorted |
| ERR flashing | No program written yet, an error, or a reset in progress |
| ERR on | An error, or a hardware fault |
| P.RUN off | The CPU has stopped, or has a stop error |

If PWR is off, switch off, disconnect everything except the supply wiring, and switch on again. If PWR now lights, reconnect one item at a time until you find the overload.

## What does the code range tell you?

| Range | Type | What to expect |
|---|---|---|
| 1000H to 1FFFH | Minor | The program usually continues. Plan the repair. |
| 2000H to 3BFFH | Moderate | The program usually stops. Check the program, parameters and modules. |
| 3C00H to 3FFFH | Major | Hardware failure. Reset once. If the code returns, the CPU or a module may need replacing. |
| 4000H to 4FFFH | Communication with the CPU | Check the request sent by the HMI, SCADA or other device. |
| C000H to CFBFH | Ethernet | Check the IP address, port, cable and the other device. |

Some errors can be set to stop or continue in the CPU parameters, under **RAS Setting**. That is why the same code may stop one machine and not another.

## Battery and memory: 1080H and 1090H

| Code | Meaning | First checks |
|---|---|---|
| 1080H | The memory has been written too many times: over 20,000 on FX5, over 100,000 on iQ-R | Plan a CPU replacement. Find out what writes to memory so often. |
| 1090H | Battery voltage low, or battery not connected | Check the battery connector, then replace the battery soon |

1080H is worth taking seriously even though the machine still runs. A program that keeps saving data to the CPU's data memory uses up those writes. On FX5, one write every hour reaches 20,000 in about 2 years and 3 months.

## Annunciator on: 1800H

This is not a PLC fault. Your own program has switched on an annunciator (an F device), which programmers use for machine alarms. Module diagnostics shows the F number. Search for it in the program to see which condition set it.

## Parameter errors: 2220H and 2221H

| Code | Meaning | First checks |
|---|---|---|
| 2220H | Parameters are corrupted | Write the parameters again from your saved project |
| 2221H | A setting is out of range, or the CPU does not support that function | Correct the setting shown in module diagnostics, and check the CPU firmware version |

These often appear after a CPU is replaced or a project is changed. If the new CPU has older firmware than the project expects, updating the firmware may be the answer.

## Module errors: 1200H, 2400H, 2450H and 2000H or 2003H

| Code | Meaning | First checks |
|---|---|---|
| 1200H | An intelligent module (analog, network, motion) has reported its own error | Open that module's diagnostics. The CPU is only passing on the message. |
| 2400H | A module is missing, has no power or has lost its connection | Module supply, seating, extension cable, electrical noise |
| 2450H | An intelligent module has reported a major error | Extension cable, noise, then the module itself |
| 2000H (iQ-R), 2003H (FX5) | The module fitted is not the one set in the parameters | Compare the part number on the module with the project |

### Worked example: an FX5U stops with 9216 on the HMI

Say a packing machine stops soon after some panel wiring work. The HMI shows SD0 = 9216.

1. **Convert it.** 9216 is 2400H, a module verification error.
2. **Find the module.** System Monitor marks the second extension module.
3. **Look before replacing.** The module's power LED is off. The extension cable was pushed aside during the wiring work and is half out of its socket.
4. **Fix it with the power off.** Reseat the cable, fix it so that it cannot be pulled, and switch on.
5. **Confirm.** System Monitor shows no error. Event History shows when 2400H first appeared, which matches the time of the wiring work.

<figure>
  <img src="/insights/mitsubishi-plc-error-codes/2400h-worked-example.svg" alt="Worked example of a Mitsubishi FX5U fault. The HMI shows 9216, which is 2400H in hexadecimal: 2 times 4096 plus 4 times 256. 2400H means a module is missing or its connection is lost. Check in order: module power, seating, extension cable, noise, and only then replace the module." width="800" height="450" loading="lazy" />
  <figcaption>From a number on the HMI to a loose cable: replace the module last, not first.</figcaption>
</figure>

If 2400H comes and goes, suspect a loose connection or electrical noise. Check the earthing, and keep drive and motor cables away from the PLC and its extension cables.

## Scan time too long: 2500H and 2501H

The CPU has a watchdog that stops it when one scan of the program takes too long. 2500H is the first scan after start, and 2501H is any later scan. From the second scan, the default limit is **200 ms** on FX5U, FX5UC and iQ-R CPUs, and **500 ms** on FX5S.

- Look for a loop (FOR to NEXT) that repeats too often, or a jump that goes backwards.
- Check whether an interrupt input is switching on and off very quickly, for example from a faulty sensor.
- Check fixed-cycle interrupt programs. They must finish before their next start.
- Compare the longest scan time with the limit. Raise the limit only when you know why the scan is long and the machine can accept the slower response.

## Program errors: 2820H, 3100H and 3400H to 3405H

| Code | Meaning | Common cause |
|---|---|---|
| 2820H | A device is outside the allowed range | An index register has grown too large, such as D0Z0 with a wrong value in Z0 |
| 3100H | The CPU cannot read an instruction | The project was made for another CPU type, or the program is damaged. Write it again. |
| 3400H | Divide by zero | A setpoint or recipe value of 0 entered on the HMI |
| 3401H | Data cannot be converted | Wrong data for a BCD or BIN conversion |
| 3405H | A value is outside the allowed range | A sensor or HMI value the instruction does not accept |

Use **Error Jump** to open the exact step. Then look at the values going into that instruction, because the logic is often fine and the data is not.

**FX5 and iQ-R behave differently here.** With default settings, an operation error such as 3400H lets an FX5 CPU continue, while an iQ-R CPU stops. If you move a program from FX5 to iQ-R, a small error nobody noticed can start stopping the machine. Check for zero before you divide, and set limits on every HMI entry.

## Hardware failure: 3C00H and above

Reset the CPU once. If the same code returns, the hardware may have failed. On FX5, also check that the CPU firmware supports every intelligent module connected (3C0FH). Before you decide on a new CPU, check the supply voltage, the earthing and any recent change in the panel.

## How to clear the error safely

1. Find the cause and correct it. Clearing the code does not repair anything.
2. Make sure the machine can restart without hurting anyone.
3. **If the CPU is still running**, use the error clear button in module diagnostics, or special relay SM50. This clears all current errors that can be cleared, so read every code first.
4. **If the CPU has stopped**, hold the switch at **RESET** for about one second, then return it to STOP and then RUN.
5. Watch the machine for a few cycles and check Event History again.

## Common mistakes

- **Switching off before reading the code.** Event History usually keeps it, but the LEDs and live values are gone.
- **Replacing the CPU for 2400H.** The CPU is reporting the fault. It is usually not the part at fault.
- **Setting errors to "Continue" to keep running.** The machine then runs with a missing module or a wrong value.
- **Having no backup of the project.** Without it, a corrupted parameter file or failed CPU can mean writing the program again.

## Still stopped?

[Send our automation team](/enquiry/?brand=mitsubishi&product=Mitsubishi+PLC+error+code) the error code, the CPU model, a photo of the LEDs and, if you can, the event history file. We are an authorised Mitsubishi Electric partner, and we can help you find the cause, choose a replacement module or CPU, and move an older program to a current PLC. If the drive has tripped and not the PLC, see our [Mitsubishi VFD fault codes guide](/insights/mitsubishi-vfd-fault-codes/).
