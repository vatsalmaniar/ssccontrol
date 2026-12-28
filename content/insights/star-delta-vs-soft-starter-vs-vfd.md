---
title: 'Star-Delta vs Soft Starter vs VFD: Which Starter Should You Use?'
metaTitle: 'Star-Delta vs Soft Starter vs VFD: How to Choose'
date: 2026-12-26
category: Technical Guides
author: Ashish
authorRole: Engineer
excerpt: 'Three questions decide it: does the speed change, how heavy is the start, and must it stop gently? Compared on one 37 kW motor, with real currents.'
cover: /insights/star-delta-vs-soft-starter-vs-vfd/starting-current-37-kw.svg
coverAlt: 'Approximate starting current of a 37 kW, 66 A motor by starting method. Direct on line at 7 times rated current: 462 A. Soft starter with a current limit of 3.5 times: 231 A. Star-delta in the star stage, one third of direct on line: 154 A, with a further peak possible at changeover. VFD, held within 1.5 times: up to 99 A.'
coverCaption: 'Starting current for the same 37 kW motor. Star-delta looks low, but it can peak again at changeover.'
summary:
  - 'If the speed must change while running, use a VFD. A star-delta starter and a soft starter only help during starting and stopping.'
  - 'Star-delta cuts both starting current and starting torque to one third, so it suits only loads that start light.'
  - 'A soft starter ramps the voltage, gives a smooth start and a soft stop, and suits pumps, fans and conveyors that run at fixed speed.'
  - 'A VFD can give rated torque from standstill at close to rated current, so it is the choice for loads that start fully loaded on a weak supply.'
faq:
  - q: 'Is a soft starter better than star-delta?'
    a: 'For most pumps, fans and belt drives, yes. It starts smoothly, has no changeover peak, can stop the load gently and needs only three motor cables. Star-delta still makes sense for motors that start with almost no load and stop rarely.'
  - q: 'Can a soft starter control motor speed?'
    a: 'No. It changes the voltage, not the frequency, and only while starting and stopping. Once started, the motor runs at full speed. To vary the speed you need a VFD.'
  - q: 'Does a soft starter save energy?'
    a: 'Not in normal running, because the motor runs at full speed either way. The saving comes from less wear and fewer voltage dips. Energy savings on pumps and fans come from reducing speed with a VFD.'
  - q: 'Can any motor be started in star-delta?'
    a: 'No. All six winding ends must be brought out to the terminal box, and the winding must be rated for your line voltage in delta. On a 415 V supply, a motor marked 415 V star cannot be used with a star-delta starter.'
  - q: 'Why does the breaker trip when a star-delta starter changes over?'
    a: 'If the motor has not reached about 80 to 85% of its speed, the switch to delta draws a large current peak. It can be as high as a direct on line start. Check the timer setting and whether the load is too heavy for a star start.'
tags:
  - Star-Delta Starter
  - Soft Starter
  - VFD
  - Motor Starting
  - Motor Control
related:
  - label: VFD Selection Tool
    href: /tools/vfd
  - label: Motor Starter Selection Tool
    href: /tools/motor-starter
  - label: ABB Soft Starters
    href: /partners/abb/soft-starters
  - label: Mitsubishi Electric Inverters
    href: /partners/mitsubishi/inverter
  - label: 'Guide: VFD Sizing'
    href: /insights/vfd-sizing-guide
  - label: 'Guide: Why an Overload Relay Keeps Tripping'
    href: /insights/overload-relay-keeps-tripping
---

Use a VFD if the motor speed must change or the load starts at full torque. Use a soft starter if the motor runs at one speed but needs a smooth start or stop. Use star-delta only if the motor starts with a light load and nothing suffers from a jolt at changeover.

The rest of this guide shows why, using the same 37 kW motor for all three.

## The three methods side by side

| | Star-delta | Soft starter | VFD |
|---|---|---|---|
| What it does | Starts in star, then switches to delta | Ramps the voltage up through thyristors | Ramps the frequency and voltage together |
| Starting current | About one third of direct on line, plus a peak at changeover | Usually set to 3 to 4 times rated current | Close to rated current, normally below 1.5 times |
| Starting torque | One third of direct on line, fixed | Reduced, adjustable | Rated torque available from standstill |
| Soft stop | No | Yes | Yes |
| Speed control while running | No | No | Yes |
| Motor cables | Six conductors | Three | Three |
| Harmonics while running | None | None once bypassed | Yes, a choke or filter may be needed |
| Heat in the panel while running | Low | Low once bypassed | About 3% of the drive rating |
| Relative installed cost | 3 | 6 | Over 12 |

The cost row comes from ABB's Softstarter Handbook, which takes a direct on line starter as 1. Drive prices have changed since it was written, so use it as an order, not a price.

## One motor, four starting currents

Take a 37 kW, 415 V motor with a full load current of 66 A. A motor started direct on line typically draws 6 to 8 times its rated current. We use 7 times here.

- **Direct on line:** 7 × 66 = **462 A**
- **Star-delta, star stage:** 462 ÷ 3 = **154 A**
- **Soft starter, current limit set to 3.5 times:** 3.5 × 66 = **231 A**
- **VFD, held within 1.5 times:** 1.5 × 66 = **99 A** at most

On current alone, star-delta seems to beat the soft starter. Two things change the picture.

**The changeover.** In star, a pump or fan motor often stops accelerating at about 80 to 85% of full speed. The starter then opens the star contactor and closes the delta one. That step can produce a current and torque peak as high as a direct on line start. The motor and the machine feel it every time.

**The torque.** Every reduced voltage start also cuts the torque. Star-delta cuts it to one third. With a soft starter, torque falls even faster than the current.

## Check the torque before the current

Starting torque falls with the square of the voltage at the motor. Suppose this 37 kW motor gives 2 times its rated torque when started direct on line:

| Method | Share of direct on line torque | Starting torque |
|---|---|---|
| Direct on line | 100% | 2.0 × rated |
| Star-delta | 33% | 0.67 × rated |
| Soft starter at 3.5 times current | 25% | 0.5 × rated |
| VFD | Not reduced in the same way | About 1.0 × rated or more, by duty rating |

The soft starter figure is (3.5 ÷ 7)² = 25%. Raise the limit to 4 times and it becomes 33%, the same as star-delta, but adjustable and without the changeover.

If the load needs more torque than this at standstill, the motor will hum, heat up and trip. That is why **a loaded conveyor, a full crusher or a positive displacement pump often will not start** on star-delta, and may not on a soft starter either. A VFD can supply the torque without the high current.

## Which one for your load?

<figure>
  <img src="/insights/star-delta-vs-soft-starter-vs-vfd/which-starter-decision.svg" alt="Decision chart for motor starting. Question 1: must the speed change while running? If yes, use a VFD. If no, question 2: must it start against full load torque? If yes, use a VFD. If no, question 3: does it need a soft stop or a start without peaks? If yes, use a soft starter. If no, star-delta is enough, if the motor starts light and has six leads." width="800" height="450" loading="lazy" />
  <figcaption>Work down the three questions and stop at the first yes.</figcaption>
</figure>

| Load | Usual choice | Why |
|---|---|---|
| Centrifugal pump, fixed flow | Soft starter with torque control | A gentle stop prevents water hammer in the pipes |
| Pump or fan with changing demand | VFD | Lower speed saves energy |
| Large fan, fixed speed | Soft starter, one size larger | High inertia means a long start |
| Compressor that starts unloaded | Star-delta or soft starter | Light start, few stops |
| Short or lightly loaded conveyor | Soft starter | Protects the belt and gearbox |
| Conveyor that restarts full, crusher, mixer | VFD at normal duty | Needs high torque from standstill |
| Hoist | VFD with braking | Needs controlled speed in both directions |

## When a VFD pays for itself

On a centrifugal pump or fan, power falls roughly with the cube of speed. At 80% speed the power is about 0.8³ = **51%** of full power. If the flow is now being throttled with a valve or damper for long hours, a VFD can recover its extra cost.

Two cautions:

- With a high static head, such as lifting water to an overhead tank, the saving is smaller than the cube rule suggests.
- If the motor always runs at full speed, a VFD saves nothing. Its own losses even add a little. A soft starter with a bypass is the better engineering choice.

## Selecting the parts for this 37 kW motor

**Star-delta.** From our [Motor Starter Selection Tool](/tools/motor-starter), which uses ABB's type 2 tables for 50 kA: an XT2S160 MA80 breaker, A75 line and delta contactors, an A30 star contactor and a TA75DU52 overload relay. The relay sits in the phase circuit, so set it to 0.58 × 66 = **38 A**, not 66 A.

**Soft starter.** The rated current must cover 66 A. Both the [ABB PSR and PSE ranges](/partners/abb/soft-starters) include this size with a built-in bypass. For a pump, choose by motor kW. For a fan or another heavy start, ABB advises going one size larger. The PSE also has electronic overload protection and torque control, which a pump needs for a soft stop.

**VFD.** From our [VFD Selection Tool](/tools/vfd): an FR-A840-00770 for a pump or fan at super light duty (37 kW, 77 A), or an FR-A840-00930 for a conveyor at normal duty (37 kW, 71 A). Our [VFD sizing guide](/insights/vfd-sizing-guide) explains the difference.

## Common mistakes

- **Choosing star-delta for a loaded start.** It has one third of the torque, and no setting can raise it.
- **Setting the star-delta timer too short.** The motor changes over before it is up to speed, and the peak trips the breaker.
- **Buying a VFD only for starting.** If the speed never changes and the load starts light, a soft starter does the job in less space and with less heat.
- **Using a soft stop on a large fan.** The fan takes long to slow down by itself, so a stop ramp only heats the motor.
- **Forgetting the harmonics and panel heat of a VFD.** Allow for a choke, and check the [panel cooling](/tools/panel-ac).
- **Sizing by kW alone.** Compare the starter's current with the motor nameplate, and count the starts per hour.

## Not sure which one fits?

[Send our engineers](/enquiry/?brand=abb&product=Motor+starting+method) the motor nameplate, the driven load, how often it starts, whether it starts loaded, and the size of your transformer. We will recommend a starting method and select the parts for it.
