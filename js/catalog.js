/* =====================================================================
   catalog.js — the list of mocks and practice sets shown on the site.
   To add a practice set for every topic: write data/practice-<id>-<n>-data.js for each topic
   and raise SETS_PER_TOPIC. To add a topic: write its set files and add a line to TOPICS.
   To add a mock: write data/mockN-data.js and add a line to MOCKS.
   ===================================================================== */
/* The five content modules of the official CSCA Physics syllabus. */
const DOMAINS = {
  me: 'Mechanics',
  em: 'Electromagnetism',
  th: 'Thermodynamics',
  op: 'Optics',
  mp: 'Modern Physics'
};
const DOMAIN_ORDER = ['me', 'em', 'th', 'op', 'mp'];

const MOCKS = [
  { id: 'mock1', n: 1, title: 'Mock Test 1', file: 'data/mock1-data.js' },
  { id: 'mock2', n: 2, title: 'Mock Test 2', file: 'data/mock2-data.js' },
  { id: 'mock3', n: 3, title: 'Mock Test 3', file: 'data/mock3-data.js' },
  { id: 'mock4', n: 4, title: 'Mock Test 4', file: 'data/mock4-data.js' },
  { id: 'mock5', n: 5, title: 'Mock Test 5', file: 'data/mock5-data.js' }
];

const SETS_PER_TOPIC = 3;

const TOPICS = [
  { id: 'kinematics',    title: 'Kinematics',                    d: 'me', blurb: 'Displacement, velocity, acceleration, uniformly accelerated motion, free fall, projectiles, graphs' },
  { id: 'newton',        title: "Newton's Laws",                 d: 'me', blurb: 'Forces, friction, equilibrium, F = ma, connected bodies, inclines, weightlessness' },
  { id: 'energy',        title: 'Work & Energy',                 d: 'me', blurb: 'Work, power, kinetic and potential energy, work–energy theorem, conservation of mechanical energy' },
  { id: 'momentum',      title: 'Momentum & Impulse',            d: 'me', blurb: 'Impulse, momentum theorem, conservation of momentum, collisions, recoil' },
  { id: 'circular',      title: 'Circular Motion & Gravitation', d: 'me', blurb: 'Angular speed, centripetal force, vertical circles, universal gravitation, orbits and satellites' },
  { id: 'waves',         title: 'Oscillations & Waves',          d: 'me', blurb: 'Simple harmonic motion, pendulums and springs, wave speed, wave graphs, interference, Doppler' },
  { id: 'electrostatics',title: 'Electrostatics',                d: 'em', blurb: "Coulomb's law, electric field, potential and potential difference, work by the field, capacitors" },
  { id: 'circuits',      title: 'DC Circuits',                   d: 'em', blurb: "Current, resistance, Ohm's law, series and parallel, EMF and internal resistance, power" },
  { id: 'magnetism',     title: 'Magnetic Fields',               d: 'em', blurb: 'Magnetic induction, Ampère force on wires, Lorentz force, charged particles moving in fields' },
  { id: 'induction',     title: 'Electromagnetic Induction',     d: 'em', blurb: "Magnetic flux, Faraday's law, motional EMF, Lenz's law, rods on rails" },
  { id: 'thermo',        title: 'Gases & Thermodynamics',        d: 'th', blurb: 'Kinetic theory, ideal gas law, gas processes, internal energy, first law of thermodynamics' },
  { id: 'optics',        title: 'Optics',                        d: 'op', blurb: 'Reflection, refraction, refractive index, total internal reflection, interference, diffraction' },
  { id: 'modern',        title: 'Modern Physics',                d: 'mp', blurb: 'Photoelectric effect, photons, atomic structure, energy levels, radioactivity, nuclear reactions' }
];

/* One entry per set. Set 1 has id 'kinematics' and testId 'hw-kinematics';
   sets 2+ are 'kinematics-2', 'hw-kinematics-2', etc. */
const PRACTICE = [];
TOPICS.forEach(t => {
  for (let n = 1; n <= SETS_PER_TOPIC; n++) {
    const id = n === 1 ? t.id : t.id + '-' + n;
    PRACTICE.push({
      id: id,
      topic: t.id,
      topicTitle: t.title,
      set: n,
      d: t.d,
      blurb: t.blurb,
      title: t.title + (n === 1 ? '' : ' · Set ' + n),
      file: 'data/practice-' + id + '-data.js',
      testId: 'hw-' + id
    });
  }
});

/* Load a data file (classic script that defines a global) and resolve when done. */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
}
