require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Article = require('../models/Article');

const W = (f) => `https://upload.wikimedia.org/wikipedia/commons/${f}`;
const NASA = "[https://science.nasa.gov/solar-system/ NASA Science: Solar System]";

const samples = [
  {
    title: 'Solar System', categories: ['Astronomy', 'Solar System'], featured: true,
    summary: "The '''Solar System''' is the gravitationally bound system of the [[Sun]] and the objects that orbit it. It formed about 4.6 billion years ago from the collapse of a giant molecular cloud.",
    infobox: [{ key: 'Age', value: 'About 4.6 billion years' }, { key: 'Star', value: '[[Sun]]' }, { key: 'Known planets', value: '8' }],
    body: "== Structure ==\nThe Sun contains almost all of the system's mass. Eight planets orbit it.\n\n=== Inner planets ===\n* [[Mercury]]\n* Venus\n* [[Earth]]\n* [[Mars]]\n\n=== Outer planets ===\n* [[Jupiter]]\n* Saturn\n* Uranus\n* Neptune\n\n== Formation ==\nThe system formed when part of a molecular cloud collapsed. Most of the material gathered in the centre and became the Sun, while the rest flattened into a disk from which the planets formed.",
    references: [NASA],
  },
  {
    title: 'Sun', categories: ['Astronomy', 'Stars'], image: W('b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg'),
    caption: 'The Sun photographed in ultraviolet light.',
    summary: "The '''Sun''' is the star at the centre of the [[Solar System]]. It is a nearly perfect ball of hot plasma and provides the light and heat that make life on [[Earth]] possible.",
    infobox: [{ key: 'Type', value: 'G-type main-sequence star' }, { key: 'Age', value: 'About 4.6 billion years' }, { key: 'Diameter', value: 'About 1.39 million km' }, { key: 'Surface temperature', value: 'About 5,500 °C' }],
    body: "== Overview ==\nThe Sun's diameter is about 109 times that of Earth. It makes up about 99.86% of the mass of the Solar System.\n\n== Energy ==\nThe Sun shines because of nuclear fusion in its core, where hydrogen is converted into helium.",
    references: [NASA],
  },
  {
    title: 'Earth', categories: ['Astronomy', 'Planets'], image: W('9/97/The_Earth_seen_from_Apollo_17.jpg'), caption: 'Earth photographed by the crew of Apollo 17.',
    summary: "'''Earth''' is the third planet from the [[Sun]] and the only astronomical object known to harbour life. About 71% of its surface is covered with water.",
    infobox: [{ key: 'Age', value: 'About 4.54 billion years' }, { key: 'Mean radius', value: '6,371 km' }, { key: 'Orbital period', value: '365.256 days' }, { key: 'Natural satellites', value: '1 ([[Moon]])' }],
    body: "== Physical characteristics ==\nEarth is the largest of the four rocky planets of the [[Solar System]].\n\n== Natural satellite ==\nThe [[Moon]] orbits Earth at an average distance of about 384,400 km.",
    references: [NASA],
  },
  {
    title: 'Moon', categories: ['Astronomy', 'Moons'], image: W('e/e1/FullMoon2010.jpg'), caption: 'The full Moon.',
    summary: "The '''Moon''' is [[Earth]]'s only natural satellite. The first crewed landing took place on 20 July 1969 during Apollo 11.",
    infobox: [{ key: 'Mean distance', value: '384,400 km' }, { key: 'Diameter', value: '3,474 km' }, { key: 'Orbits', value: '[[Earth]]' }],
    body: "== Exploration ==\nThe Apollo programme landed twelve astronauts on the Moon between 1969 and 1972.",
    references: [NASA],
  },
  {
    title: 'Mars', categories: ['Astronomy', 'Planets'], image: W('0/02/OSIRIS_Mars_true_color.jpg'), caption: 'Mars in true colour.',
    summary: "'''Mars''' is the fourth planet from the [[Sun]]. It is often called the Red Planet because of the iron oxide on its surface.",
    infobox: [{ key: 'Diameter', value: 'About 6,779 km' }, { key: 'Day length', value: '24 hours 37 minutes' }, { key: 'Moons', value: '2 (Phobos and Deimos)' }],
    body: "== Surface ==\nMars is home to Olympus Mons, the tallest known volcano in the [[Solar System]].",
    references: [NASA],
  },
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/wikiclone');
  const email = (process.env.ADMIN_EMAIL || 'admin@wiki.com').toLowerCase();
  if (!(await User.exists({ email }))) {
    await User.create({ name: 'Administrator', email, password: process.env.ADMIN_PASSWORD || 'admin123', role: 'admin' });
    console.log('Admin created:', email);
  }
  if ((await Article.countDocuments()) === 0) {
    for (const s of samples) await Article.create(s);
    console.log(`Added ${samples.length} sample articles.`);
  }
  process.exit(0);
})();
