'use client';
import '../tools.css';
import './hp-to-kw.css';
import { useState } from 'react';
import Link from '@/components/SiteLink';
import { ToolHero, Step, NumField, ResultPanel, FullTable, ToolInfo, useUrlState } from '@/components/ToolKit';
import { downloadReport } from '@/lib/toolReport';
import { TOOL_INFO } from '@/data/tool-info';
import { KW_PER_HP, MOTORS, fmt, amps, powerError, rangeError, fullLoad, standardSize, toolLinks } from './calc';

const HP_PRESETS = [0.5, 1, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 150, 200];
const DEFAULTS = { volts: '415', eff: '90', pf: '0.85' };

export default function HpToKwPage() {
  // The side the user typed in is kept as typed; the other side is worked out from it.
  const [unit, setUnit] = useState('hp');
  const [value, setValue] = useState('10');
  const [volts, setVolts] = useState(DEFAULTS.volts);
  const [eff, setEff] = useState(DEFAULTS.eff);
  const [pf, setPf] = useState(DEFAULTS.pf);
  const enter = (u, v) => { setUnit(u); setValue(v); };

  useUrlState({ [unit]: value, v: volts, eff, pf }, (q) => {
    if (q.get('kw')) enter('kw', q.get('kw'));
    else if (q.get('hp')) enter('hp', q.get('hp'));
    if (q.get('v')) setVolts(q.get('v'));
    if (q.get('eff')) setEff(q.get('eff'));
    if (q.get('pf')) setPf(q.get('pf'));
  });

  const err = powerError(value, unit);
  const n = Number(value);
  const kw = err ? 0 : unit === 'kw' ? n : n * KW_PER_HP;
  const hp = err ? 0 : unit === 'hp' ? n : n / KW_PER_HP;
  const hpText = unit === 'hp' ? value : err ? '' : fmt(hp);
  const kwText = unit === 'kw' ? value : err ? '' : fmt(kw);

  const setErrs = { volts: rangeError(volts, 'volts'), eff: rangeError(eff, 'eff'), pf: rangeError(pf, 'pf') };
  const setErr = setErrs.volts || setErrs.eff || setErrs.pf;
  const amp = (k) => (setErr ? null : fullLoad(k, Number(volts), Number(eff), Number(pf)));
  const abbVolts = Number(volts) >= 400 && Number(volts) <= 415;

  const std = err ? null : standardSize(kw, unit);
  const size = (m) => `${m[0]} kW`;
  const links = toolLinks(std?.match ? std.match[0] : kw, Number(volts));
  const from = unit === 'hp' ? `${fmt(hp)} HP` : `${fmt(kw)} kW`;
  const to = unit === 'hp' ? `${fmt(kw)} kW` : `${fmt(hp)} HP`;
  const i = err ? null : amp(kw);

  const sizeRows = !std ? []
    : std.match ? [['Standard motor size', size(std.match), `${std.match[1]} HP`]]
      : !std.up ? [['Standard motor size', 'Above 355 kW', 'Ask our engineers']]
        : std.up === std.near ? [['Nearest standard size', size(std.near), `${std.near[1]} HP, also the next size up`]]
          : [['Nearest standard size', size(std.near), `${std.near[1]} HP`], ['Next size up', size(std.up), `${std.up[1]} HP`]];
  const ref = std?.match?.[2] && abbVolts ? std.match[2] : null;
  const ampRow = ['Approx. full load current', i === null ? 'Check step 2' : `${amps(i)} A`, i === null ? null : `three-phase, ${volts} V`];

  const report = () => !err && downloadReport('HP_to_kW', {
    kind: 'CONVERSION REPORT',
    title: unit === 'hp' ? 'HP to kW' : 'kW to HP',
    tool: 'HP to kW Converter',
    basis: `1 HP = ${KW_PER_HP} kW`,
    headline: to,
    sub: `${from} = ${to}`,
    inputs: [
      ['Motor power', from],
      ...(i === null ? [] : [
        ['Supply', `Three-phase, ${volts} V`],
        ['Motor data', `Efficiency ${eff}%, power factor ${pf}`],
      ]),
    ],
    results: [
      ...sizeRows,
      ...(i === null ? [] : [['Approx. full load current', `${amps(i)} A`, `three-phase, ${volts} V`]]),
      ...(ref ? [['ABB table current', `${ref} A`, `${std.match[0]} kW at 400/415 V`]] : []),
    ],
    total: [from, to],
    note: 'The current is approximate. Small motors usually draw more than the formula shows. Use the current on the motor nameplate to select the starter, cable or drive.',
  });

  return (
    <main className="page-hpkw">
      <ToolHero
        variant="starter"
        tag="Motor power conversion"
        title="HP to kW Converter"
        sub="1 HP = 0.746 kW. To change HP to kW, multiply by 0.746. To change kW to HP, divide by 0.746. A 10 HP motor is 7.46 kW, sold as 7.5 kW."
        chips={['Free, no sign-up', 'HP to kW and kW to HP', 'Standard motor sizes', 'Approximate amps']}
      />

      <div className="tl-work">
        <div className="tl-steps">
          <Step n="1" title="Motor power" hint="Type in either box. The other one updates as you type.">
            <div className="tl-2col">
              <NumField id="hp" label="Horsepower" unit="HP" value={hpText} error={unit === 'hp' && err} errorId="power-err" onChange={(e) => enter('hp', e.target.value)} />
              <NumField id="kw" label="Kilowatts" unit="kW" value={kwText} error={unit === 'kw' && err} errorId="power-err" onChange={(e) => enter('kw', e.target.value)} />
            </div>
            {err && <p className="tl-err" id="power-err">{err}</p>}
            <div className="tl-presets" role="group" aria-label="Common motor sizes in HP">
              {HP_PRESETS.map((p) => (
                <button key={p} type="button" className="tl-preset" aria-pressed={unit === 'hp' && n === p} onClick={() => enter('hp', String(p))}>{p} HP</button>
              ))}
            </div>
            <p className="tl-help">This tool uses <strong>1 HP = 0.746 kW</strong>. Metric HP (PS or CV on some European nameplates) is a little smaller: 1 metric HP = 0.7355 kW.</p>
          </Step>

          <Step n="2" title="Supply and motor data" hint="Used only for the current. Three-phase. Change these to match the motor nameplate.">
            <div className="tl-3col">
              <NumField id="volts" label="Voltage" unit="V" value={volts} error={setErrs.volts} errorId="set-err" onChange={(e) => setVolts(e.target.value)} />
              <NumField id="eff" label="Efficiency" unit="%" value={eff} error={setErrs.eff} errorId="set-err" onChange={(e) => setEff(e.target.value)} />
              <NumField id="pf" label="Power factor" unit="" value={pf} error={setErrs.pf} errorId="set-err" onChange={(e) => setPf(e.target.value)} />
            </div>
            {setErr && <p className="tl-err" id="set-err">{setErr}</p>}
          </Step>
        </div>

        <ResultPanel
          empty={err}
          eyebrow={unit === 'hp' ? 'HP to kW' : 'kW to HP'}
          headline={to}
          headlineSub={`${from} = ${to}`}
          rows={[...sizeRows, ampRow, ...(ref ? [['ABB table current', `${ref} A`, `${std.match[0]} kW at 400/415 V`]] : [])]}
          note="The current is approximate. Small motors usually draw more than the formula shows. Use the current on the motor nameplate to select the starter, cable or drive."
          enquiry={{ product: `Motor ${fmt(kw)} kW (${fmt(hp)} HP)${i === null ? '' : `, ${volts} V, about ${amps(i)} A`}` }}
          onDownload={report}
        >
          <div className="hk-next">
            <p className="hk-next-t">Next step for this motor</p>
            <Link href={links.starter}>Select a motor starter →</Link>
            <Link href={links.vfd}>Select a VFD →</Link>
            <Link href="/insights/vfd-sizing-guide/">Read the VFD sizing guide →</Link>
          </div>
        </ResultPanel>
      </div>

      <div className="tl-below">
        <FullTable title="HP, kW and amps table for common motors" open>
          <table>
            <thead><tr><th scope="col">HP</th><th scope="col">kW</th><th scope="col">Approx. amps, by formula</th><th scope="col">ABB table amps, 400/415 V</th></tr></thead>
            <tbody>
              {MOTORS.map((m) => (
                <tr key={m[0]} className={std?.match === m ? 'on' : ''}>
                  <td>{m[1]}</td>
                  <td><button type="button" className="hk-pick" aria-label={`Use ${m[0]} kW`} onClick={() => enter('kw', String(m[0]))}>{m[0]}</button></td>
                  <td>{setErr ? '-' : amps(amp(m[0]))}</td>
                  <td>{m[2] ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="tl-table-foot">
            HP is the usual rounded name for the size. The formula column uses the voltage, efficiency and power factor in step 2. The ABB column is the motor current in ABB&apos;s Type 2 starter coordination table. A dash means the size is not in that table. Select a kW value to use it above.
          </p>
        </FullTable>
      </div>

      <ToolInfo info={TOOL_INFO['hp-to-kw']} />
    </main>
  );
}
