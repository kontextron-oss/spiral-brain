
'use strict';
globalThis.SBKnowledge=(()=>{
const now=()=>globalThis.performance?.now?.()??Date.now();
const records=[
['art','Kunst','Fläche und Einschnitt','Einschnitte in einer Fläche ermöglichen räumliche Umformung. Die Schnittordnung begrenzt mögliche Formen.','skulptur fläche einschnitt schneiden form aludibond kunst faltung','transformation ordnung'],
['open','Kunst','Offene Gestaltung','Eine gestalterische Regel kann Ausgangspunkt sein, ohne das spätere Ergebnis vollständig festzulegen.','gestaltung kunst regel offen abweichung','emergenz widerspruch'],
['math','Mathematik','Zelluläre Automaten','Wiederholte lokale Zustandsregeln können komplexe Muster hervorbringen.','mathematik automat komplexität muster regel','emergenz ordnung'],
['graph','Mathematik','Graph und Relation','Knoten und Kanten modellieren Beziehungen unabhängig von ihrer zeichnerischen Anordnung.','mathematik graph knoten relation kanten','ordnung zugriff'],
['bio','Biologie','Wachstum und Verzweigung','Wiederholte Entwicklungsprozesse können verzweigte Formen hervorbringen.','biologie wachstum pflanze verzweigung organismen','emergenz transformation'],
['variation','Biologie','Variation und Selektion','Nicht jede Variation erweist sich als vorteilhaft.','biologie variation selektion evolution abweichung','emergenz widerspruch'],
['arch','Architektur','Tragwerk und Erscheinung','Geometrisch ähnliche Bauformen können unterschiedliche Tragstrukturen besitzen.','architektur tragwerk bauform lastpfad struktur','ordnung transformation'],
['phil','Philosophie','These und Gegenposition','Ein Einwand kann die Voraussetzungen einer These sichtbar machen, ohne deren Gegenteil zu beweisen.','philosophie these einwand widerspruch erkenntnis gegenposition','widerspruch ordnung'],
['index','Informatik','Index und Zugriff','Ein invertierter Index ordnet Suchbegriffe den passenden Datensätzen zu.','informatik index datenbank zugriff suche speicher','zugriff ordnung'],
['loss','Informatik','Grenzen der Verdichtung','Eine verlustbehaftete Zusammenfassung kann später relevante Informationen entfernen.','informatik verdichtung kompression zusammenfassung verlust','zugriff widerspruch'],
['phys','Physik','Randbedingungen','Physikalische Randbedingungen beschränken realisierbare Formen.','physik randbedingung material grenze form','ordnung transformation'],
['music','Musik','Motiv und Variation','Ein wiederkehrendes Motiv kann durch Variation neue musikalische Zusammenhänge erhalten.','musik motiv variation rhythmus wiederholung','emergenz transformation']
].map(([id,domain,title,text,terms,axes])=>({id,domain,title,text,terms,axes:axes.split(' '),source:'Redaktionelles Testbeispiel, keine geprüfte Fachquelle'}));
const edges=[
['art','math','strukturell','Einfache Regeln begrenzen mögliche komplexe Ergebnisse.','Ein materieller Schnitt ist keine diskrete Zustandsregel.'],
['art','bio','analog','Räumliche Form entsteht in einem Prozess.','Geformtes Material wächst nicht biologisch.'],
['art','arch','funktional','Geometrie und innere Struktur beeinflussen die Form.','Tragfähigkeit und künstlerische Absicht sind verschiedene Kriterien.'],
['open','variation','analog','Variation eröffnet alternative Entwicklungen.','Künstlerische Entscheidung ist keine natürliche Selektion.'],
['open','phil','dialektisch','Abweichung kann eine Ausgangsordnung hinterfragen.','Ein ästhetischer Eingriff ist kein logischer Beweis.'],
['math','music','strukturell','Wiederholung und Variation können Komplexität erzeugen.','Musikalische Wahrnehmung ist kein zellulärer Automat.'],
['graph','index','funktional','Beziehungen können gezielt adressierbar gemacht werden.','Ein Suchindex ist nicht automatisch ein Wissensgraph.'],
['index','loss','dialektisch','Zugriff und Informationsreduktion müssen gemeinsam bewertet werden.','Indexierung an sich ist keine verlustbehaftete Verdichtung.'],
['arch','phys','strukturell','Randbedingungen begrenzen realisierbare Formen.','Architektur enthält zusätzlich normative Entscheidungen.'],
['bio','math','analog','Lokale Prozesse können globale Muster hervorbringen.','Biologische Entwicklung hängt auch von Stoffwechsel und Umwelt ab.'],
['phil','loss','transformativ','Gegenpositionen können übersehene Aspekte sichtbar machen.','Ein Einwand rekonstruiert verlorene Informationen nicht automatisch.']
].map(([a,b,type,common,limit])=>({a,b,type,common,limit}));
const stop=new Set('der die das den dem des ein eine und oder ist sind von für mit wie was ich du wir sie er es zu im in auf als nicht auch noch sich dass aus einer einem welche warum kann beim lässt'.split(' '));
function tokens(s){return [...new Set((String(s).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>w.length>2&&!stop.has(w)).map(w=>w.length>5?w.replace(/(ungen|ern|en|er|es|e|s)$/,''):w))]}
function makeIndex(rs){const byId=new Map,terms=new Map,posting=new Map;for(const r of rs){byId.set(r.id,r);const ts=tokens(r.title+' '+r.domain+' '+r.text+' '+r.terms);terms.set(r.id,ts);for(const w of ts){if(!posting.has(w))posting.set(w,[]);posting.get(w).push(r.id)}}return {byId,terms,posting}}
const idx=makeIndex(records),adj=new Map;for(const e of edges)for(const id of [e.a,e.b]){if(!adj.has(id))adj.set(id,[]);adj.get(id).push(e)}
function direct(q,scan=false,i=idx){const words=tokens(q),hits=new Map;if(scan){for(const [id,ts] of i.terms){const n=words.filter(w=>ts.includes(w)).length;if(n)hits.set(id,n)}}else{for(const w of words)for(const id of i.posting.get(w)||[])hits.set(id,(hits.get(id)||0)+1)}return [...hits].map(([id,n])=>({id,record:i.byId.get(id),score:n/Math.sqrt(i.terms.get(id).length)})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))}
function explore(q,mode='associate'){const t=now(),d=mode==='off'?[]:direct(q).slice(0,mode==='associate'?1:2),related=[],used=new Set(d.map(x=>x.record.domain)),pool=[];if(mode==='associate')for(const h of d)for(const e of adj.get(h.id)||[]){const r=idx.byId.get(e.a===h.id?e.b:e.a);pool.push({id:r.id,record:r,relation:e,from:h.id,score:r.axes.filter(x=>h.record.axes.includes(x)).length})}pool.sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));for(const p of pool){if(used.has(p.record.domain))continue;used.add(p.record.domain);related.push(p);if(related.length===3)break}return {mode,direct:d,related,ms:now()-t}}
function context(q,mode,budget=950){const r=explore(q,mode),ids=[],lines=[];let n=0;function add(id,s){if(n+s.length+1>budget)return;ids.push(id);lines.push(s);n+=s.length+1}for(const x of r.direct)add(x.id,'['+x.id+'; '+x.record.domain+'] '+x.record.text);for(const x of r.related)add(x.id,'['+x.id+'; '+x.record.domain+'] '+x.relation.common+' Grenze: '+x.relation.limit);return {...r,ids,text:lines.join('\n')}}
const fixtures=[['Wie entsteht aus einer eingeschnittenen Fläche eine Skulptur?','art',['math','bio','arch']],['Welche Rolle spielen These und Widerspruch in der Philosophie?','phil',['open','loss']],['Wie lässt sich der Zugriff auf eine Datenbank mit einem Index beschleunigen?','index',['graph','loss']],['Musikalisches Motiv und Variation','music',['math']]];
function benchmark(){const t0=now(),i=makeIndex(records),build=now()-t0;let t=now();for(let n=0;n<250;n++)for(const [q] of fixtures)direct(q,true,i);const scan=(now()-t)/1000;t=now();for(let n=0;n<250;n++)for(const [q] of fixtures)direct(q,false,i);const indexed=(now()-t)/1000;return {build,scan,indexed,rows:fixtures.map(([q,target,cross])=>{const a=explore(q,'direct'),b=explore(q),d=a.direct.map(x=>x.id),g=[...b.direct,...b.related].map(x=>x.id);return {q,target,directTarget:d.includes(target),graphTarget:g.includes(target),direct:cross.filter(x=>d.includes(x)).length,graph:cross.filter(x=>g.includes(x)).length,total:cross.length}})}}
return {records,edges,direct,explore,context,benchmark};
})();
