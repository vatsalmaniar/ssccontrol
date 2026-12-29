// Details shared by every model in a range, from the Hicool technical catalogue (March 2026).
// `compare` names the columns of the comparison table. Each model carries its own `compare` values in the same order.
const fan = { choose: 'Model' };

export const HICOOL_SERIES = {
  AXIAL: { ...fan, name: 'Axial Fans', type: 'Axial Fan', taxonomy: ['Industrial Fans', 'Axial Fans'], compareTitle: 'Compare axial fans', compare: ['Impeller', 'Supply', 'Air direction', 'Airflow', 'Power', 'Speed', 'Noise'] },
  COMPACT: { ...fan, name: 'Compact Fans', type: 'Compact Fan', taxonomy: ['Industrial Fans', 'Compact Fans', 'AC'], compareTitle: 'Compare compact AC fans', compare: ['Size', 'Bearing', 'Airflow', 'Power, 50 / 60 Hz', 'Noise, 50 / 60 Hz', 'Lead wire'] },
  METAL: { ...fan, name: 'All Metal Fans', type: 'All Metal Fan', taxonomy: ['Industrial Fans', 'Compact Fans', 'All Metal'], compareTitle: 'Compare all metal fans', compare: ['Size', 'Airflow, 50 / 60 Hz', 'Power, 50 / 60 Hz', 'Speed, 50 / 60 Hz', 'Noise, 50 / 60 Hz'] },
  DC: { ...fan, name: 'DC Fans', type: 'DC Fan', taxonomy: ['Industrial Fans', 'Compact Fans', 'DC'], compareTitle: 'Compare DC fans', compare: ['Size', 'Supply', 'Bearing', 'Airflow', 'Current', 'Noise'] },
  BCF: { ...fan, name: 'Backward Curved Fans', type: 'Backward Curved Fan', taxonomy: ['Industrial Fans', 'Backward Curved Fans'], compareTitle: 'Compare backward curved fans', compare: ['Impeller', 'Airflow', 'Power', 'Speed', 'Noise'] },
  CFB: { ...fan, name: 'Centrifugal Blowers', type: 'Centrifugal Blower', taxonomy: ['Industrial Fans', 'Centrifugal Blowers'], compareTitle: 'Compare centrifugal blowers', compare: ['Impeller', 'Airflow', 'Power', 'Speed', 'Noise'] },
  QMOTOR: { ...fan, name: 'Q Motors', type: 'Q Motor', taxonomy: ['Fan Motors', 'Q Motors'], compareTitle: 'Compare Q motors', compare: ['Output', 'Input power', 'Current', 'Recommended blade', 'Total length'] },
};
