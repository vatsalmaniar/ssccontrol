---
title: 'Which Crimping Die Should You Use? Indent, Hexagon, Square or Oval'
metaTitle: 'Which Crimping Die to Use? Indent, Hex, Square or Oval'
date: 2026-12-28
category: Technical Guides
author: Jaypal Jadeja
authorRole: Head of Growth
excerpt: 'Choose the crimping die by connector first, then conductor, then size. Includes a Klauke Series 50 lookup table for lugs, ferrules and terminals.'
cover: /insights/which-crimping-die-to-use/four-crimp-profiles.svg
coverAlt: 'Four crimp profiles and what each is for. Indent, a half-moon shape, for terminals and for lugs up to 10 mm². Hexagon for copper lugs from 6 to 25 mm². Square for ferrules from 0.5 to 50 mm². Oval for insulated terminals from 0.1 to 16 mm².'
coverCaption: 'The connector decides the shape. Sizes shown are for Klauke Series 50 dies.'
summary:
  - 'The connector decides the crimp shape: hexagon or indent for lugs, square for ferrules, oval for insulated terminals.'
  - 'With a standard tubular lug, use a hexagon die only on stranded (class 2) cable. Flexible cable needs an indent crimp or a DIN 46235 lug.'
  - 'DIN 46235 lugs and standard tubular lugs need different hexagon dies, even at the same mm² size.'
  - 'A die that is too big leaves a loose crimp. A die that is too small leaves a sharp edge and can damage the strands.'
  - 'After a hexagon crimp, the number pressed into the barrel must match the number on the lug.'
faq:
  - q: 'Is a hexagon crimp better than an indent crimp?'
    a: 'Neither is better in every case. Hexagon presses evenly from all sides and suits DIN 46235 lugs, and standard tubular lugs on stranded cable. Indent suits solderless terminals and flexible cable in small tubular lugs. Use the one the connector is made for.'
  - q: 'Can I use a DIN 46235 die on a standard copper lug?'
    a: 'No. A DIN lug has a thicker, larger barrel, so its die is too big for a standard tubular lug of the same mm² size. The result is a loose crimp. The reverse is also wrong: a tubular lug die is too small for a DIN lug.'
  - q: 'Which crimp shape is best for ferrules?'
    a: 'DIN 46228 does not fix one shape. Square works well for most control panels, because it compresses evenly and fits compact terminals. If the terminal has a round opening, check which shape the terminal maker recommends.'
  - q: 'Can one tool crimp lugs, ferrules and insulated terminals?'
    a: 'Yes, if the dies can be changed. The Klauke K50 hand tool and EK 50 ML battery tool take Series 50 dies for all three. You change the die for each connector type.'
  - q: 'How do I know if my cable is class 2 or class 5?'
    a: 'Look at the strands and check the cable datasheet. Class 2 has fewer, thicker strands and feels stiff. Class 5 has many fine strands and bends easily. Most panel wiring cable is class 5.'
tags:
  - Crimping
  - Crimping Dies
  - Cable Lugs
  - Ferrules
  - Klauke
related:
  - label: Klauke Crimping Dies
    href: /partners/klauke/crimping-dies
  - label: Klauke Crimping Tools
    href: /partners/klauke/crimping-tools
  - label: How to Use a Ratchet Crimping Tool
    href: /insights/how-to-use-ratchet-crimping-tool
  - label: Cable Size Calculator
    href: /tools/cable-size
---

Choose the die by the connector first, then the conductor, then the size. Lugs take a hexagon or indent die, ferrules take a square die and insulated terminals take an oval die.

The part most people miss is the conductor. The same lug can need a different die on flexible cable than on stranded cable. This guide explains why, and gives a lookup table for Klauke Series 50 dies.

## What does each crimp shape do?

| Shape | How it presses | Use it for |
|---|---|---|
| Indent | Pushes deep into one side and leaves a half-moon shape | Solderless terminals, small tubular lugs, flexible cable |
| Hexagon | Presses evenly from six sides | DIN 46235 lugs, tubular lugs on stranded cable, solid conductor lugs |
| Square | Presses a ferrule into a compact square | Ferrules (cable end sleeves) |
| Oval | Flattens the barrel without cutting the insulation | Insulated terminals and connectors |

## How to choose the die in three steps

### 1. Identify the connector

Look at the barrel and its markings:

- **DIN 46235 lug:** a longer, thicker barrel. It is stamped with a tool code as well as the size, and marks on the barrel show where to crimp.
- **Standard tubular lug:** shorter, with no crimp marks. It is stamped with the size only.
- **Solderless terminal (DIN 46234):** made from sheet, with a soldered seam along the barrel.
- **Insulated terminal:** a red, blue or yellow sleeve over the barrel.
- **Ferrule:** a thin metal sleeve, usually with a plastic collar.

### 2. Check the conductor class

IEC 60228 sorts conductors into classes. The class decides which lug and die you can use:

| Conductor | Standard tubular lug | DIN 46235 lug | Solderless terminal |
|---|---|---|---|
| Class 1, solid | Use a lug made for solid conductors | Hexagon | Not suitable |
| Class 2, stranded | Hexagon or indent | Hexagon | Indent |
| Class 5, flexible | Indent, not hexagon | Hexagon | Indent |
| Class 6, extra flexible | Indent, not hexagon | Hexagon | Indent |

This follows Klauke's guidance for its own lugs. Other makers may differ, so check the lug datasheet.

A standard tubular lug is sized mainly for stranded cable. Flexible cable behaves differently in the barrel, so a hexagon crimp may not hold it well. An indent pushes deeper and grips the fine strands.

### 3. Match the size

Use the die position marked with the connector's size. For DIN 46235 lugs, match the **tool code** stamped on the lug, not only the mm². As an example, a stamp of "KL 20 12 - 120" means Klauke, tool code 20, M12 bolt and 120 mm² cable.

## Klauke Series 50 die lookup table

Series 50 dies fit the K50 hand tool and the EK 50 ML battery tool.

| Connector | Size (mm²) | Shape | Die |
|---|---|---|---|
| Standard tubular lug, copper | 0.75 to 2.5 | Indent | R501 |
| Standard tubular lug, copper | 4 to 10 | Indent | R502 |
| Standard tubular lug, copper | 6 to 16 | Hexagon | R504 |
| Standard tubular lug, copper | 16 to 25 | Hexagon | R505 |
| DIN 46235 lug, copper | 6 to 16 | Hexagon | D504 |
| DIN 46235 lug, copper | 16 to 25 | Hexagon | D505 |
| Lug for solid conductors | 1.5 to 4 | Hexagon | M50154 |
| Lug for solid conductors | 6 to 10 | Hexagon | M50610 |
| Solderless terminal, DIN 46234 | 0.5 to 10 | Indent | Q501 |
| Ferrule | 0.5 to 6 | Square | AE5071 |
| Ferrule | 10 to 25 | Square | AE5072 |
| Ferrule | 35 to 50 | Square | AE5073 |
| Twin ferrule | 2 × 6 to 2 × 16 | Square | ZAE5072 |
| Insulated terminal | 0.5 to 2.5 | Oval | IS504 |
| Insulated terminal | 4 to 6 | Oval | IS505 |
| Insulated terminal | 10 to 16 | Oval | IS5072 |
| Insulated terminal, double crimp | 0.1 to 1 | Oval | IS503 |
| Insulated terminal, double crimp | 0.5 to 6 | Oval | IS5071 |
| Non-insulated receptacle | 0.25 to 6 | Rolled | CR501, CR502, CR504, CR505 |

A double crimp grips the conductor and the insulation in one press, which helps where the wire moves or vibrates. For receptacles, the die also depends on the tab width: 2.8, 4.8 or 6.3 mm.

See photos and details on our [Klauke crimping dies page](/partners/klauke/crimping-dies).

## Worked example: choosing dies for one panel

A panel has four kinds of connection:

| Connection | Die | Why |
|---|---|---|
| 1.5 mm² flexible control wires with ferrules | AE5071 | Square, 0.5 to 6 mm² |
| 10 mm² stranded cable, standard tubular lug | R504 | Class 2, so hexagon is fine |
| 10 mm² flexible cable, standard tubular lug | R502 | Class 5, so indent |
| 16 mm² flexible cable | D504 with a DIN 46235 lug | Series 50 indent dies stop at 10 mm² |

The last line is the one that catches people. For 16 or 25 mm² flexible cable, there is no Series 50 indent die for a tubular lug. Change the lug to DIN 46235 and use a D50 die.

R502 also covers 10 mm² stranded cable. One indent die could therefore do both 10 mm² jobs.

## Why can't you swap DIN and tubular lug dies?

Both are hexagon dies and both may say 16 mm², but the barrels are different sizes. A DIN 46235 lug has a thicker wall and a larger outside diameter.

<figure>
  <img src="/insights/which-crimping-die-to-use/under-correct-over-crimp.svg" alt="Three hexagon crimps compared. Under-crimp: a tubular lug in a DIN die, the barrel stays almost round and the strands are loose. Correct: matching lug and die give a full hexagon. Over-crimp: a DIN lug in a tubular lug die leaves a sharp edge on both sides." width="800" height="450" loading="lazy" />
  <figcaption>The wrong die shows on the finished crimp.</figcaption>
</figure>

- **Tubular lug in a DIN die:** the die is too big. The barrel stays almost round, the pressed-in number is faint and the joint is loose. A loose joint heats up in service.
- **DIN lug in a tubular die:** the die is too small. Copper squeezes out into a sharp edge that can cut your hand or the heat shrink. The strands can also be damaged.

Don't file off the sharp edge. That removes copper from the joint. Cut the lug off and start again with the right die.

## How many crimps, and where do you start?

- **DIN 46235 lug:** the marks on the barrel show the number and width of the crimps.
- **Tubular lug:** there are no marks, so take the number from the maker's catalogue.
- **Lug with more than one crimp:** start next to the palm and work towards the cable.
- **Butt connector:** start at the centre and work outwards on each side.

The barrel gets longer as you press it. Working in this order gives the copper room to move, so the barrel does not crack. For lugs, Klauke suggests stripping about 10% more than the insertion depth for the same reason.

## How do you check that the die was right?

1. **Read the number.** Hexagon dies press a size or code into the barrel. On a tubular lug it must match the mm² on the palm. On a DIN lug it must match the tool code.
2. **Look at the shape.** The hexagon should be full, with no sharp edge along the sides.
3. **Pull the cable firmly.** It should not move at all.

For the full crimping method, read [how to use a ratchet crimping tool, and why crimps fail](/insights/how-to-use-ratchet-crimping-tool).

## Common mistakes

- **Choosing by mm² only.** R504 and D504 cover the same sizes but fit different lugs.
- **Hexagon on flexible cable in a standard lug.** Use an indent die or a DIN lug.
- **Using a lug die on an insulated terminal.** It can cut through the insulation. Use an oval die.
- **Using copper lug dies on aluminium cable.** The Series 50 lug dies are for copper. Aluminium needs its own lugs and dies.
- **Cutting off strands to fit a smaller lug.** This reduces the current the cable can carry. Use the right size of lug.

## Need help matching a die?

Send us the lug, ferrule or terminal and the cable size, or a photo of the markings. [Ask our engineers](/enquiry/?brand=klauke&product=Klauke+crimping+dies), and we will match the die and tool.
