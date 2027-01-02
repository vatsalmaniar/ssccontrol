// Engineering-drawing backdrop: a drafting grid plus a line diagram that fits the
// page (single-line diagram, PLC rack, MCC, safety circuit, SCADA network,
// robot arm, starter / VFD / panel cooling, ladder rung). Lines draw in once,
// then small "current" pulses travel along chosen paths. Pure SVG + CSS
// (styles: .cad-* in app/globals.css), no JS. Static under reduced motion.
//
// Element classes:  cd = drawn line   cb = busbar (heavier)   cm = crosshair mark
//                   ct = label        cf = current pulse       cc = coil / joint (lights up)
//                   cl = LED (blinks)
// style --d = stagger index (draw-in, pulse and glow delays derive from it).

const s = (i) => ({ '--d': i });
const P = ({ d, i = 0, c = 'cd' }) => <path className={c} pathLength="1" style={s(i)} d={d} />;
const T = ({ x, y, children, a, c = 'ct' }) => (
  <text className={c} x={x} y={y} textAnchor={a}>{children}</text>
);
const F = ({ d, i = 0 }) => <path className="cf" pathLength="1" style={s(i)} d={d} />;
const Coil = ({ x, y, r = 12, i = 0 }) => <circle className="cc" style={s(i)} cx={x} cy={y} r={r} />;
const Led = ({ x, y, i = 0 }) => <circle className="cl" style={s(i)} cx={x} cy={y} r="3" />;
const Circle = ({ x, y, r, i = 0 }) => <circle className="cd" pathLength="1" style={s(i)} cx={x} cy={y} r={r} />;
const Box = ({ x, y, w, h, i = 0 }) => <rect className="cd" pathLength="1" style={s(i)} x={x} y={y} width={w} height={h} />;
const Breaker = ({ x, y, i = 0 }) => (
  <>
    <Box x={x - 12} y={y} w={24} h={24} i={i} />
    <P i={i} d={`M${x - 12} ${y} L${x + 12} ${y + 24} M${x + 12} ${y} L${x - 12} ${y + 24}`} />
  </>
);
const Mccb = ({ x, y, i = 0 }) => (
  <>
    <Box x={x - 9} y={y} w={18} h={18} i={i} />
    <P i={i} d={`M${x - 9} ${y + 18} L${x + 9} ${y}`} />
  </>
);
const Motor = ({ x, y, i = 0, r = 20 }) => (
  <>
    <Circle x={x} y={y} r={r} i={i} />
    <T x={x} y={y + 5} a="middle" c="ct ct-m">M</T>
  </>
);
const Earth = ({ x, y, i = 0 }) => (
  <P i={i} d={`M${x} ${y} V${y + 20} M${x - 12} ${y + 20} H${x + 12} M${x - 8} ${y + 26} H${x + 8} M${x - 4} ${y + 32} H${x + 4}`} />
);
const Mark = ({ x, y }) => <P c="cd cm" i={6} d={`M${x - 10} ${y} H${x + 10} M${x} ${y - 10} V${y + 10}`} />;
const Dim = ({ x1, x2, y, label, i = 1 }) => (
  <>
    <P i={i} d={`M${x1} ${y - 6} V${y + 6} M${x2} ${y - 6} V${y + 6} M${x1} ${y} H${x2}`} />
    <T x={(x1 + x2) / 2} y={y - 8} a="middle">{label}</T>
  </>
);

/* ── Home: single-line diagram (left) + PLC ladder (right) ───────────────── */
function Home() {
  const feeders = [
    { x: 90, label: 'M1', kw: '7.5 kW' },
    { x: 180, label: 'M2', kw: '15 kW' },
    { x: 270, label: 'M3', kw: '22 kW' },
  ];
  const rungs = [170, 240, 310, 380, 450];
  return (
    <>
      <P i={0} d="M180 0 V74" />
      <Circle x={180} y={90} r={16} i={1} />
      <Circle x={180} y={114} r={16} i={1} />
      <P i={2} d="M180 130 V160" />
      <Breaker x={180} y={160} i={2} />
      <P i={3} d="M180 184 V220" />
      <P i={3} c="cd cb" d="M50 220 H350" />
      {feeders.map((f, n) => {
        const x = f.x;
        return (
          <g key={f.label}>
            <P i={4 + n} d={`M${x} 220 V256`} />
            <Mccb x={x} y={256} i={4 + n} />
            <P i={4 + n} d={`M${x} 274 V300 M${x - 8} 300 H${x + 8} M${x - 8} 308 H${x + 8} M${x} 308 V336`} />
            <P i={4 + n} d={`M${x} 336 l6 5 l-12 6 l12 6 l-12 6 l6 5 V392`} />
            <Motor x={x} y={412} i={4 + n} />
            <Earth x={x} y={432} i={4 + n} />
            <T x={x} y={492} a="middle">{f.label}</T>
            <T x={x} y={506} a="middle">{f.kw}</T>
          </g>
        );
      })}
      <T x={194} y={34}>415V 3Φ 50Hz</T>
      <T x={206} y={106}>TR-1 · 1000 kVA</T>
      <T x={202} y={176}>Q1 · ACB</T>
      <T x={50} y={210}>MCC-01 BUS</T>
      <F i={0} d="M180 0 V220" />
      {feeders.map((f, n) => <F key={f.label} i={1 + n} d={`M180 220 H${f.x} V392`} />)}

      <Dim x1={1150} x2={1370} y={80} label="220" />
      <P i={2} d="M1150 120 V520" />
      <P i={2} d="M1370 120 V520" />
      <T x={1150} y={110}>PLC-01 · LADDER</T>
      {rungs.map((y, n) => (
        <g key={y}>
          <P i={3 + n} d={`M1150 ${y} H1200 M1212 ${y} H1260 M1272 ${y} H1310 M1334 ${y} H1370`} />
          <P i={3 + n} d={`M1200 ${y - 10} V${y + 10} M1212 ${y - 10} V${y + 10} M1260 ${y - 10} V${y + 10} M1272 ${y - 10} V${y + 10}`} />
          {n % 2 === 1 && <P i={3 + n} d={`M1258 ${y + 10} L1274 ${y - 10}`} />}
          <Coil x={1322} y={y} i={n} />
          <T x={1206} y={y - 16} a="middle">I0.{n}</T>
          <T x={1266} y={y - 16} a="middle">I1.{n}</T>
          <T x={1322} y={y - 18} a="middle">Q0.{n}</T>
          <F i={n} d={`M1150 ${y} H1310`} />
        </g>
      ))}
      {[[440, 560], [1000, 560], [440, 60], [1000, 60]].map(([x, y]) => <Mark key={`${x}${y}`} x={x} y={y} />)}
    </>
  );
}

/* ── Industrial Automation: PLC rack wired to field devices ──────────────── */
function Automation() {
  const mods = ['PSU', 'CPU', 'DI-16', 'DO-16', 'AI-4', 'CC-IE'];
  const cx = (n) => 880 + 36.5 + 73 * n;
  return (
    <>
      <Dim x1={880} x2={1320} y={52} label="MELSEC iQ-R · BASE UNIT" />
      <Box x={880} y={70} w={440} h={120} i={1} />
      {mods.slice(1).map((m, n) => <P key={m} i={2} d={`M${880 + 73 * (n + 1)} 70 V190`} />)}
      {mods.map((m, n) => (
        <g key={m}>
          <T x={cx(n)} y={94} a="middle">{m}</T>
          <Led x={cx(n) - 10} y={116} i={n} />
          <Led x={cx(n) + 10} y={116} i={n + 3} />
        </g>
      ))}
      {/* DI wiring: proximity sensor + push button */}
      <P i={3} d="M1050 190 V300" />
      <Box x={1040} y={300} w={20} h={34} i={4} />
      <Circle x={1050} y={344} r={5} i={4} />
      <T x={1050} y={372} a="middle">B1</T>
      <P i={3} d="M1075 190 V300 M1067 300 H1083 M1067 308 H1083 M1075 308 V334 M1068 294 H1082" />
      <T x={1075} y={372} a="middle">S1</T>
      {/* DO wiring: solenoid valve + lamp */}
      <P i={3} d="M1123 190 V300" />
      <Box x={1112} y={300} w={22} h={22} i={4} />
      <P i={4} d="M1112 300 L1134 322" />
      <T x={1123} y={372} a="middle">Y1</T>
      <P i={3} d="M1150 190 V300" />
      <Circle x={1150} y={312} r={11} i={4} />
      <P i={4} d="M1142 304 L1158 320 M1158 304 L1142 320" />
      <T x={1150} y={372} a="middle">H1</T>
      {/* AI: pressure transmitter */}
      <P i={3} d="M1208 190 V300" />
      <Circle x={1208} y={314} r={14} i={4} />
      <T x={1208} y={318} a="middle">PT</T>
      <T x={1208} y={372} a="middle">4–20 mA</T>
      {/* network to remote I/O */}
      <P i={3} d="M1281 190 V240 H1360 V290" />
      <Box x={1330} y={290} w={60} h={40} i={5} />
      <T x={1360} y={314} a="middle">RIO-01</T>
      <P i={5} d="M1040 400 H1220" />
      <T x={1040} y={418}>0V COMMON</T>
      <F i={0} d="M1050 344 V190" />
      <F i={1} d="M1123 190 V300" />
      <F i={2} d="M1208 314 V190" />
      <F i={3} d="M1281 190 V240 H1360 V290" />
      <Mark x={860} y={420} /><Mark x={1400} y={40} />
    </>
  );
}

/* ── Product Distribution: LT panel incomer, busbar and outgoing feeders ── */
function Distribution() {
  const xs = [900, 990, 1080, 1170, 1260, 1350];
  const amps = ['63A', '100A', '63A', '160A', '40A', '63A'];
  return (
    <>
      <P i={0} d="M1000 20 V66" />
      <Breaker x={1000} y={66} i={1} />
      <P i={1} d="M1000 90 V130" />
      <P i={1} d="M1000 108 H1030" />
      <Circle x={1042} y={108} r={12} i={2} />
      <T x={1042} y={112} a="middle">A</T>
      <T x={1016} y={44}>INCOMER · 800A ACB</T>
      <P i={2} c="cd cb" d="M870 130 H1390" />
      <T x={870} y={120}>LT PANEL · 415V BUS</T>
      {xs.map((x, n) => (
        <g key={x}>
          <P i={3 + n} d={`M${x} 130 V160`} />
          <Mccb x={x} y={160} i={3 + n} />
          <P i={3 + n} d={`M${x} 178 V214`} />
          <Circle x={x} y={222} r={7} i={3 + n} />
          <P i={3 + n} d={`M${x} 214 V290 M${x - 6} 280 L${x} 290 L${x + 6} 280`} />
          <T x={x} y={312} a="middle">F{n + 1}</T>
          <T x={x} y={326} a="middle">{amps[n]}</T>
          <F i={n} d={`M1000 20 V130 H${x} V290`} />
        </g>
      ))}
      <Dim x1={870} x2={1390} y={370} label="6 OUTGOING FEEDERS" i={6} />
      <Mark x={850} y={40} /><Mark x={1410} y={410} />
    </>
  );
}

/* ── Industrial Safety: dual-channel e-stop + door interlock to safety relay ── */
function Safety() {
  const nc = (x, y, i) => (
    <P i={i} d={`M${x - 8} ${y} H${x + 8} M${x - 8} ${y + 16} H${x + 8} M${x - 9} ${y + 18} L${x + 9} ${y - 2}`} />
  );
  return (
    <>
      <P i={0} c="cd cb" d="M880 60 H1390" />
      <T x={880} y={50}>+24V DC</T>
      <P i={0} c="cd cb" d="M880 400 H1390" />
      <T x={880} y={420}>0V</T>
      {[920, 950].map((x) => (
        <g key={x}>
          <P i={1} d={`M${x} 60 V110 M${x} 126 V170 M${x} 186 V${x === 920 ? 230 : 250}`} />
          {nc(x, 110, 1)}
          {nc(x, 170, 2)}
        </g>
      ))}
      <P i={1} c="cd cdash" d="M912 118 H962" />
      <P i={1} d="M964 108 A10 10 0 0 1 964 128 Z" />
      <T x={984} y={122}>S0 · E-STOP</T>
      <P i={2} c="cd cdash" d="M912 178 H966" />
      <Circle x={972} y={178} r={5} i={2} />
      <T x={984} y={182}>B1 · DOOR</T>
      <P i={3} d="M920 230 H1080 M950 250 H1080" />
      <T x={1000} y={224}>CH1</T>
      <T x={1000} y={244}>CH2</T>
      <Box x={1080} y={170} w={120} h={110} i={4} />
      <T x={1140} y={214} a="middle">SR-1</T>
      <T x={1140} y={232} a="middle">PL e · CAT 4</T>
      <P i={4} d="M1140 60 V170 M1140 280 V400" />
      <P i={5} d="M1200 200 H1260 V318 M1200 240 H1320 V318" />
      <T x={1214} y={194}>13–14</T>
      <T x={1214} y={234}>23–24</T>
      <Coil x={1260} y={330} i={0} />
      <Coil x={1320} y={330} i={1} />
      <P i={5} d="M1260 342 V400 M1320 342 V400" />
      <T x={1276} y={334}>K1</T>
      <T x={1336} y={334}>K2</T>
      <F i={0} d="M920 60 V230 H1080" />
      <F i={1} d="M950 60 V250 H1080" />
      <F i={2} d="M1200 200 H1260 V318" />
      <F i={3} d="M1200 240 H1320 V318" />
      <Mark x={860} y={440} /><Mark x={1410} y={30} />
    </>
  );
}

/* ── Industrial Software: SCADA / MES over Ethernet to PLCs ──────────────── */
function Software() {
  return (
    <>
      <Box x={1110} y={40} w={60} h={84} i={0} />
      <P i={0} d="M1120 60 H1160 M1120 74 H1160 M1120 88 H1160" />
      <T x={1140} y={140} a="middle">SCADA SERVER</T>
      <Box x={890} y={50} w={110} h={66} i={1} />
      <P i={1} d="M945 116 V132 M928 132 H962" />
      <P i={2} d="M900 102 L920 88 L938 96 L958 74 L990 82" />
      <T x={945} y={150} a="middle">HMI-01 · TRENDS</T>
      <Box x={1280} y={50} w={110} h={66} i={1} />
      <P i={1} d="M1335 116 V132 M1318 132 H1352" />
      <P i={2} d="M1296 106 V94 M1312 106 V84 M1328 106 V90 M1344 106 V76 M1360 106 V86 M1376 106 V80" />
      <T x={1335} y={150} a="middle">MES · OEE</T>
      <Box x={1080} y={210} w={120} h={26} i={3} />
      <P i={3} d="M1094 223 h8 M1110 223 h8 M1126 223 h8 M1142 223 h8 M1158 223 h8 M1174 223 h8" />
      <T x={1214} y={228}>SW-01</T>
      <P i={3} d="M1140 124 V210 M945 150 V180 H1100 V210 M1335 150 V180 H1180 V210" />
      <P i={4} d="M1110 236 V270 H958 V310 M1140 236 V310 M1170 236 V270 H1322 V310" />
      <T x={1150} y={262}>OPC UA</T>
      {[930, 1112, 1294].map((x, n) => (
        <g key={x}>
          <Box x={x} y={310} w={56} h={42} i={5} />
          <T x={x + 28} y={336} a="middle">PLC-0{n + 1}</T>
          <Led x={x + 46} y={318} i={n} />
        </g>
      ))}
      <F i={0} d="M958 310 V270 H1110 V223" />
      <F i={1} d="M1140 310 V124" />
      <F i={2} d="M1322 310 V270 H1170 V223" />
      <F i={3} d="M1100 210 V180 H945 V150" />
      <F i={4} d="M1180 210 V180 H1335 V150" />
      <Mark x={860} y={420} /><Mark x={1410} y={400} />
    </>
  );
}

/* ── Robotics: 6-axis arm schematic over a conveyor ──────────────────────── */
function Robotics() {
  return (
    <>
      <Box x={1060} y={370} w={100} h={22} i={0} />
      <P i={0} d="M1080 370 V336 H1140 V370" />
      <P i={1} c="cd cb" d="M1110 322 L1060 214 L1200 150 L1290 190" />
      <Coil x={1110} y={322} r={14} i={0} />
      <Coil x={1060} y={214} r={12} i={1} />
      <Coil x={1200} y={150} r={10} i={2} />
      <Coil x={1290} y={190} r={8} i={3} />
      <P i={2} d="M1290 198 V214 M1278 214 H1302 M1278 214 V230 M1302 214 V230" />
      <P i={3} c="cd cdash" d="M1034 198 A30 30 0 0 1 1084 188" />
      <P i={3} c="cd cdash" d="M1184 128 A26 26 0 0 1 1226 140" />
      <P i={3} c="cd cdash" d="M1040 400 A70 12 0 0 0 1180 400" />
      <T x={1130} y={326}>J1</T>
      <T x={1030} y={238}>J2</T>
      <T x={1212} y={132}>J3</T>
      <T x={1306} y={186}>J4–J6</T>
      <Box x={1279} y={244} w={24} h={16} i={4} />
      <P i={4} d="M1230 260 H1390" />
      {[1250, 1280, 1310, 1340, 1370].map((x) => <Circle key={x} x={x} y={266} r={4} i={4} />)}
      <T x={1390} y={284} a="end">CONVEYOR</T>
      <Dim x1={1110} x2={1290} y={430} label="REACH" i={5} />
      <P i={5} d="M1350 150 V392 M1344 150 H1356 M1344 392 H1356" />
      <T x={1362} y={276}>Z</T>
      <T x={880} y={60}>6-AXIS · VISION-GUIDED PICK &amp; PLACE</T>
      <F i={0} d="M1110 322 L1060 214 L1200 150 L1290 190 V214" />
      <Mark x={880} y={420} /><Mark x={1410} y={40} />
    </>
  );
}

/* ── Motor Starter: DOL power circuit (3 phase) ───────────────────────────── */
function Starter() {
  const ph = [1060, 1110, 1160];
  return (
    <>
      {ph.map((x, n) => (
        <g key={x}>
          <T x={x} y={34} a="middle">L{n + 1}</T>
          <P i={0} d={`M${x} 40 V90`} />
          <Mccb x={x} y={90} i={1} />
          <P i={2} d={`M${x} 108 V160 M${x - 8} 160 H${x + 8} M${x - 8} 168 H${x + 8} M${x} 168 V220`} />
          <P i={3} d={`M${x} 220 l6 5 l-12 6 l12 6 l-12 6 l6 5 V300 L1110 330`} />
          <F i={n} d={`M${x} 40 V300 L1110 330`} />
        </g>
      ))}
      <P i={1} c="cd cdash" d="M1048 99 H1172" />
      <P i={2} c="cd cdash" d="M1048 164 H1172" />
      <T x={1186} y={103}>Q1 · MPCB</T>
      <T x={1186} y={168}>K1 · CONTACTOR</T>
      <T x={1186} y={236}>F1 · O/L RELAY</T>
      <Motor x={1110} y={356} r={26} i={4} />
      <T x={1150} y={360}>M 3~</T>
      <Earth x={1110} y={382} i={4} />
      <Dim x1={1040} x2={1180} y={440} label="IEC TYPE 2 · DOL" i={5} />
      <Mark x={900} y={60} /><Mark x={1380} y={420} />
    </>
  );
}

/* ── VFD: supply → rectifier → DC bus → inverter → motor ─────────────────── */
function Vfd() {
  return (
    <>
      <T x={880} y={170}>3Φ 415V</T>
      <P i={0} d="M880 180 H960 M880 196 H960 M880 212 H960" />
      <Box x={960} y={150} w={300} h={110} i={1} />
      <T x={1110} y={140} a="middle">VFD · AC DRIVE</T>
      <P i={2} d="M990 180 L1004 196 L990 212 Z M1004 180 V212" />
      <T x={998} y={240} a="middle">RECT</T>
      <P i={2} c="cd cb" d="M1030 176 H1150 M1030 236 H1150" />
      <P i={3} d="M1080 176 V198 M1070 198 H1090 M1070 206 H1090 M1080 206 V236" />
      <T x={1090} y={250} a="middle">DC BUS</T>
      <Box x={1160} y={176} w={70} h={60} i={3} />
      <P i={3} d="M1172 220 L1186 192 L1200 220 L1214 192" />
      <T x={1195} y={250} a="middle">IGBT</T>
      <P i={4} d="M1260 180 H1300 M1260 196 H1300 M1260 212 H1300" />
      <Motor x={1330} y={196} r={26} i={5} />
      <T x={1330} y={240} a="middle">M 3~</T>
      <P i={5} d="M1000 320 C1030 280, 1060 280, 1090 320 S1150 360, 1180 320 S1240 280, 1270 320 S1330 360, 1360 320" />
      <T x={1000} y={360}>0–50 Hz · V/f</T>
      <F i={0} d="M880 196 H1300" />
      <F i={1} d="M1000 320 C1030 280, 1060 280, 1090 320 S1150 360, 1180 320 S1240 280, 1270 320 S1330 360, 1360 320" />
      <Mark x={880} y={60} /><Mark x={1400} y={420} />
    </>
  );
}

/* ── Panel AC: enclosure heat load and cooling airflow loop ──────────────── */
function PanelAc() {
  return (
    <>
      <Box x={960} y={60} w={240} h={340} i={0} />
      <T x={1080} y={50} a="middle">ENCLOSURE · IP54</T>
      <Box x={985} y={90} w={80} h={60} i={1} />
      <T x={1025} y={124} a="middle">VFD</T>
      <Box x={1085} y={90} w={90} h={60} i={1} />
      <T x={1130} y={124} a="middle">PLC</T>
      <P i={2} c="cd cb" d="M985 180 H1175" />
      {[1000, 1040, 1080, 1120, 1160].map((x) => <Mccb key={x} x={x} y={196} i={2} />)}
      {[1010, 1070, 1130].map((x, n) => (
        <P key={x} i={3} d={`M${x} 330 c-6 -10 6 -16 0 -26 c-6 -10 6 -16 0 -26`} />
      ))}
      <T x={1080} y={360} a="middle">HEAT LOAD · W</T>
      <Box x={1200} y={120} w={60} h={180} i={4} />
      <T x={1230} y={312} a="middle">AC</T>
      <P i={5} d="M1200 150 H1180 M1200 270 H1180" />
      <P i={5} c="cd cdash" d="M1180 150 C1100 150, 1000 170, 990 250 C985 300, 1100 290, 1180 270" />
      <F i={0} d="M1180 150 C1100 150, 1000 170, 990 250 C985 300, 1100 290, 1180 270" />
      <Dim x1={960} x2={1200} y={430} label="W × H × D" i={5} />
      <Mark x={880} y={80} /><Mark x={1380} y={420} />
    </>
  );
}

/* ── CTA: one faint ladder rung either side of the closing message ───────── */
function Rung() {
  return (
    <>
      <P i={0} d="M120 80 V320" />
      <P i={0} d="M1320 80 V320" />
      <P i={1} d="M120 200 H210 M222 200 H300 M312 200 H400" />
      <P i={1} d="M210 190 V210 M222 190 V210 M300 190 V210 M312 190 V210" />
      <P i={1} d="M1040 200 H1130 M1142 200 H1220 M1244 200 H1320" />
      <P i={1} d="M1130 190 V210 M1142 190 V210" />
      <Coil x={1232} y={200} i={0} />
      <T x={216} y={182} a="middle">START</T>
      <T x={306} y={182} a="middle">READY</T>
      <T x={1232} y={180} a="middle">GO</T>
      <F i={0} d="M120 200 H1220" />
    </>
  );
}

/* ── Heritage: 1966 → 2027 as a busbar, a junction per decade and one for today ───────── */
function Heritage() {
  const ys = [1966, 1976, 1986, 1996, 2006, 2016, 2027];
  const x = (n) => 880 + n * 85;
  return (
    <>
      <P i={0} c="cd cb" d="M860 230 H1410" />
      {ys.map((y, n) => (
        <g key={y}>
          <P i={1 + n} d={`M${x(n)} 230 V${n % 2 ? 290 : 170}`} />
          <Coil x={x(n)} y={230} r={7} i={n} />
          <T x={x(n)} y={n % 2 ? 308 : 160} a="middle">{y}</T>
        </g>
      ))}
      <Dim x1={880} x2={1390} y={390} label="60+ YEARS" i={8} />
      <F i={0} d="M860 230 H1410" />
      <Mark x={860} y={60} /><Mark x={1410} y={420} />
    </>
  );
}

/* ── Contact: site plan with route to the office ─────────────────────────── */
function Contact() {
  return (
    <>
      <P i={0} c="cd cb" d="M860 300 H1410" />
      <P i={0} c="cd cb" d="M860 340 H1410" />
      <T x={870} y={326}>S.G. HIGHWAY</T>
      <P i={1} d="M1180 300 V60 M1220 300 V60" />
      <Box x={1250} y={90} w={130} h={170} i={2} />
      <P i={3} d="M1250 150 H1380 M1250 205 H1380 M1315 90 V150" />
      <T x={1315} y={278} a="middle">E-12 · SIDDHIVINAYAK TOWER</T>
      <Box x={960} y={110} w={150} h={120} i={2} />
      <P i={3} d="M960 170 H1110 M1035 110 V230" />
      <Circle x={1315} y={176} r={10} i={4} />
      <P i={4} d="M1315 186 V204" />
      <Coil x={1315} y={176} r={4} i={0} />
      <P i={4} c="cd cdash" d="M880 320 H1200 V180 H1250" />
      <P i={5} d="M1390 60 V100 M1382 76 L1390 60 L1398 76" />
      <T x={1390} y={116} a="middle">N</T>
      <F i={0} d="M880 320 H1200 V180 H1305" />
      <Mark x={880} y={60} /><Mark x={1410} y={420} />
    </>
  );
}


/* ── Panel pages: one single-line / control diagram per panel type ──────── */
const Contactor = ({ x, y, i = 0 }) => <P i={i} d={`M${x} ${y} V${y + 10} M${x - 8} ${y + 10} H${x + 8} M${x - 8} ${y + 18} H${x + 8} M${x} ${y + 18} V${y + 28}`} />;
const Olr = ({ x, y, i = 0 }) => <P i={i} d={`M${x} ${y} l6 5 l-12 6 l12 6 l-12 6 l6 5`} />;

/* PCC: transformer and DG incomers, ACBs, bus coupler, outgoing feeders */
function Pcc() {
  const xs = [900, 980, 1060, 1210, 1290, 1370];
  const amps = ['630A', '400A', '250A', '630A', '400A', '250A'];
  return (
    <>
      <P i={0} d="M960 16 V48" />
      <Circle x={960} y={60} r={12} i={0} />
      <Circle x={960} y={78} r={12} i={0} />
      <P i={1} d="M960 90 V112" />
      <T x={980} y={72}>TR-1 · 1000 kVA</T>
      <Circle x={1290} y={66} r={18} i={0} />
      <T x={1290} y={71} a="middle" c="ct ct-m">G</T>
      <P i={1} d="M1290 84 V112" />
      <T x={1316} y={70}>DG-1</T>
      <Breaker x={960} y={112} i={1} />
      <Breaker x={1290} y={112} i={1} />
      <T x={980} y={128}>Q1 · ACB 1600A</T>
      <T x={1310} y={128}>Q2 · ACB</T>
      <P i={2} d="M960 136 V170 M1290 136 V170" />
      <P i={2} c="cd cb" d="M880 170 H1112 M1158 170 H1390" />
      <Box x={1112} y={160} w={46} h={20} i={3} />
      <P i={3} d="M1112 160 L1158 180 M1158 160 L1112 180" />
      <T x={1135} y={152} a="middle">BUS COUPLER</T>
      {xs.map((x, n) => (
        <g key={x}>
          <P i={4 + n} d={`M${x} 170 V196`} />
          <Mccb x={x} y={196} i={4 + n} />
          <P i={4 + n} d={`M${x} 214 V266 M${x - 6} 256 L${x} 266 L${x + 6} 256`} />
          <T x={x} y={288} a="middle">F{n + 1}</T>
          <T x={x} y={302} a="middle">{amps[n]}</T>
          <F i={n} d={`M${n < 3 ? 960 : 1290} 16 V170 H${x} V266`} />
        </g>
      ))}
      <Dim x1={880} x2={1390} y={360} label="PCC · 415V 3Φ 50Hz · FORM 4b" i={6} />
      <Mark x={860} y={420} /><Mark x={1410} y={30} />
    </>
  );
}

/* MCC: incomer, bus and four motor feeders (DOL, star-delta, VFD, soft starter) */
function Mcc() {
  const f = [
    { x: 930, t: 'DOL', kw: '7.5 kW' },
    { x: 1060, t: 'Y-Δ', kw: '30 kW' },
    { x: 1190, t: 'VFD', kw: '22 kW' },
    { x: 1320, t: 'SS', kw: '45 kW' },
  ];
  return (
    <>
      <P i={0} d="M1125 16 V52" />
      <Breaker x={1125} y={52} i={1} />
      <P i={1} d="M1125 76 V112" />
      <T x={1145} y={34}>INCOMER · 415V</T>
      <T x={1145} y={70}>Q0 · MCCB 630A</T>
      <P i={2} c="cd cb" d="M880 112 H1390" />
      <T x={880} y={102}>MCC-01 BUS</T>
      {f.map((m, n) => (
        <g key={m.t}>
          <P i={3 + n} d={`M${m.x} 112 V136`} />
          <Mccb x={m.x} y={136} i={3 + n} />
          <P i={3 + n} d={`M${m.x} 154 V176`} />
          {m.t === 'DOL' ? (
            <>
              <Contactor x={m.x} y={176} i={3 + n} />
              <Olr x={m.x} y={204} i={3 + n} />
              <P i={3 + n} d={`M${m.x} 232 V276`} />
            </>
          ) : (
            <>
              <Box x={m.x - 22} y={176} w={44} h={44} i={3 + n} />
              <T x={m.x} y={202} a="middle">{m.t}</T>
              <P i={3 + n} d={`M${m.x} 220 V276`} />
            </>
          )}
          <Motor x={m.x} y={296} i={3 + n} />
          <T x={m.x} y={338} a="middle">M{n + 1} · {m.t}</T>
          <T x={m.x} y={352} a="middle">{m.kw}</T>
          <F i={n} d={`M1125 16 V112 H${m.x} V276`} />
        </g>
      ))}
      <Dim x1={880} x2={1390} y={400} label="MOTOR CONTROL CENTRE · 4 FEEDERS" i={7} />
      <Mark x={860} y={30} /><Mark x={1410} y={430} />
    </>
  );
}

/* APFC: CT to the relay, capacitor steps with contactor and detuned reactor */
function Apfc() {
  const xs = [990, 1080, 1170, 1260, 1350];
  const kvar = ['25', '25', '50', '50', '50'];
  return (
    <>
      <P i={0} d="M920 16 V110" />
      <Circle x={920} y={52} r={9} i={0} />
      <T x={900} y={56} a="end">CT</T>
      <P i={1} c="cd cdash" d="M929 52 H1250" />
      <Box x={1250} y={28} w={140} h={50} i={1} />
      <T x={1320} y={50} a="middle">APFC RELAY</T>
      <T x={1320} y={66} a="middle">PF 0.99</T>
      <P i={2} c="cd cb" d="M880 110 H1390" />
      <T x={880} y={100}>APFC · 415V BUS</T>
      {xs.map((x, n) => (
        <g key={x}>
          <P i={3 + n} d={`M${x} 110 V132`} />
          <Mccb x={x} y={132} i={3 + n} />
          <P i={3 + n} d={`M${x} 150 V166`} />
          <Contactor x={x} y={166} i={3 + n} />
          <P i={3 + n} d={`M${x} 194 V204 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 V262`} />
          <P i={3 + n} d={`M${x - 14} 262 H${x + 14} M${x - 14} 272 H${x + 14} M${x} 272 V288`} />
          <Earth x={x} y={288} i={3 + n} />
          <T x={x} y={340} a="middle">STEP {n + 1}</T>
          <T x={x} y={354} a="middle">{kvar[n]} kVAr</T>
          <F i={n} d={`M920 16 V110 H${x} V262`} />
        </g>
      ))}
      <T x={1360} y={226}>7% REACTOR</T>
      <Dim x1={960} x2={1380} y={400} label="200 kVAr · 5 STEPS" i={8} />
      <Mark x={860} y={430} /><Mark x={1410} y={100} />
    </>
  );
}

/* ATS: mains and DG, interlocked breakers, controller, critical load bus */
function Ats() {
  return (
    <>
      <T x={980} y={30} a="middle">MAINS</T>
      <P i={0} d="M980 40 V70" />
      <Circle x={1280} y={52} r={18} i={0} />
      <T x={1280} y={57} a="middle" c="ct ct-m">G</T>
      <T x={1306} y={36}>DG</T>
      <P i={0} d="M1280 70 V70" />
      <Breaker x={980} y={70} i={1} />
      <Breaker x={1280} y={70} i={1} />
      <T x={998} y={86}>Q1</T>
      <T x={1262} y={86} a="end">Q2</T>
      <P i={2} c="cd cdash" d="M992 82 H1268" />
      <T x={1130} y={76} a="middle">MECH + ELEC INTERLOCK</T>
      <Box x={1080} y={120} w={100} h={50} i={3} />
      <T x={1130} y={142} a="middle">ATS</T>
      <T x={1130} y={158} a="middle">CONTROLLER</T>
      <P i={3} c="cd cdash" d="M1080 145 H1000 V94 M1180 145 H1260 V94" />
      <P i={4} d="M980 94 V220 M1280 94 V220" />
      <P i={4} c="cd cb" d="M920 220 H1340" />
      <T x={920} y={210}>CRITICAL LOAD BUS</T>
      {[1000, 1130, 1260].map((x, n) => (
        <g key={x}>
          <P i={5 + n} d={`M${x} 220 V246`} />
          <Mccb x={x} y={246} i={5 + n} />
          <P i={5 + n} d={`M${x} 264 V316 M${x - 6} 306 L${x} 316 L${x + 6} 306`} />
          <T x={x} y={338} a="middle">L{n + 1}</T>
        </g>
      ))}
      <F i={0} d="M980 40 V220 H1260 V316" />
      <F i={2} d="M1280 70 V220 H1000 V316" />
      <Dim x1={920} x2={1340} y={390} label="AUTOMATIC TRANSFER · MAINS ⇄ DG" i={8} />
      <Mark x={870} y={60} /><Mark x={1410} y={430} />
    </>
  );
}

/* DDC: controller reading sensors and driving the AHU damper, valve and fan */
function Ddc() {
  const ins = [
    { y: 130, t: 'AI-1 · SUPPLY TEMP', s: 'T' },
    { y: 210, t: 'AI-2 · DUCT PRESS', s: 'P' },
    { y: 290, t: 'DI-1 · FILTER', s: 'Δ' },
  ];
  return (
    <>
      <P i={0} d="M1130 30 V150" />
      <T x={1144} y={40}>BMS · BACnet</T>
      <Box x={1060} y={150} w={140} h={120} i={1} />
      <T x={1130} y={204} a="middle">DDC-01</T>
      <T x={1130} y={222} a="middle">AHU CONTROL</T>
      {ins.map((n, k) => (
        <g key={n.t}>
          <Circle x={900} y={n.y} r={13} i={2 + k} />
          <T x={900} y={n.y + 5} a="middle" c="ct ct-m">{n.s}</T>
          <P i={2 + k} d={`M913 ${n.y} H980 V${170 + k * 40} H1060`} />
          <T x={920} y={n.y - 18}>{n.t}</T>
          <F i={k} d={`M913 ${n.y} H980 V${170 + k * 40} H1060`} />
        </g>
      ))}
      <P i={5} d="M1200 175 H1270 V110 H1300 M1200 210 H1300 M1200 245 H1270 V310 H1290" />
      <Box x={1300} y={92} w={70} h={36} i={6} />
      <T x={1335} y={115} a="middle">DAMPER</T>
      <P i={6} d="M1300 198 L1324 222 V198 L1300 222 Z M1324 198 L1348 222 V198 L1324 222" />
      <T x={1360} y={214}>CHW VALVE</T>
      <Box x={1290} y={292} w={50} h={36} i={7} />
      <T x={1315} y={315} a="middle">VFD</T>
      <P i={7} d="M1340 310 H1356" />
      <Motor x={1374} y={310} r={16} i={7} />
      <T x={1315} y={352} a="middle">SUPPLY FAN</T>
      <F i={3} d="M1200 210 H1300" />
      <F i={4} d="M1200 245 H1270 V310 H1290" />
      <Mark x={870} y={420} /><Mark x={1410} y={40} />
    </>
  );
}

/* Servo: motion controller over the servo network to three axes with feedback */
function Servo() {
  const ax = [{ x: 1080, a: 'X' }, { x: 1210, a: 'Y' }, { x: 1340, a: 'Z' }];
  return (
    <>
      <Box x={890} y={60} w={140} h={60} i={0} />
      <T x={960} y={86} a="middle">MOTION</T>
      <T x={960} y={102} a="middle">CONTROLLER</T>
      <P i={1} c="cd cdash" d="M960 120 V160 H1340" />
      <T x={980} y={152}>SSCNET III/H · OPTICAL</T>
      {ax.map((m, n) => (
        <g key={m.a}>
          <P i={2 + n} d={`M${m.x} 160 V190`} />
          <Box x={m.x - 30} y={190} w={60} h={62} i={2 + n} />
          <T x={m.x} y={218} a="middle">AMP</T>
          <T x={m.x} y={234} a="middle">{m.a}-AXIS</T>
          <P i={2 + n} d={`M${m.x} 252 V292`} />
          <Circle x={m.x} y={314} r={22} i={2 + n} />
          <T x={m.x} y={319} a="middle" c="ct ct-m">SM</T>
          <P i={2 + n} c="cd cdash" d={`M${m.x + 22} 314 H${m.x + 44} V222 H${m.x + 30}`} />
          <T x={m.x} y={364} a="middle">ENC FB</T>
          <F i={n} d={`M960 120 V160 H${m.x} V292`} />
        </g>
      ))}
      <Dim x1={1050} x2={1384} y={410} label="3-AXIS SERVO · SAFE TORQUE OFF" i={6} />
      <Mark x={870} y={430} /><Mark x={1410} y={40} />
    </>
  );
}

const DIAGRAMS = {
  home: { el: Home, vb: '0 0 1440 620' },
  automation: { el: Automation, vb: '0 0 1440 460' },
  distribution: { el: Distribution, vb: '0 0 1440 460' },
  safety: { el: Safety, vb: '0 0 1440 460' },
  software: { el: Software, vb: '0 0 1440 460' },
  robotics: { el: Robotics, vb: '0 0 1440 460' },
  starter: { el: Starter, vb: '0 0 1440 460' },
  vfd: { el: Vfd, vb: '0 0 1440 460' },
  panelAc: { el: PanelAc, vb: '0 0 1440 460' },
  rung: { el: Rung, vb: '0 0 1440 400' },
  heritage: { el: Heritage, vb: '0 0 1440 460' },
  contact: { el: Contact, vb: '0 0 1440 460' },
  pcc: { el: Pcc, vb: '0 0 1440 460' },
  mcc: { el: Mcc, vb: '0 0 1440 460' },
  apfc: { el: Apfc, vb: '0 0 1440 460' },
  ats: { el: Ats, vb: '0 0 1440 460' },
  ddc: { el: Ddc, vb: '0 0 1440 460' },
  servo: { el: Servo, vb: '0 0 1440 460' },
  grid: { el: () => null, vb: '0 0 1440 460' },
};

/**
 * @param variant  which drawing (see DIAGRAMS); 'grid' = drafting grid only, no drawing
 * @param align    'center' — headline in the middle (home, CTA);
 *                 'right'  — text on the left, drawing hugs the right (inner pages)
 * @param grid     draw the drafting grid behind (default true)
 */
export default function CadBackdrop({ variant = 'home', align = 'center', grid = true }) {
  const { el: Diagram, vb } = DIAGRAMS[variant] || DIAGRAMS.home;
  return (
    <div className={`cad cad-${align}${grid ? ' cad-grid' : ''}`} aria-hidden="true">
      {variant !== 'grid' && (
      <svg className="cad-svg" viewBox={vb} preserveAspectRatio={align === 'right' ? 'xMaxYMid meet' : 'xMidYMid meet'}>
        <Diagram />
      </svg>
      )}
    </div>
  );
}
