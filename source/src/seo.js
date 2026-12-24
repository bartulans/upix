// Page titles and descriptions, one entry per route (not visible on the pages). Facts come from the approved copy in
// data.js; keep titles under about 60 characters and descriptions under about 160.
// Used by the router (main.js) in the browser and by pages.js at build time.
export const SITE = 'https://upix.rs';
// the address of a route key: home, work, studio or a case study id
export const pathOf = (key) => (key === 'home' ? '/' : key === 'work' || key === 'studio' ? `/${key}/` : `/work/${key}/`);
export const seo = {
  home: { title: 'upix — Design and development studio, Novi Sad', desc: 'upix is a design and development studio in Novi Sad, Serbia. We create brand identities, websites and apps for clients in logistics, events and software.' },
  work: { title: 'Work: brands, websites and apps — upix', desc: 'Seventeen projects by upix: brand identities, websites and apps for freight networks, event platforms, software companies and consumer brands.' },
  studio: { title: 'Studio: who we are and how we work — upix', desc: 'upix designers and developers work together in Novi Sad, Serbia, from the first sketch to the updates that come after launch. See how we work and what we do.' },
  minglo: { title: 'Minglo: event networking platform and apps — upix', desc: 'Minglo helps people at busy conferences find a time to meet. upix designed and built its web platform, mobile apps and website.' },
  evol: { title: 'Evol.: freight brand identity and website — upix', desc: 'A shipping box and a winged bull shape the identity of Dubai freight forwarder Evol. upix created the brand and designed and built the website.' },
  own: { title: 'Own.Solutions: brand for AI products — upix', desc: 'One dot starts a family of AI products. upix designed the Own.Solutions brand, product logos, campaign graphics and website.' },
  nordix: { title: 'Nordix: e-commerce forum identity — upix', desc: 'Nordix brings the Nordic e-commerce community to Stockholm. upix designed the forum’s identity, campaigns and event graphics for 2025 and 2026.' },
  nettvia: { title: 'Nettvia: freight payment network brand — upix', desc: 'Nettvia helps freight forwarders offset what they owe each other. upix designed its visual identity, stationery, homepage and About page.' },
  equation: { title: 'Equation: furniture brand and web design — upix', desc: 'Equation designs and builds furniture, interiors and exhibitions. upix designed its visual identity and website from the materials and shapes in its work.' },
  aero: { title: 'AERO: air freight network identity — upix', desc: 'A 30-degree cut runs through the AERO identity. upix designed the air freight network’s brand, website, launch campaign and first assembly in Mallorca.' },
  napprive: { title: 'NAP Privé: website and event materials — upix', desc: 'NAP Privé is an invitation-only community in global logistics. upix designed a website and event materials with the feel of a private club.' },
  acs: { title: 'ACS: air cargo identity and website — upix', desc: 'Air Cargo Solutions is a neutral air freight provider based in Shanghai. upix designed its identity, icons and website from one grid of circles.' },
  oceanx: { title: 'OceanX: ocean freight network identity — upix', desc: 'Arrows and crosses on one square grid give OceanX its X. upix designed the ocean freight network’s identity, website and event invitations.' },
  nap: { title: 'Neutral Air Partner: brand ecosystem — upix', desc: 'Six specialist networks, one family. upix gave each Neutral Air Partner network its own colour and a shared identity across websites, campaigns and events.' },
  rechocolize: { title: 'reChocolize: drinking chocolate website — upix', desc: 'reChocolize melts into a cup of drinking chocolate. upix designed and built a website that introduces its six flavours one bar at a time.' },
  turkombi: { title: 'Turkombi: freight brand identity — upix', desc: 'How long can a bear get? For freight forwarder Turkombi, upix stretched one to the proportions of a cargo hold and built a brand identity around it.' },
  nline: { title: 'NLINE: ocean freight brand and website — upix', desc: 'NLINE brings shipments together in one container. upix turned diagonal bars into a sphere and carried it across the brand, social posts and website.' },
  priority: { title: 'Priority Worldwide: freight brand design — upix', desc: 'A globe and a yellow arrow lead the Priority Worldwide identity. upix designed the freight forwarder’s brand, social media and website.' },
  rentimo: { title: 'Rentimo: holiday rental brand and app — upix', desc: 'Rentimo helps holiday rental hosts manage bookings, prices and availability. upix designed its brand, website and app.' },
  caapa: { title: 'CAAPA: logistics identity and website — upix', desc: 'A parcel, the letter C and an arrow form the CAAPA symbol. upix designed the identity and website for this logistics and fulfilment company.' },
};
