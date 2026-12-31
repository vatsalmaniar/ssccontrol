// Details shared by every Klauke hand tool, from the Klauke catalogue (July 2024).
// `compare` names the columns of the comparison table. Each tool carries its own `compare` values in the same order.
const tool = {
  choose: 'Model',
  ctaTitle: 'Not sure which tool you need?',
  ctaText: 'Tell us the cable sizes and the lugs, terminals or end sleeves you use. Our engineers will match the tool and dies.',
};

export const KLAUKE_SERIES = {
  CR: { ...tool, name: 'Hand Crimping Tools', type: 'Crimping Tool', taxonomy: ['Cable Tools', 'Crimping Tools'], compareTitle: 'Compare crimping tools', compare: ['For', 'End sleeves', 'Twin end sleeves', 'Crimp shape', 'Length', 'Weight'] },
  CU: { ...tool, name: 'Hand Cable Cutters', type: 'Cable Cutter', taxonomy: ['Cable Tools', 'Cable Cutters'], compareTitle: 'Compare cable cutters', compare: ['Cable diameter', 'Example', 'Operation', 'Length', 'Weight'], ctaText: 'Tell us the cable size, conductor class and outer diameter. Our engineers will suggest the right cutter.' },
  WS: { ...tool, name: 'Automatic Wire Strippers', type: 'Wire Stripper', taxonomy: ['Cable Tools', 'Wire Strippers'], compareTitle: 'Compare wire strippers', compare: ['Flexible wire', 'Solid wire', 'Cassette supplied', 'Weight'], ctaText: 'Tell us the wire sizes and insulation. Our engineers will match the stripper and cassette.' },
};
