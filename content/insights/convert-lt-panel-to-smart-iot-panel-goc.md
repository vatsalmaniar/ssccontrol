---
title: 'How to Convert a Traditional LT, MCC or PCC Panel into a Smart IoT Panel with Mitsubishi GOC43'
metaTitle: 'Convert an LT, MCC or PCC Panel to a Smart IoT Panel'
date: 2026-11-30
category: Technical Guides
author: SSC Control Technical Team
excerpt: 'How panel builders can turn a standard LT, MCC or PCC panel into a cloud-connected smart panel using a Mitsubishi GOC43, Modbus and MQTT, without a separate IoT gateway.'
cover: /insights/convert-lt-panel-to-smart-iot-panel-goc/goc43-smart-panel.svg
coverAlt: 'Energy meters over Modbus RTU on RS-485, breaker status and trip contacts, and motor running and overload contacts feed a Mitsubishi GOC43 (HMI, PLC and soft gateway). A GC-MODEM-40 4G LTE module publishes the data over MQTT 3.1.1 with TLS 1.2 on port 8883 to an MQTT broker, which feeds a cloud dashboard.'
coverCaption: 'The data path of a GOC43 smart panel: meters and contacts in, MQTT to the cloud over 4G.'
summary:
  - 'A smart panel collects energy, breaker status, trips and run hours inside the panel and sends them to a cloud dashboard, so the plant can monitor it remotely.'
  - 'A Mitsubishi GOC43 combines HMI, PLC logic and a soft gateway in one door-mounted unit, replacing the separate PLC, HMI and IoT gateway of a traditional build.'
  - 'The GOC43 reads energy meters over Modbus RTU on RS-485, and a GC communication module connects it to the internet and publishes the data to the cloud over MQTT.'
  - 'The most common failure is not technical: agree the site network, firewall ports and tag list with the plant before the panel is built.'
faq:
  - q: 'What is a smart or intelligent LT panel?'
    a: 'An LT, MCC or PCC panel that reads its own data (energy, breaker status, trips, motor run hours, alarms) and sends it to a dashboard or cloud platform, so the plant can monitor and analyse it remotely instead of reading meters on the panel door.'
  - q: 'Do I need a separate IoT gateway to send panel data to the cloud?'
    a: 'Not with a Mitsubishi GOC43. A soft gateway configured in GOC Toolkit V3 handles the data, and a GC communication module such as the GC-MODEM-40 (4G LTE) connects it to the internet and publishes over MQTT. The GOC43 is also the panel HMI and PLC, so one unit replaces three devices.'
  - q: 'What is MQTT and why is it used for IoT panels?'
    a: 'MQTT is a lightweight publish/subscribe messaging protocol. The panel publishes small messages to a broker, and dashboards subscribe to them. It uses little bandwidth, tolerates patchy connections and is supported by almost every industrial cloud platform.'
  - q: 'Can an existing panel be converted, or only new ones?'
    a: 'Both. In an existing panel, the GOC43 mounts on the incomer door, reads the energy meters over Modbus RTU on RS-485 and takes breaker status and trip signals from auxiliary contacts. Most of the panel wiring stays as it is.'
  - q: 'Which communication protocols does the GOC43 support?'
    a: 'The GOC43 has an RS-232/RS-422/RS-485 serial port and supports Modbus RTU and Modbus TCP, as master or slave. For the cloud, its GC communication module works as an MQTT 3.1.1 client, with optional TLS 1.2 encryption.'
tags:
  - Smart Panel
  - IoT
  - MQTT
  - MCC Panel
  - LT Panel
  - Mitsubishi Electric
  - GOC43
related:
  - label: Mitsubishi GOC Controller
    href: /partners/mitsubishi/goc
  - label: Solutions for Panel Builders
    href: /solutions/panel-builders
  - label: Industrial Software & IIoT
    href: /solutions/industrial-software
  - label: Type-2 Coordination Guide
    href: /insights/type-2-coordination-motor-starter-selection
---

A smart panel reads its own data (energy, breaker status, trips, run hours) and sends it to a cloud dashboard. With a Mitsubishi Electric GOC43 on the incomer door, one unit does it all: HMI, PLC, Modbus reading of the meters and, with a GC communication module, MQTT to the cloud. No separate IoT gateway or router is needed.

This guide is for panel builders. It covers what a smart panel is, how the GOC43 architecture works, and how to convert a panel step by step.

## What is a smart (intelligent) panel?

A traditional panel is read by walking up to it. Someone checks the energy meter on the incomer door, notes which feeder has tripped, and writes down the readings.

A smart panel does the same job automatically and continuously:

| | Traditional panel | Smart panel |
|---|---|---|
| Energy readings | Read manually from the meter display | Logged every few seconds or minutes, sent to a dashboard |
| Breaker trip | Found when someone notices the load is off | Alarm on the dashboard and phone the moment it trips |
| Motor run hours | Rarely recorded | Counted per feeder, ready for maintenance planning |
| History | Paper logbook | Trends, reports and comparisons over months |
| Access | At the panel only | From the control room, head office or a phone |

For the plant, this means faster fault response, energy monitoring per feeder, and maintenance based on actual running hours. For the panel builder, it is a higher-value product that is harder for a competitor to undercut on price.

## Why panel builders are being asked for it

Plant owners and consultants increasingly want energy monitoring and remote visibility written into panel specifications. A panel builder who can offer an IoT-ready panel, tested at the factory with data already reaching a dashboard, wins that business. A panel builder who has to add it later, with a third-party gateway and an outside integrator, usually loses margin on it.

## The traditional way: four devices and an integration job

Building a cloud-connected panel the conventional way typically needs:

1. A **PLC** to collect signals and run logic.
2. An **HMI** on the door for the operator.
3. An **IoT gateway** to convert the data and send it to the cloud.
4. A **router or modem** for the internet connection.

Each device has its own software, its own configuration and its own point of failure. Someone has to map every tag from the PLC to the HMI and again to the gateway.

## The GOC43 way: one unit on the door

The Mitsubishi Electric GOC43 (Graphical Operation Controller) is a 4.3-inch touchscreen HMI and a PLC in one compact, IP65-fronted unit, designed and made in India. It is programmed for both PLC and HMI in one IEC 61131-3 environment, GOC Toolkit V3. For a smart panel, three features matter:

- **Modbus on board.** The serial port supports RS-232, RS-422 and RS-485, and the GOC43 speaks Modbus RTU and Modbus TCP as master or slave. It reads energy meters, protection relays and drives directly.
- **Soft gateway.** GOC Toolkit V3 has a ready block for creating a soft gateway inside the GOC43. You choose which tags go to the cloud, on which topics and how often. No separate gateway hardware or software is needed.
- **GC communication module.** A GC module plugs into the GOC43's extension slot and connects it to the internet. The GC-MODEM-40, a 4G LTE modem, works as the MQTT client: you configure the broker, publish and subscribe messages in GOC Toolkit V3.

The data path becomes:

**Meters (Modbus RTU, RS-485) + breaker and feeder signals → GOC43 (HMI + PLC + soft gateway) → GC module → internet → MQTT broker → cloud dashboard**

The tags are defined once, in the GOC43, and used for the door display, the logic and the cloud. There is no separate mapping step.

## What is MQTT, in one minute

MQTT is the messaging protocol most IoT platforms use.

- **Broker:** a server, usually in the cloud, that receives and forwards messages.
- **Publish:** the GOC43 sends messages to the broker under a **topic**, a path such as `plantA/mcc1/feeder03/current`.
- **Subscribe:** the dashboard asks the broker for the topics it needs and receives each new value as it arrives.

Because the panel only ever makes an **outgoing** connection to the broker, the plant does not need to open its network to incoming traffic. Messages are small, so it works well over a 4G connection. The GOC43 uses MQTT 3.1.1, either plain on port 1883 or encrypted with TLS 1.2 on port 8883. Use TLS whenever the broker supports it. MQTT is supported by common platforms such as AWS IoT Core, Azure IoT Hub, ThingsBoard and Node-RED-based dashboards.

## What data to bring into the GOC43

Start with the signals that already exist in the panel:

| Data | Where it comes from | Typical use |
|---|---|---|
| Voltage, current, kW, kWh, power factor | Multifunction energy meters, read over Modbus RTU on RS-485 | Energy monitoring, billing per department, power factor alarms |
| Breaker ON/OFF and trip status | Auxiliary and trip-alarm contacts on ACBs and MCCBs, wired to GOC43 inputs | Instant trip alarms, feeder availability |
| Motor running status | Contactor auxiliary contacts | Run hours, start counts |
| Overload trip | Overload relay alarm contact | Alarm and fault history |
| Panel temperature | Temperature sensor | Early warning of cooling failure |

## How to convert a panel, step by step

### 1. Agree the data list with the plant

Write down every value the plant wants to see and how often. Energy readings every minute are usually enough. Trips and alarms should be sent immediately when they change.

### 2. Plan the network before building

Decide how the panel reaches the internet. A 4G GC module, such as the GC-MODEM-40, gives the panel its own connection, independent of the plant network. You need a data SIM and decent signal at the panel location, so check it before dispatch. If the panel will use the plant network instead, ask the plant IT team to allow the outgoing MQTT port to the broker: 1883 for plain MQTT, 8883 for MQTT over TLS.

### 3. Choose meters and breakers with the right outputs

Select energy meters with Modbus RTU on RS-485, and breakers with auxiliary and trip-alarm contacts. Adding these at the design stage costs far less than retrofitting them.

### 4. Mount and wire the GOC43

The incomer door is the natural place: the operator gets a local display, and the communication and signal wiring stays short. Daisy-chain the meters on one RS-485 Modbus line, each with its own address, with a termination resistor at the far end.

### 5. Configure the soft gateway

In GOC Toolkit V3, set up the Modbus master to poll each meter, add the soft gateway block, then configure the GC module with the broker address, credentials and certificate, and choose which tags to publish and on which topics. Use a clear topic structure from the start: `site/panel/feeder/value`.

### 6. Test at the factory

Connect the panel to a test broker and confirm every value arrives correctly before dispatch. A panel that leaves the factory with a working dashboard saves days at site.

## Worked example: a 12-feeder MCC

An MCC with one ACB incomer, 12 motor feeders and two energy meters (one on the incomer, one on the auxiliary supply).

**Signals into the GOC43:**

- 2 energy meters on one RS-485 line over Modbus RTU (addresses 1 and 2): voltage, current, kW, kWh and power factor from each.
- Incomer ACB: ON/OFF and trip, 2 inputs.
- 12 feeders: running (contactor auxiliary contact) and overload trip, 24 inputs.
- That is 26 digital inputs in total, plus the meter readings. Check the I/O count of the GOC43 main unit you choose and add GC expansion I/O if needed.

**Topics published:**

- `plantA/mcc1/incomer/kw`, `.../kwh`, `.../pf` every 60 seconds.
- `plantA/mcc1/feeder01/running` to `feeder12/running` on change.
- `plantA/mcc1/feeder01/trip` to `feeder12/trip` on change, raised as an alarm on the dashboard.

**Connection:** a GC-MODEM-40 4G module with a data SIM, publishing over MQTT with TLS on port 8883.

**Result for the plant:** a live dashboard of incomer load and power factor, an alarm on any feeder trip within seconds, and run hours for all 12 motors, all from one device on the incomer door.

## Common mistakes

- **Leaving the network until site.** The most common delay. Agree the internet connection and firewall ports before the panel is built.
- **No tag naming standard.** Inconsistent names make dashboards painful to build. Fix the topic structure on day one.
- **Sending everything, all the time.** Publishing every value every second floods the dashboard and the connection. Send energy data at fixed intervals and status changes when they happen.
- **Meters without communication.** A meter with only a display can't feed the GOC43. Specify Modbus RTU on RS-485 at the design stage.
- **Duplicate Modbus addresses.** Two meters on the same RS-485 line with the same address give garbage readings. Set and label every address before wiring.
- **No signal check.** A 4G module inside a steel panel in a basement electrical room may have no signal. Check at the location and use an external antenna if needed.
- **No factory test.** Test the full path to a broker before dispatch, not after installation.

## Start your first smart panel

See how a GOC43 fits into an MCC on our [Panel Builders page](/solutions/panel-builders), where you can explore a 3D MCC, PCC and VFD panel and every component inside it. For the GOC43, GC modules and help setting up your first MQTT-connected panel, [talk to our team](/contact/?type=product&product=Mitsubishi+GOC43).
