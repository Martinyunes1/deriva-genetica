// Construye las mallas fuera del hilo principal para no cortar la animación.
importScripts('sim.js', 'beast.js', 'flora.js', 'body.js');
onmessage = ({ data: d }) => { const r = d.fos ? Beast.huesos(Sim.phenotype(d.g), d.st) : d.g ? Beast.build(Sim.phenotype(d.g), d.D) : Body.plant(d.e, d.D); r.id = d.id; postMessage(r, Object.values(r).filter(a => a && a.buffer).map(a => a.buffer)); };
