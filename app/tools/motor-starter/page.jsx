'use client';
import '../tools.css';
import './motor-starter.css';
import { useState } from 'react';
import { ToolHero, Step, ResultPanel, FullTable, ToolInfo, useUrlState } from '@/components/ToolKit';
import { downloadReport } from '@/lib/toolReport';
import { TOOL_INFO } from '@/data/tool-info';

/* ─── SELECTION DATA (from type2_selection_tool.html; 30 kW DOL current
   corrected to 55 A per ABB 1SBC100202L0201, page 33) ─── */
const DATA = {
  "MMS-DOL-NS": {
    specs: "SCPD: MMS | 400/415V | 50kA | DOL-NS | IEC Type 2 | OLR: Embedded",
    headers: ["kW","A","MMS Type","Im [A]","Setting Range [A]","Contactor"],
    rows: [
      [0.06,0.2,"MS132-0,25",2.44,"0.16-0.25","A9"],
      [0.09,0.3,"MS132-0,40",3.9,"0.25-0.40","A9"],
      [0.12,0.44,"MS132-0,63",6.14,"0.40-0.63","A9"],
      [0.18,0.6,"MS132-0,63",6.14,"0.40-0.63","A9"],
      [0.25,0.85,"MS132-1,0",11.5,"0.63-1.00","A9"],
      [0.37,1.1,"MS132-1,6",18.4,"1.00-1.60","A9"],
      [0.55,1.5,"MS132-1,6",18.4,"1.00-1.60","A9"],
      [0.75,1.9,"MS132-2,5",28.75,"1.60-2.50","A9"],
      [1.1,2.7,"MS132-4,0",50,"2.50-4.00","A16"],
      [1.5,3.6,"MS132-4,0",50,"2.50-4.00","A16"],
      [2.2,4.9,"MS132-6,3",78.75,"4.00-6.30","A26"],
      [3,6.5,"MS132-10",150,"6.30-10.00","A26"],
      [4,8.5,"MS132-10",150,"6.30-10.00","A26"],
      [5.5,11.5,"MS132-12",180,"8.00-12.00","A26"],
      [7.5,15.5,"MS132-16",240,"10.00-16.00","A30"],
      [11,22,"MS132-25",375,"20.00-25.00","A30"],
      [15,29,"MS132-32",480,"25.00-32.00","A30"],
      [18.5,35,"MS165-42",630,"30.00-42.00","A63"],
      [22,41,"MS165-54",810,"40.00-54.00","A63"],
      [25,46.6,"MS165-54",810,"40.00-54.00","A75"],
      [30,55,"MS165-65",975,"52.00-65.00","A75"]
    ],
    resultCols: [
      {l:"SCPD / MMS",k:2},
      {l:"Im Trip [A]",k:3},
      {l:"Setting Range",k:4},
      {l:"Contactor",k:5}
    ]
  },
  "MMS-SD-NS": {
    specs: "SCPD: MMS | 400/415V | 50kA | SD-NS | IEC Type 2 | OLR: Embedded",
    headers: ["kW","A","MMS Type","Im [A]","Setting Range [A]","Line","Delta","Star"],
    rows: [
      [0.06,0.20,"MS132-0,25",3.13,"0.16-0.25","A9","A9","A9"],
      [0.09,0.30,"MS132-0,40",5.0,"0.25-0.40","A9","A9","A9"],
      [0.12,0.44,"MS132-0,63",7.88,"0.40-0.63","A9","A9","A9"],
      [0.18,0.60,"MS132-0,63",7.88,"0.40-0.63","A9","A9","A9"],
      [0.25,0.85,"MS132-1,00",12.5,"0.63-1.00","A9","A9","A9"],
      [0.37,1.10,"MS132-1,60",20.0,"1.00-1.60","A9","A9","A9"],
      [0.55,1.50,"MS132-1,60",20.0,"1.00-1.60","A9","A9","A9"],
      [0.75,1.90,"MS132-2,50",31.25,"1.60-2.50","A9","A9","A9"],
      [1.1,2.70,"MS132-4,00",50,"2.50-4.00","A26","A26","A26"],
      [1.5,3.60,"MS132-4,00",50,"2.50-4.00","A26","A26","A26"],
      [2.2,4.90,"MS132-6,30",78.75,"4.00-6.30","A26","A26","A26"],
      [3.0,6.5,"MS132-10",150,"6.30-10.00","A26","A26","A26"],
      [4.0,8.5,"MS132-10",150,"6.30-10.00","A26","A26","A26"],
      [5.5,11.5,"MS132-16",240,"10.00-16.00","A26","A26","A26"],
      [7.5,18.5,"MS132-20",300,"16.00-20.00","A30","A26","A26"],
      [11.0,22.0,"MS132-25",375,"20.00-25.00","A30","A26","A26"],
      [15.0,29.0,"MS132-32",480,"25.00-32.00","A30","A26","A26"],
      [18.5,35.0,"MS165-42",630,"30.00-42.00","A40","A40","A40"],
      [22.0,41.0,"MS165-54",810,"40.00-54.00","A50","A40","A40"],
      [25.0,46.6,"MS165-54",810,"40.00-54.00","A63","A40","A40"],
      [30.0,55.0,"MS165-65",975,"52.00-65.00","A63","A40","A40"]
    ],
    resultCols: [
      {l:"SCPD / MMS",k:2},
      {l:"Im Trip [A]",k:3},
      {l:"Setting Range",k:4},
      {l:"Line",k:5},
      {l:"Delta",k:6},
      {l:"Star",k:7}
    ]
  },
  "MCCB-DOL-NS": {
    specs: "SCPD: MCCB | 400/415V | 50kA | DOL-NS | IEC Type 2 | OLR: TOL",
    headers: ["kW","A","MCCB Type","Im [A]","Contactor","OLR Type","Setting Range [A]"],
    rows: [
      [0.37,1.1,"XT2S160 MF 2",28,"A9","TA25DU1.4","1-1.4"],
      [0.55,1.5,"XT2S160 MF 2",28,"A9","TA25DU1.8","1.3-1.8"],
      [0.75,1.9,"XT2S160 MF 2",28,"A9","TA25DU2.4","1.7-2.4"],
      [1.1,2.7,"XT2S160 MF 4",56,"A9","TA25DU4","2.8-4"],
      [1.5,3.6,"XT2S160 MF 4",56,"A16","TA25DU5","3.5-5"],
      [2.2,4.9,"XT2S160 MF 8.5",120,"A26","TA25DU6.5","4.5-6.5"],
      [3,6.5,"XT2S160 MF 8.5",120,"A26","TA25DU8.5","6-8.5"],
      [4,8.5,"XT2S160 MF 12.5",175,"A30","TA25DU11","7.5-11"],
      [5.5,11.5,"XT2S160 MF 12.5",175,"A30","TA25DU14","10-14"],
      [7.5,15.5,"XT2S160 MA 20",210,"A30","TA25DU19","13-19"],
      [11,22,"XT2S160 MA 32",288,"A30","TA42DU25","18-25"],
      [15,29,"XT2S160 MA 52",392,"A50","TA75DU42","29-42"],
      [18.5,35,"XT2S160 MA 52",469,"A50","TA75DU42","29-42"],
      [22,41,"XT2S160 MA 52",547,"A50","TA75DU52","36-52"],
      [30,55,"XT2S160 MA 80",840,"A63","TA75DU63","45-63"],
      [37,66,"XT2S160 MA 80",960,"A75","TA75DU80","60-80"],
      [45,80,"XT2S160 MA 100",1200,"A95","TA110DU110","80-110"],
      [55,97,"XT3S250 MA 160",1440,"A110","TA110DU110","80-110"],
      [75,132,"XT3S250 MA 200",1800,"A145","TA200DU175","130-175"],
      [90,160,"XT3S250 MA 200",2400,"A185","TA200DU200","150-200"],
      [110,195,"XT5S 400 Ekip M DIP In320",2720,"AF205","EF205-210","63-210"],
      [132,230,"XT5S 400 Ekip M DIP In320",3200,"AF265","EF370-380","115-380"],
      [160,280,"XT5S 400 Ekip M DIP In400",4000,"AF305","EF370-380","115-380"],
      [200,350,"XT5S 630 Ekip M DIP In630",4725,"AF370","EF370-380","115-380"],
      [250,430,"XT5S 630 Ekip M DIP In630",5670,"AF460","EF460-500","150-500"],
      [290,520,"XT6S 800 Ekip M DIP In800",7200,"AF580","EF750-800","250-800"],
      [315,540,"XT6S 800 Ekip M DIP In800",8000,"AF580","EF750-800","250-800"],
      [400,720,"XT6S 800 Ekip M DIP In1000",10000,"AF1350","EF1250DU-1250","375-1250"]
    ],
    resultCols: [
      {l:"MCCB Type",k:2},
      {l:"Im Trip [A]",k:3},
      {l:"Contactor",k:4},
      {l:"OLR Type",k:5},
      {l:"OLR Range [A]",k:6}
    ]
  },
  "MCCB-SD-NS": {
    specs: "SCPD: MCCB | 400/415V | 50kA | SD-NS | IEC Type 2 | OLR: TOL",
    headers: ["kW","A","MCCB Type","Im [A]","Line","Delta","Star","Thermal","Range [A]"],
    rows: [
      [18.5,35,"XT2S160 MA52",469,"A50","A50","A26","TA75DU25","18-25"],
      [22,41,"XT2S160 MA52",547,"A50","A50","A26","TA75DU32","22-32"],
      [30,55,"XT2S160 MA80",720,"A63","A63","A30","TA75DU42","29-42"],
      [37,66,"XT2S160 MA80",840,"A75","A75","A30","TA75DU52","36-52"],
      [45,80,"XT2S160 MA100",1050,"A75","A75","A30","TA75DU63","45-63"],
      [55,97,"XT2S160 MA100",1200,"A75","A75","A40","TA75DU63","45-63"],
      [75,132,"XT3S250 MA160",1700,"A95","A95","A75","TA110DU90","66-90"],
      [90,160,"XT3S250 MA200",2000,"A110","A110","A95","TA110DU110","80-110"],
      [110,195,"XT3S250 MA200",2400,"A145","A145","A95","TA200DU135","100-135"],
      [132,230,"XT5S 400 EKIP M DIP In400",3200,"AF190","AF190","AF116","EF205-210","63-210"],
      [160,280,"XT5S 400 EKIP M DIP In400",4000,"AF190","AF190","AF116","EF205-210","63-210"],
      [200,350,"XT5S 630 EKIP M DIP In630",5040,"AF265","AF265","AF190","EF370-380","115-380"],
      [250,430,"XT5S 630 EKIP M DIP In630",6300,"AF265","AF265","AF190","EF370-380","115-380"],
      [290,520,"XT6S 800 EKIP M DIP In800",7200,"AF460","AF460","AF400","EF750-800","250-800"],
      [315,540,"XT6S 800 EKIP M DIP In800",8000,"AF580","AF580","AF400","EF750-800","250-800"],
      [355,610,"XT6S 800 EKIP M DIP In800",8000,"AF580","AF580","AF400","EF750-800","250-800"]
    ],
    resultCols: [
      {l:"MCCB Type",k:2},
      {l:"Im Trip [A]",k:3},
      {l:"Line",k:4},
      {l:"Delta",k:5},
      {l:"Star",k:6},
      {l:"Thermal",k:7},
      {l:"Range [A]",k:8}
    ]
  }
};

// Rows whose values do not agree with each other or with ABB's published DOL table. They show a
// note until checked against ABB's original tables. Key: table, then motor kW.
const CHECK_ROWS = {
  'MMS-DOL-NS': [1.1, 1.5],
  'MMS-SD-NS': [7.5],
  'MCCB-DOL-NS': [1.1],
};
const CHECK_NOTE = 'Confirm this combination with our engineers before use. We are checking this row against the ABB tables.';

const STARTS = [
  { key: 'DOL-NS', short: 'DOL', name: 'Direct on line', desc: 'Full voltage start. Simplest and cheapest.' },
  { key: 'SD-NS', short: 'SD', name: 'Star-delta', desc: 'Three contactors, lower starting current.' },
];
const DEVICES = [
  { key: 'MMS', name: 'Manual motor starter', desc: 'MS132 / MS165, overload built in. Up to 30 kW.' },
  { key: 'MCCB', name: 'MCCB + overload relay', desc: 'XT2 to XT6 with a separate thermal relay. Up to 400 kW.' },
];
const LABEL = {
  'Im Trip [A]': 'Magnetic trip (Im)', 'Setting Range': 'Overload setting', 'Contactor': 'Contactor',
  'Line': 'Line contactor', 'Delta': 'Delta contactor', 'Star': 'Star contactor',
  'OLR Type': 'Overload relay', 'OLR Range [A]': 'Overload setting', 'Thermal': 'Overload relay', 'Range [A]': 'Overload setting',
};
const nearest = (rows, kw) => {
  if (!(kw > 0)) return -1;
  const i = rows.findIndex((r) => r[0] >= kw);
  return i >= 0 ? i : rows.length - 1;
};

export default function MotorStarterPage() {
  const [start, setStart] = useState('DOL-NS');
  const [device, setDevice] = useState('MMS');
  const [kw, setKw] = useState(7.5);

  useUrlState({ start: start.replace('-NS', ''), device, kw }, (q) => {
    const s = (q.get('start') || '').toUpperCase();
    if (s === 'DOL' || s === 'SD') setStart(s + '-NS');
    const dv = (q.get('device') || '').toUpperCase();
    if (dv === 'MMS' || dv === 'MCCB') setDevice(dv);
    const k = parseFloat(q.get('kw'));
    if (k > 0) setKw(k);
  });

  const tableKey = device + '-' + start;
  const table = DATA[tableKey];
  const needsCheck = (r) => !!r && (CHECK_ROWS[tableKey] || []).includes(r[0]);
  const rows = table.rows;
  const idx = nearest(rows, kw);
  const row = idx >= 0 ? rows[idx] : null;
  const moved = row && row[0] !== kw;
  const st = STARTS.find((s) => s.key === start);
  const dv = DEVICES.find((d) => d.key === device);

  const parts = row ? table.resultCols.slice(1).filter((c) => !/Im|Range/.test(c.l)).map((c) => row[c.k]) : [];
  const product = row ? `ABB ${row[2]} + ${[...new Set(parts)].join(' + ')}, ${row[0]} kW ${st.short} Type 2` : '';

  const report = () => row && downloadReport('Starter_Selection', {
    title: 'Motor Starter Selection Report',
    tool: 'Motor Starter Selection Tool',
    label: 'Recommended starter',
    headline: `ABB ${row[2]}`,
    sub: `${dv.name} for ${row[0]} kW, ${row[1]} A, ${st.name.toLowerCase()}. ABB IEC 60947-4-1 Type 2 combination, 400/415 V, up to 50 kA.`,
    inputs: [
      ['Starting method', st.name],
      ['Short circuit protection', dv.name],
      ['Motor', `${row[0]} kW, ${row[1]} A${moved ? ` (next size up from ${kw} kW)` : ''}`],
    ],
    key: table.resultCols.slice(1).map((c) => [LABEL[c.l] || c.l, /Range/.test(c.l) ? `${row[c.k].split('-').map(Number).join(' to ')} A` : String(row[c.k]) + (/Im/.test(c.l) ? ' A' : '')]),
    parts: [
      [device === 'MMS' ? 'Motor starter' : 'MCCB', row[2]],
      ...table.resultCols.slice(1).filter((c) => !/Im|Range/.test(c.l)).map((c) => [LABEL[c.l] || c.l, row[c.k]])
        .reduce((all, [role, model]) => {
          const same = all.find((p) => p[1] === model);
          if (same) same[0] = 'Contactors'; else all.push([role, model]);
          return all;
        }, []),
    ],
    warning: needsCheck(row) ? CHECK_NOTE : '',
    note: 'Confirm that the overload range covers the current on your motor nameplate.',
  });

  return (
    <main className="page-motor-starter">
      <ToolHero
        variant="starter"
        tag="IEC Type 2 motor starter selection"
        title="Motor Starter Selection Tool"
        sub="Pick the starting method, protection and motor power, and get the coordinated ABB breaker, contactor and overload combination."
        chips={['Free, no sign-up', 'ABB Type 2 coordination', '400/415 V, 50 kA', 'DOL and star-delta']}
      />

      <div className="tl-work">
        <div className="tl-steps">
          <Step n="1" title="Starting method">
            <div className="tl-options">
              {STARTS.map((o) => (
                <button key={o.key} type="button" className="tl-opt" aria-pressed={start === o.key} onClick={() => setStart(o.key)}>
                  <span className="tl-opt-t">{o.name}</span>
                  <span className="tl-opt-s">{o.desc}</span>
                </button>
              ))}
            </div>
          </Step>

          <Step n="2" title="Short-circuit protection">
            <div className="tl-options">
              {DEVICES.map((o) => (
                <button key={o.key} type="button" className="tl-opt" aria-pressed={device === o.key} onClick={() => setDevice(o.key)}>
                  <span className="tl-opt-t">{o.name}</span>
                  <span className="tl-opt-s">{o.desc}</span>
                </button>
              ))}
            </div>
          </Step>

          <Step n="3" title="Motor rated power" hint={`Sizes covered by this combination: ${rows[0][0]} to ${rows[rows.length - 1][0]} kW.`}>
            <div className="tl-presets" role="group" aria-label="Motor power in kW">
              {rows.map((r, i) => (
                <button key={i} type="button" className="tl-preset" aria-pressed={i === idx} onClick={() => setKw(r[0])}>{r[0]} kW</button>
              ))}
            </div>
            {moved && <p className="tl-help">No {kw} kW row for this combination, so the next size up is shown.</p>}
          </Step>
        </div>

        <ResultPanel
          empty={!row && 'Pick a motor power to see the starter combination.'}
          eyebrow="Coordinated combination"
          headline={row?.[2]}
          headlineSub={row && `${device === 'MMS' ? 'Manual motor starter' : 'MCCB'} for ${row[0]} kW, ${row[1]} A, ${st.name.toLowerCase()}`}
          rows={row ? table.resultCols.slice(1).map((c) => [LABEL[c.l] || c.l, String(row[c.k]) + (/Im|Range/.test(c.l) ? ' A' : '')]) : []}
          note={row && 'ABB IEC 60947-4-1 Type 2 combination for 400/415 V and up to 50 kA. Confirm the overload range covers your motor nameplate current.'}
          enquiry={row && { brand: 'abb', product }}
          onDownload={report}
        >
          {needsCheck(row) && <p className="tl-note tl-note-check" role="note"><strong>Check before use.</strong> {CHECK_NOTE}</p>}
        </ResultPanel>
      </div>

      <div className="tl-below">
        <FullTable title={`Full selection chart: ${st.name}, ${dv.name}`}>
          <table>
            <thead><tr>{table.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={i === idx ? 'on' : ''} onClick={() => setKw(r[0])} title={`Select ${r[0]} kW`}>
                  {r.map((c, j) => <td key={j}>{c}{j === 0 && needsCheck(r) ? ' *' : ''}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {rows.some(needsCheck) && <p className="tl-table-foot">* {CHECK_NOTE}</p>}
        </FullTable>
      </div>

      <ToolInfo info={TOOL_INFO['motor-starter']} />
    </main>
  );
}
