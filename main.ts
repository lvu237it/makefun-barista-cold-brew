import fs from 'node:fs';

const text = `3-Minute Barista Cold Brew Concentrate (1:5)
- 60 g coarse coffee (sea-salt grind)
- 300 g cold water (or milk for a softer cup)
- Pinch of salt (bitterness control)

Method (3 min):
1. 0:00-0:30 Bloom: add 90 g water, stir 10 sec.
2. 0:30-2:30 Agitate: pour remaining 210 g, seal jar, shake hard 60 sec, rest 60 sec.
3. 2:30-3:00 Strain through fine mesh + paper filter.

Serve: 1 part concentrate + 1-2 parts water/milk over ice. Yield ~220 ml concentrate. Note: fast-agitated concentrate, best same day.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
