(function(){
"use strict";
const $=id=>document.getElementById(id);
// ---------- Seguridad: no permitir que otro sitio incruste esta página (clickjacking) ----------
if(document.documentElement.getAttribute("data-standalone")==="1"&&window.top!==window.self){
  document.body.textContent="";
  const m=document.createElement("div"); m.className="blocked";
  const h=document.createElement("h1"); h.textContent="Generador DIOT";
  const t=document.createElement("p"); t.textContent="Por seguridad esta página no funciona dentro de otro sitio. Ábrela directamente desde su dirección oficial.";
  m.append(h,t); document.body.appendChild(m);
  throw new Error("Página incrustada: bloqueada");
}

// ---------- Catálogo de países del instructivo SAT (DIOT 2025) ----------
const PAISES_SAT={"AFG":"Afganistán","ALA":"Islas Aland","ALB":"Albania","DEU":"Alemania","AND":"Andorra","AGO":"Angola","AIA":"Anguila","ATA":"Antártida","ATG":"Antigua y Barbuda","SAU":"Arabia Saudita","DZA":"Argelia","ARG":"Argentina","ARM":"Armenia","ABW":"Aruba","AUS":"Australia","AUT":"Austria","AZE":"Azerbaiyán","BHS":"Bahamas (las)","BGD":"Bangladés","BRB":"Barbados","BHR":"Baréin","BEL":"Bélgica","BLZ":"Belice","BEN":"Benín","BMU":"Bermudas","BLR":"Bielorrusia","MMR":"Myanmar","BOL":"Bolivia, Estado Plurinacional de","BIH":"Bosnia y Herzegovina","BWA":"Botsuana","BRA":"Brasil","BRN":"Brunéi Darussalam","BGR":"Bulgaria","BFA":"Burkina Faso","BDI":"Burundi","BTN":"Bután","CPV":"Cabo Verde","KHM":"Camboya","CMR":"Camerún","CAN":"Canadá","QAT":"Catar","BES":"Bonaire, San Eustaquio y Saba","TCD":"Chad","CHL":"Chile","CHN":"China","CYP":"Chipre","COL":"Colombia","COM":"Comoras","PRK":"Corea (la República Democrática Popular de)","KOR":"Corea (la República de)","CRI":"Costa Rica","HRV":"Croacia","CUB":"Cuba","CUW":"Curaçao","DNK":"Dinamarca","DMA":"Dominica","ECU":"Ecuador","EGY":"Egipto","SLV":"El Salvador","ARE":"Emiratos Árabes Unidos (Los)","ERI":"Eritrea","SVK":"Eslovaquia","SVN":"Eslovenia","ESP":"España","USA":"Estados Unidos (los)","EST":"Estonia","ETH":"Etiopía","PHL":"Filipinas (las)","FIN":"Finlandia","FJI":"Fiyi","FRA":"Francia","GAB":"Gabón","GMB":"Gambia (La)","GEO":"Georgia","GHA":"Ghana","GIB":"Gibraltar","GRD":"Granada","GRC":"Grecia","GRL":"Groenlandia","GLP":"Guadalupe","GUM":"Guam","GTM":"Guatemala","GUF":"Guayana Francesa","GGY":"Guernsey","GIN":"Guinea","GNB":"Guinea-Bisáu","GNQ":"Guinea Ecuatorial","GUY":"Guyana","HTI":"Haití","HND":"Honduras","HKG":"Hong Kong","HUN":"Hungría","IND":"India","IDN":"Indonesia","IRQ":"Irak","IRN":"Irán (la República Islámica de)","IRL":"Irlanda","BVT":"Isla Bouvet","IMN":"Isla de Man","CXR":"Isla de Navidad","NFK":"Isla Norfolk","ISL":"Islandia","CYM":"Islas Caimán (las)","CCK":"Islas Cocos (Keeling)","COK":"Islas Cook (las)","FRO":"Islas Feroe (las)","SGS":"Georgia del sur y las islas sandwich del","HMD":"Isla Heard e Islas McDonald","FLK":"Islas Malvinas [Falkland] (las)","MNP":"Islas Marianas del Norte (las)","MHL":"Islas Marshall (las)","PCN":"Pitcairn","SLB":"Islas Salomón (las)","TCA":"Islas Turcas y Caicos (las)","UMI":"Islas de Ultramar Menores de Estados","VGB":"Islas Vírgenes (Británicas)","VIR":"Islas Vírgenes (EE.UU.)","ISR":"Israel","ITA":"Italia","JAM":"Jamaica","JPN":"Japón","JEY":"Jersey","JOR":"Jordania","KAZ":"Kazajistán","KEN":"Kenia","KGZ":"Kirguistán","KIR":"Kiribati","KWT":"Kuwait","LAO":"Lao, (la) República Democrática Popular","LSO":"Lesoto","LVA":"Letonia","LBN":"Líbano","LBR":"Liberia","LBY":"Libia","LIE":"Liechtenstein","LTU":"Lituania","LUX":"Luxemburgo","MAC":"Macao","MDG":"Madagascar","MYS":"Malasia","MWI":"Malaui","MDV":"Maldivas","MLI":"Malí","MLT":"Malta","MAR":"Marruecos","MTQ":"Martinica","MUS":"Mauricio","MRT":"Mauritania","MYT":"Mayotte","FSM":"Micronesia (los Estados Federados de)","MDA":"Moldavia (la República de)","MCO":"Mónaco","MNG":"Mongolia","MNE":"Montenegro","MSR":"Montserrat","MOZ":"Mozambique","NAM":"Namibia","NRU":"Nauru","NPL":"Nepal","NIC":"Nicaragua","NER":"Níger (el)","NGA":"Nigeria","NIU":"Niue","NOR":"Noruega","NCL":"Nueva Caledonia","NZL":"Nueva Zelanda","OMN":"Omán","NLD":"Países Bajos (los)","PAK":"Pakistán","PLW":"Palaos","PSE":"Palestina, Estado de","PAN":"Panamá","PNG":"Papúa Nueva Guinea","PRY":"Paraguay","PER":"Perú","PYF":"Polinesia Francesa","POL":"Polonia","PRT":"Portugal","PRI":"Puerto Rico","GBR":"Reino Unido (el)","CAF":"República Centroafricana (la)","CZE":"República Checa (la)","MKD":"Macedonia (la antigua República","COG":"Congo","COD":"Congo (la República Democrática del)","DOM":"República Dominicana (la)","REU":"Reunión","RWA":"Ruanda","ROU":"Rumania","RUS":"Rusia, (la) Federación de","ESH":"Sahara Occidental","WSM":"Samoa","ASM":"Samoa Americana","BLM":"San Bartolomé","KNA":"San Cristóbal y Nieves","SMR":"San Marino","MAF":"San Martín (parte francesa)","SPM":"San Pedro y Miquelón","VCT":"San Vicente y las Granadinas","SHN":"Santa Helena, Ascensión y Tristán de","LCA":"Santa Lucía","STP":"Santo Tomé y Príncipe","SEN":"Senegal","SRB":"Serbia","SYC":"Seychelles","SLE":"Sierra leona","SGP":"Singapur","SXM":"Sint Maarten (parte holandesa)","SYR":"Siria, (la) República Árabe","SOM":"Somalia","LKA":"Sri Lanka","SWZ":"Suazilandia","ZAF":"Sudáfrica","SDN":"Sudán (el)","SSD":"Sudán del Sur","SWE":"Suecia","CHE":"Suiza","SUR":"Surinam","SJM":"Svalbard y Jan Mayen","THA":"Tailandia","TWN":"Taiwán (Provincia de China)","TZA":"Tanzania, República Unida de","TJK":"Tayikistán","IOT":"Territorio Británico del Océano Índico (el)","ATF":"Territorios Australes Franceses (los)","TLS":"Timor-Leste","TGO":"Togo","TKL":"Tokelau","TON":"Tonga","TTO":"Trinidad y Tobago","TUN":"Túnez","TKM":"Turkmenistán","TUR":"Turquía","TUV":"Tuvalu","UKR":"Ucrania","UGA":"Uganda","URY":"Uruguay","UZB":"Uzbekistán","VUT":"Vanuatu","VAT":"Santa Sede[Estado de la Ciudad del","VEN":"Venezuela, República Bolivariana de","VNM":"Viet Nam","WLF":"Wallis y Futuna","YEM":"Yemen","DJI":"Yibuti","ZMB":"Zambia","ZWE":"Zimbabue","ZZZ":"Otro"};
const ALIAS={"ESTADOS UNIDOS":"USA","EUA":"USA","EEUU":"USA","EE UU":"USA","US":"USA","UNITED STATES":"USA","CANADA":"CAN","ESPANA":"ESP","IRLANDA":"IRL","ALEMANIA":"DEU","CHINA":"CHN","JAPON":"JPN","REINO UNIDO":"GBR","HOLANDA":"NLD","PAISES BAJOS":"NLD","SINGAPUR":"SGP","LUXEMBURGO":"LUX","FRANCIA":"FRA","ITALIA":"ITA","BRASIL":"BRA","COLOMBIA":"COL","CHILE":"CHL","ARGENTINA":"ARG","INDIA":"IND","COREA DEL SUR":"KOR","SUIZA":"CHE"};
const MEX=new Set(["MEX","MEXICO","MX"]);

const OPS_NAC=[["85","85 Otros"],["02","02 Enajenación de bienes"],["03","03 Servicios profesionales"],["06","06 Uso o goce temporal de bienes"],["08","08 Importación por transferencia virtual"]];
const OPS_EXT=[["03","03 Servicios profesionales"],["02","02 Enajenación de bienes"],["07","07 Importación de bienes o servicios"]];
// Layout anterior (declaraciones del ejercicio 2024 y anteriores): catálogos más cortos
const OPS_NAC_ANT=[["85","85 Otros"],["03","03 Servicios profesionales"],["06","06 Uso o goce temporal de bienes"]];
const OPS_EXT_ANT=[["03","03 Servicios profesionales"],["85","85 Otros"]];
function anterior(){ return $("optLayout").value==="anterior"; }
function opsNac(){ return anterior()?OPS_NAC_ANT:OPS_NAC; }
function opsExt(){ return anterior()?OPS_EXT_ANT:OPS_EXT; }
function opField(){ return anterior()?"opa":"op"; } // el tipo de operación se recuerda por separado para cada layout
function nCampos(){ return anterior()?23:54; }
function destinos(){ return anterior()?[["int","Importación de bienes y servicios (campo 16)"],["adu","Importación de bienes tangibles por aduana (campo 16)"],["nac","Actos pagados en territorio nacional (campo 8)"]]:DESTINOS; }
const DESTINOS=[["int","Importación de intangibles y servicios (campos 16 y 26)"],["adu","Importación por aduana de bienes tangibles (campos 14 y 24)"],["nac","Actos pagados en territorio nacional (campos 12 y 22)"]];

const FIELDS=[
  {k:"rfc",label:"RFC del proveedor",req:true},
  {k:"nombre",label:"Nombre o razón social"},
  {k:"tipo",label:"Tipo de comprobante"},
  {k:"estatus",label:"Estatus"},
  {k:"fecha",label:"Fecha de emisión"},
  {k:"pais",label:"País"},
  {k:"idf",label:"ID fiscal (extranjeros)"},
  {k:"moneda",label:"Moneda"},
  {k:"tc",label:"Tipo de cambio"},
  {k:"subtotal",label:"Subtotal"},
  {k:"descuento",label:"Descuento"},
  {k:"i16",label:"IVA 16%",campo:"22 · base 12"},
  {k:"i8n",label:"IVA 8% frontera norte",campo:"18 · base 8"},
  {k:"i8s",label:"IVA 8% frontera sur",campo:"20 · base 10"},
  {k:"ret",label:"IVA retenido",campo:"48"},
  {k:"bex",label:"Exento",campo:"50 / 49"},
  {k:"b0",label:"Tasa 0%",campo:"51"},
  {k:"nobj",label:"No objeto de IVA",campo:"52 / 53"}
];
const AMOUNT_KEYS=["i16","i8n","i8s","ret","bex","b0","nobj"];
const ROLE_LABEL={i16:"IVA 16%",i8n:"IVA 8% norte",i8s:"IVA 8% sur",ret:"IVA retenido",bex:"Exento",b0:"Tasa 0%",nobj:"No objeto",ieps:"IEPS (para calcular exento)",base:"Base (no se usa)",info:"Tasa o factor (no se usa)"};

const state={rows:[],sheets:{},sheetName:"",hdr:0,headers:[],map:{},roles:[],iepsCols:[],isSample:true,result:null};
const STORE_KEY="diot-proveedores-v1";
// ---------- Seguridad: limpieza de texto y memoria local validada ----------
const MAX_FILE_MB=15, MAX_ROWS=40000; // 40,000 = límite de registros de la carga masiva del SAT
// Quita pipes, saltos de línea y caracteres de control: un "|" en un nombre rompería el layout de 54 campos.
function clean(v,max){ return String(v==null?"":v).normalize("NFC").replace(/[|\u0000-\u001f\u007f-\u009f\u2028\u2029]/g," ").replace(/\s+/g," ").trim().slice(0,max||300); }
const MEMO_FIELDS={op:2,opa:2,dest:3,idf:40,nom:300,pais:3,jur:300};
function loadMemo(){
  const out=Object.create(null);
  try{
    const raw=JSON.parse(localStorage.getItem(STORE_KEY)||"{}");
    if(raw&&typeof raw==="object"&&!Array.isArray(raw)) Object.keys(raw).slice(0,2000).forEach(k=>{
      if(typeof k!=="string"||k.length>400||k==="__proto__"||k==="constructor"||k==="prototype") return;
      const v=raw[k]; if(!v||typeof v!=="object") return;
      const o=Object.create(null); for(const f in MEMO_FIELDS){ if(typeof v[f]==="string") o[f]=clean(v[f],MEMO_FIELDS[f]); }
      out[k]=o;
    });
  }catch(e){}
  return out;
}
let memo=loadMemo();
function recordar(){ return $("optRecordar").checked; }
function setMemo(k,obj){ if(k==="__proto__"||k==="constructor"||k==="prototype") return; const o=memo[k]||Object.create(null); for(const f in MEMO_FIELDS){ if(f in obj) o[f]=clean(obj[f],MEMO_FIELDS[f]); } memo[k]=o; saveMemo(); }
function saveMemo(){ try{ if(recordar()) localStorage.setItem(STORE_KEY,JSON.stringify(memo)); else localStorage.removeItem(STORE_KEY); }catch(e){} }
try{ if(localStorage.getItem("diot-recordar")==="0") $("optRecordar").checked=false; }catch(e){}

function norm(s){return String(s==null?"":s).normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/\s+/g," ").trim();}
const RFC_MX=/^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;

// ---------- Clasificación de columnas ----------
function classify(h){
  const t=norm(h); if(!t) return null;
  const iva=/\bIVA\b/.test(t);
  const zero=/TASA 0|TASA CERO|BASE 0|(^|[^0-9.])0(\.0+)? ?%/.test(t);
  if(/NO OBJETO/.test(t)) return "nobj";
  if(/\bIEPS\b/.test(t)) return /RETEN/.test(t)?null:"ieps";
  if(iva){
    if(/RETEN/.test(t)) return "ret";
    if(/EXENT/.test(t)) return "bex";
    if(zero) return "b0";
    if(/\bBASE\b/.test(t)) return "base";
    if(/\bTASA\b|FACTOR|\bCUOTA\b/.test(t)&&!/IMPORTE|MONTO/.test(t)) return "info";
    if(/SUR/.test(t)) return "i8s";
    if(/NORTE|FRONTER/.test(t)) return "i8n";
    if(!/16/.test(t)&&(/(^|[^0-9.])8(\.0+)? ?%?($|[^0-9])/.test(t)||/0?\.08/.test(t))) return "i8n";
    return "i16";
  }
  if(/EXENT/.test(t)) return "bex";
  if(zero) return "b0";
  return null;
}
function rateScore(h,role){const t=norm(h); if(role==="i16") return (/16/.test(t)?3:0)+(/TRASLAD/.test(t)?1:0)-(/TOTAL/.test(t)?1:0); if(role==="i8n"||role==="i8s") return /8/.test(t)?2:0; return 0;}
function detect(headers){
  const map={}; FIELDS.forEach(f=>map[f.k]=-1);
  const N=headers.map(norm), find=p=>N.findIndex(p);
  map.rfc=find(t=>/RFC/.test(t)&&/EMISOR|PROVEEDOR/.test(t));
  if(map.rfc<0) map.rfc=find(t=>/RFC/.test(t)&&!/RECEPTOR/.test(t));
  if(map.rfc<0) map.rfc=find(t=>/ETIQUETA/.test(t));
  map.nombre=find(t=>/(NOMBRE|RAZON)/.test(t)&&/(EMISOR|PROVEEDOR)/.test(t));
  if(map.nombre<0) map.nombre=find(t=>/(NOMBRE|RAZON SOCIAL)/.test(t)&&!/RECEPTOR|EXT/.test(t));
  map.tipo=find(t=>/TIPO (DE )?COMPROBANTE|EFECTO/.test(t)); if(map.tipo<0) map.tipo=find(t=>t==="TIPO");
  map.estatus=find(t=>/ESTATUS|^ESTADO( SAT| CFDI)?$|^STATUS/.test(t));
  map.fecha=find(t=>/FECHA/.test(t)&&/EMISION/.test(t)); if(map.fecha<0) map.fecha=find(t=>/^FECHA/.test(t));
  map.pais=find(t=>/PAIS|RESIDENCIA FISCAL/.test(t));
  map.idf=find(t=>/ID FISCAL|NUM ?REG ?ID|NUMREGIDTRIB|TAX ID/.test(t));
  map.moneda=find(t=>/^MONEDA/.test(t));
  map.tc=find(t=>/TIPO (DE )?CAMBIO/.test(t));
  map.subtotal=find(t=>/^SUB ?TOTAL/.test(t));
  map.descuento=find(t=>/^DESCUENTO/.test(t));
  const roles=[]; headers.forEach((h,i)=>{const r=classify(h); if(r) roles.push({i,h:String(h),role:r});});
  AMOUNT_KEYS.forEach(k=>{const c=roles.filter(r=>r.role===k); if(c.length){c.sort((a,b)=>rateScore(b.h,k)-rateScore(a.h,k)); map[k]=c[0].i;}});
  return {map,roles,ieps:roles.filter(r=>r.role==="ieps").map(r=>r.i)};
}

// ---------- Números ----------
function toNum(v){ if(v==null||v==="") return 0; if(typeof v==="number") return isFinite(v)?v:0;
  let s=String(v).trim().replace(/[$,\s]/g,""); if(/^\(.*\)$/.test(s)) s="-"+s.slice(1,-1); const n=Number(s); return isFinite(n)?n:0; }
function roundSAT(x){const a=Math.abs(Number(x.toFixed(6))); return Math.sign(x)*Math.floor(a+0.5);}
const base16=iva=>iva>0?Math.floor(iva*100/16+0.5):0;
const base8=iva=>iva>0?Math.floor(iva*12.5+0.5):0;
const fmt=new Intl.NumberFormat("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2});
const fmt0=new Intl.NumberFormat("es-MX",{maximumFractionDigits:0});
function cell(v){ if(v==null) return ""; if(v instanceof Date) return v.toISOString().slice(0,10); if(typeof v==="number"&&Number.isInteger(v)) return String(v); return String(v).trim(); }
function paisCode(v){ const p=norm(v); if(!p) return ""; if(MEX.has(p)) return "MEX"; if(PAISES_SAT[p]) return p; if(ALIAS[p]) return ALIAS[p];
  for(const c in PAISES_SAT){ if(norm(PAISES_SAT[c]).replace(/\s*\(.*\)/,"")===p) return c; } return "?"; }

function guessHeaderRow(rows){ let best=0,bs=-1;
  for(let r=0;r<Math.min(rows.length,25);r++){ const row=rows[r]||[]; const texts=row.filter(v=>typeof v==="string"&&v.trim()).length; const n=row.map(norm).join("|");
    const s=texts+(/RFC|ETIQUETA/.test(n)?20:0)+(/\bIVA\b/.test(n)?5:0); if(s>bs){bs=s;best=r;} } return best; }

// ---------- Construcción ----------
function build(){
  const m=state.map, rows=state.rows, hdr=state.hdr;
  const opt={cancel:$("optCancel").checked,egreso:$("optEgreso").value,otros:$("optOtros").checked,bloque:$("optBloque").checked,exento:$("optExento").checked,tc:$("optTC").checked,manif:$("optManif").value};
  if(m.rfc<0) return {error:"No encontré la columna del RFC del proveedor. Asígnala en el paso 2."};
  const ex={cancel:0,egreso:0,otros:0}; let leidas=0, convertidas=0;
  const despues=[]; let firstRow=null,lastRow=null,cutRow=null;
  const groups=new Map(), months={};
  for(let r=hdr+1;r<rows.length;r++){
    const row=rows[r]||[];
    const rfc=cell(row[m.rfc]).toUpperCase();
    const nombre=m.nombre>=0?cell(row[m.nombre]):"";
    if(!rfc||/^TOTAL/.test(norm(rfc))){
      if(opt.bloque&&leidas>0){ cutRow=r+1;
        for(let q=r+1;q<rows.length;q++){const rr=rows[q]||[]; const x=cell(rr[m.rfc]).toUpperCase(); if(RFC_MX.test(x)) despues.push({fila:q+1,row:rr,rfc:x});}
        break; }
      continue;
    }
    leidas++; if(firstRow==null) firstRow=r+1; lastRow=r+1;
    if(m.estatus>=0&&opt.cancel&&/CANCEL/.test(norm(row[m.estatus]))){ex.cancel++;continue;}
    let egreso=false;
    if(m.tipo>=0){ const t=norm(row[m.tipo]);
      if(/^E/.test(t)){ if(opt.egreso==="excluir"){ex.egreso++;continue;} egreso=true; }
      else if(opt.otros&&/^(P|N|T)\b|^(PAGO|NOMINA|TRASLADO)/.test(t)){ex.otros++;continue;} }
    // Mes
    if(m.fecha>=0){ let d=row[m.fecha], key=null;
      if(typeof d==="number"&&d>20000&&d<80000) d=new Date(Math.round((d-25569)*864e5)+43200000);
      if(d instanceof Date) key=String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0");
      else { const mm=String(d||"").match(/(\d{4})-(\d{2})|(\d{2})\/(\d{2})\/(\d{4})/); if(mm) key=mm[1]?mm[1].slice(2)+mm[2]:mm[5].slice(2)+mm[4]; }
      if(key) months[key]=(months[key]||0)+1; }
    // Moneda
    let factor=1;
    if(opt.tc&&m.moneda>=0){ const mon=norm(row[m.moneda]); if(mon&&!/^(MXN|XXX|PESO)/.test(mon)){ const tc=m.tc>=0?toNum(row[m.tc]):0; if(tc>0&&tc!==1){factor=tc;convertidas++;} } }
    // Clasificación del tercero
    const pais=m.pais>=0?paisCode(row[m.pais]):"";
    let tt="04";
    if(rfc==="XAXX010101000") tt="15";
    else if(rfc==="XEXX010101000"||!RFC_MX.test(rfc)||(pais&&pais!=="MEX")) tt="05";
    const key=tt==="05"?"EXT|"+(rfc!=="XEXX010101000"&&!RFC_MX.test(rfc)?rfc:norm(nombre)||rfc):rfc;
    let g=groups.get(key);
    if(!g){ g={key,rfc,tt,nombre,pais,idf:"",n:0,s:{},d:{}}; AMOUNT_KEYS.forEach(k=>{g.s[k]=0;g.d[k]=0;}); groups.set(key,g); }
    g.n++; if(!g.nombre) g.nombre=nombre; if(!g.pais) g.pais=pais;
    if(!g.idf){ if(m.idf>=0) g.idf=cell(row[m.idf]); if(!g.idf&&tt==="05"&&rfc!=="XEXX010101000"&&!RFC_MX.test(rfc)) g.idf=rfc; }
    const v={}; AMOUNT_KEYS.forEach(k=>v[k]=m[k]>=0?Math.abs(toNum(row[m[k]]))*factor:0);
    if(opt.exento&&m.subtotal>=0){
      const sub=Math.abs(toNum(row[m.subtotal]))*factor, des=m.descuento>=0?Math.abs(toNum(row[m.descuento]))*factor:0;
      let ieps=0; state.iepsCols.forEach(c=>ieps+=Math.abs(toNum(row[c]))*factor);
      const dif=sub-des-v.i16/0.16-v.i8n/0.08-v.i8s/0.08-v.b0-v.nobj-v.bex-ieps;
      if(dif>=1) v.bex+=dif;
    }
    const tgt=egreso&&opt.egreso==="dev"?g.d:g.s;
    AMOUNT_KEYS.forEach(k=>{ tgt[k]+=(egreso&&opt.egreso==="restar")?-v[k]:v[k]; });
  }
  const list=[...groups.values()].sort((a,b)=>a.tt.localeCompare(b.tt)||a.rfc.localeCompare(b.rfc)||a.nombre.localeCompare(b.nombre));
  const lines=[]; let pendientes=0;
  list.forEach(g=>{
    const mm=memo[g.key]||{};
    g.flags=[];
    const mop=mm[opField()];
    if(g.tt==="15"){ g.op="87"; }
    else if(g.tt==="04"){ g.op=mop&&opsNac().some(o=>o[0]===mop)?mop:"85"; if(!RFC_MX.test(g.rfc)) g.flags.push(["bad","RFC inválido"]); }
    else {
      g.op=mop&&opsExt().some(o=>o[0]===mop)?mop:"";
      g.extNom=(mm.nom!=null?mm.nom:g.nombre).slice(0,300);
      g.extIdf=(mm.idf!=null?mm.idf:g.idf).slice(0,40);
      g.extPais=(mm.pais&&PAISES_SAT[mm.pais]?mm.pais:"")||(g.pais&&g.pais!=="?"&&g.pais!=="MEX"?g.pais:"");
      g.extJur=mm.jur||"";
      g.dest=mm.dest||(g.op==="02"?"adu":"int");
      g.completo=!!(g.op&&g.extNom&&g.extIdf&&g.extPais&&(g.extPais!=="ZZZ"||g.extJur));
      if(!g.completo){ pendientes++; g.flags.push(["bad","Faltan datos de extranjero"]); }
    }
    const r={}; AMOUNT_KEYS.forEach(k=>{ r[k]=roundSAT(g.s[k]); r["d"+k]=roundSAT(g.d[k]); });
    if(AMOUNT_KEYS.some(k=>r[k]<0)) g.flags.push(["bad","Saldo negativo: revisar"]);
    g.r=r;
    const A=new Array(nCampos()).fill("");
    const set=(campo,val)=>{ if(val>0) A[campo-1]=String(val); };
    A[0]=g.tt; A[1]=g.op||"";
    if(g.tt==="05"){ A[2]=RFC_MX.test(g.rfc)&&g.rfc!=="XEXX010101000"?g.rfc:""; A[3]=clean(g.extIdf,40); A[4]=clean(g.extNom,300); A[5]=/^[A-Z]{3}$/.test(g.extPais)?g.extPais:""; A[6]=g.extPais==="ZZZ"?clean(g.extJur,300):""; }
    else A[2]=clean(g.rfc,13);
    const dest=g.tt==="05"?g.dest:"nac";
    if(anterior()){
      // ---- Layout anterior: 23 campos (ejercicio 2024 y anteriores) ----
      // 8/9 actos 16% e IVA no acreditable; 10/11 sin uso; 12/13 frontera norte; 14/15 frontera sur;
      // 16/17 importación 16% (sólo extranjeros); 18 importación exenta; 19 exentos; 20 tasa 0%;
      // 21 no objeto; 22 IVA retenido; 23 IVA de devoluciones, descuentos y bonificaciones.
      // Todo el IVA se considera acreditable, por eso los campos de IVA no acreditable van vacíos.
      const imp=g.tt==="05"&&dest!=="nac";
      set(imp?16:8,base16(r.i16));
      set(12,base8(r.i8n)); set(14,base8(r.i8s));
      set(imp?18:19,r.bex); set(20,r.b0); set(21,r.nobj); set(22,r.ret);
      set(23,r.di16+r.di8n+r.di8s);
      if(A.slice(7).every(x=>x==="")) g.flags.push(["warn","Sin importes"]);
      g.campos=A; lines.push(A.join("|")); return;
    }
    // IVA neto (si las devoluciones se reportan aparte, el IVA acreditable es neto de ellas)
    const iva16=Math.max(0,r.i16-r.di16), iva8n=Math.max(0,r.i8n-r.di8n), iva8s=Math.max(0,r.i8s-r.di8s);
    const B={nac:[12,13,22],adu:[14,15,24],int:[16,17,26]}[dest];
    set(8,base8(r.i8n)); set(9,base8(r.di8n)); set(18,iva8n);
    set(10,base8(r.i8s)); set(11,base8(r.di8s)); set(20,iva8s);
    set(B[0],base16(r.i16)); set(B[1],base16(r.di16)); set(B[2],iva16);
    set(48,Math.max(0,r.ret-r.dret));
    set(dest==="nac"?50:49,Math.max(0,r.bex-r.dbex));
    set(51,Math.max(0,r.b0-r.db0));
    set(g.tt==="05"?53:52,Math.max(0,r.nobj-r.dnobj));
    A[53]=opt.manif;
    if(A.slice(7,53).every(x=>x==="")) g.flags.push(["warn","Sin importes"]);
    g.campos=A;
    lines.push(A.join("|"));
  });
  let yymm=null,max=0; for(const k in months){ if(months[k]>max){max=months[k];yymm=k;} }
  return {list,lines,ex,leidas,yymm,despues,firstRow,lastRow,cutRow,pendientes,convertidas,layout:$("optLayout").value};
}

// ---------- Render ----------
function el(tag,cls,text){const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e;}
function colName(i){return XLSX.utils.encode_col(i);}
function renderMap(){
  const box=$("map"); box.textContent="";
  FIELDS.forEach(f=>{
    const w=el("label","f"), s=el("span"); s.appendChild(el("b",null,f.label+(f.req?" *":"")));
    if(f.campo){ s.appendChild(document.createTextNode(" ")); s.appendChild(el("i",null,"campo "+f.campo)); }
    w.appendChild(s);
    const sel=el("select"); sel.id="map_"+f.k; sel.appendChild(new Option("— No usar —","-1"));
    state.headers.forEach((h,i)=>sel.appendChild(new Option(colName(i)+" · "+(h||"(sin título)"),String(i))));
    sel.value=String(state.map[f.k]);
    sel.addEventListener("change",()=>{state.map[f.k]=Number(sel.value); renderChips(); recompute();});
    w.appendChild(sel); box.appendChild(w);
  });
  renderChips();
}
function renderChips(){
  const box=$("ivaChips"); box.textContent="";
  if(!state.roles.length){ box.appendChild(el("span","sub","No encontré columnas de IVA. Revisa la fila de encabezados o asígnalas a mano.")); return; }
  state.roles.forEach(r=>{
    const used=AMOUNT_KEYS.find(k=>state.map[k]===r.i);
    const lab=used?ROLE_LABEL[used]:(r.role==="ieps"&&$("optExento").checked?ROLE_LABEL.ieps:(ROLE_LABEL[r.role]&&(r.role==="base"||r.role==="info")?ROLE_LABEL[r.role]:"sin usar"));
    const c=el("span","c"+(used||r.role==="ieps"?"":" off")); c.appendChild(el("span",null,r.h)); c.appendChild(el("b",null,"→ "+lab)); box.appendChild(c);
  });
}
function stat(k,v){const d=el("div","stat"); d.appendChild(el("div","v",v)); d.appendChild(el("div","k",k)); return d;}
function opSelect(g){
  const s=el("select"); s.setAttribute("aria-label","Tipo de operación de "+g.rfc);
  opsNac().forEach(o=>s.appendChild(new Option(o[1],o[0]))); s.value=g.op;
  s.addEventListener("change",()=>{ setMemo(g.key,{[opField()]:s.value}); recompute(); });
  return s;
}
function recompute(){
  const res=build(); state.result=res;
  const err=$("errBanner"), st=$("stats"), tb=$("pivot"), pre=$("txtPrev");
  st.textContent=""; tb.textContent="";
  if(res.error){ err.hidden=false; err.textContent=res.error; pre.textContent=""; setDl(false); $("extBanner").hidden=true; return; }
  err.hidden=true; setDl(res.lines.length>0);
  const exTot=res.ex.cancel+res.ex.egreso+res.ex.otros;
  const sum=k=>res.list.reduce((a,g)=>a+Math.max(0,g.r[k]-g.r["d"+k]),0);
  st.appendChild(stat("Facturas leídas",fmt0.format(res.leidas)));
  st.appendChild(stat("Excluidas",fmt0.format(exTot)));
  st.appendChild(stat("Proveedores",fmt0.format(res.list.length)));
  st.appendChild(stat("IVA 16% acreditable",fmt0.format(sum("i16"))));
  st.appendChild(stat("IVA 8% acreditable",fmt0.format(sum("i8n")+sum("i8s"))));
  st.appendChild(stat("No objeto",fmt0.format(sum("nobj"))));
  st.appendChild(stat("Exento",fmt0.format(sum("bex"))));

  const eb=$("extBanner");
  const nExt=res.list.filter(g=>g.tt==="05").length;
  if(nExt){ eb.hidden=false; eb.className="note "+(res.pendientes?"warn":"ok");
    $("extText").textContent=res.pendientes?(res.pendientes+" de "+nExt+" proveedores extranjeros necesitan datos antes de descargar."):(nExt+" proveedores extranjeros con datos completos.");
    $("extOpen").textContent=res.pendientes?"Completar datos":"Revisar"; } else eb.hidden=true;

  const H=[["RFC"],["Proveedor"],["Tercero"],["Operación"],["Fact.","n"],["IVA 16%","n"],["Base 16%","n"],["IVA 8%","n"],["IVA ret.","n"],["Exento","n"],["Tasa 0%","n"],["No objeto","n"],["Revisar"]];
  const thead=el("thead"), trh=el("tr"); H.forEach(h=>trh.appendChild(el("th",h[1]||null,h[0]))); thead.appendChild(trh); tb.appendChild(thead);
  const tbody=el("tbody");
  const T={n:0,i16:0,b16:0,i8:0,ret:0,bex:0,b0:0,nobj:0};
  const TT={"04":"04 Nacional","05":"05 Extranjero","15":"15 Global"};
  res.list.forEach(g=>{
    const tr=el("tr"), r=g.r;
    tr.appendChild(el("td",null,g.tt==="05"&&g.rfc==="XEXX010101000"?"XEXX010101000":g.rfc));
    const nm=el("td","nm",g.tt==="05"?(g.extNom||g.nombre):g.nombre); nm.title=nm.textContent; tr.appendChild(nm);
    const tt=el("td"); tt.appendChild(el("span","tag t"+g.tt,TT[g.tt]+(g.tt==="05"&&g.extPais?" · "+g.extPais:""))); tr.appendChild(tt);
    const op=el("td");
    if(g.tt==="04") op.appendChild(opSelect(g));
    else if(g.tt==="15") op.textContent="87 Operaciones globales";
    else { const b=el("button","btn link",g.op?(opsExt().find(o=>o[0]===g.op)||[0,g.op])[1]:"Elegir…"); b.type="button"; b.addEventListener("click",()=>openExt(g.key)); op.appendChild(b); }
    tr.appendChild(op);
    const net=k=>r[k]-r["d"+k];
    const vals=[g.n,net("i16"),base16(r.i16)-base16(r.di16),net("i8n")+net("i8s"),net("ret"),net("bex"),net("b0"),net("nobj")];
    ["n","i16","b16","i8","ret","bex","b0","nobj"].forEach((k,i)=>{T[k]+=vals[i]; tr.appendChild(el("td","n",vals[i]?fmt0.format(vals[i]):""));});
    const fl=el("td"); g.flags.forEach(f=>{fl.appendChild(el("span","tag "+f[0],f[1])); fl.appendChild(document.createTextNode(" "));}); tr.appendChild(fl);
    tbody.appendChild(tr);
  });
  const tot=el("tr","total"); tot.appendChild(el("td",null,"Total general")); for(let i=0;i<3;i++) tot.appendChild(el("td"));
  ["n","i16","b16","i8","ret","bex","b0","nobj"].forEach(k=>tot.appendChild(el("td","n",fmt0.format(T[k])))); tot.appendChild(el("td"));
  tbody.appendChild(tot); tb.appendChild(tbody);

  const bi=$("blockInfo");
  if(res.cutRow){ bi.hidden=false; bi.textContent="Facturas acreditables: filas "+res.firstRow+" a "+res.lastRow+". Fila de totales: "+res.cutRow+". Lo que está debajo no entra a la DIOT."+(res.convertidas?" "+res.convertidas+" facturas en moneda extranjera convertidas a pesos.":""); }
  else if(res.convertidas){ bi.hidden=false; bi.textContent=res.convertidas+" facturas en moneda extranjera convertidas a pesos con su tipo de cambio."; }
  else bi.hidden=true;
  const db=$("despuesBox");
  if(res.despues.length){ db.hidden=false;
    $("despuesSum").textContent=res.despues.length+" facturas después de los totales (no acreditables, no se incluyen)";
    const t=$("despuesTbl"); t.textContent=""; const h=el("tr"); ["Fila","RFC","Proveedor","Tipo","IVA 16%"].forEach((x,i)=>h.appendChild(el("th",i===0||i===4?"n":null,x)));
    const th=el("thead"); th.appendChild(h); t.appendChild(th); const b=el("tbody"), m=state.map;
    res.despues.forEach(d=>{ const tr=el("tr"); tr.appendChild(el("td","n",String(d.fila))); tr.appendChild(el("td",null,d.rfc));
      const nm=el("td","nm",m.nombre>=0?cell(d.row[m.nombre]):""); nm.title=nm.textContent; tr.appendChild(nm);
      tr.appendChild(el("td",null,m.tipo>=0?cell(d.row[m.tipo]):"")); const iv=m.i16>=0?toNum(d.row[m.i16]):0; tr.appendChild(el("td","n",iv?fmt.format(iv):"")); b.appendChild(tr); });
    t.appendChild(b);
  } else db.hidden=true;

  // Layout sugerido según el ejercicio de las facturas
  const ln=$("layoutNote"), y=res.yymm?2000+Number(res.yymm.slice(0,2)):null;
  if(y&&((y<=2024&&!anterior())||(y>=2025&&anterior()))){
    ln.hidden=false;
    $("layoutNoteText").textContent="Las facturas son del ejercicio "+y+". Para ese ejercicio el SAT pide el layout "+(y<=2024?"anterior (23 campos)":"vigente (54 campos)")+".";
    $("layoutFix").dataset.to=y<=2024?"anterior":"vigente";
  } else ln.hidden=true;
  $("layoutInfo").textContent=anterior()?"23 campos por renglón · ejercicio 2024 y anteriores":"54 campos por renglón · ejercicio 2025 en adelante";

  pre.textContent=res.lines.join("\n")||"(sin renglones)";
  const yymm=res.yymm||(d=>String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0"))(new Date());
  const on=$("outName"); if(!on.dataset.touched) on.value="DIOT_"+yymm+".txt";
}
function setDl(on){["dlTxt","dlXlsx","copyTxt"].forEach(id=>$(id).disabled=!on);}

// ---------- Cuestionario de extranjeros ----------
function openExt(focusKey){
  const res=state.result; if(!res||!res.list) return;
  const body=$("extBody"); body.textContent=""; $("extMsg").textContent="";
  res.list.filter(g=>g.tt==="05").forEach(g=>{
    const box=el("div","ext"); box.dataset.key=g.key;
    const hd=el("div","hd"); hd.appendChild(el("b",null,g.nombre||g.rfc));
    hd.appendChild(el("span","sub",g.n+" facturas · IVA 16% "+fmt0.format(g.r.i16)+(g.r.nobj?" · No objeto "+fmt0.format(g.r.nobj):""))); box.appendChild(hd);
    const fld=(label,node)=>{const l=el("label"); l.appendChild(document.createTextNode(label)); l.appendChild(node); box.appendChild(l); return node;};
    const op=el("select"); op.dataset.f=opField(); op.appendChild(new Option("Elige…","")); opsExt().forEach(o=>op.appendChild(new Option(o[1],o[0]))); op.value=g.op||"";
    fld("Tipo de operación (campo 2)",op);
    const dest=el("select"); dest.dataset.f="dest"; destinos().forEach(o=>dest.appendChild(new Option(o[1],o[0]))); dest.value=g.dest;
    op.addEventListener("change",()=>{ if(op.value==="02") dest.value="adu"; else if(op.value==="03") dest.value="int"; });
    fld("¿Dónde se reportan los importes?",dest);
    const idf=el("input"); idf.type="text"; idf.maxLength=40; idf.dataset.f="idf"; idf.value=g.extIdf||""; fld("Número de identificación fiscal (campo 4)",idf);
    const nom=el("input"); nom.type="text"; nom.maxLength=300; nom.dataset.f="nom"; nom.value=g.extNom||""; fld("Nombre del extranjero (campo 5)",nom);
    const ps=el("select"); ps.dataset.f="pais"; ps.appendChild(new Option("Elige…",""));
    Object.keys(PAISES_SAT).sort((a,b)=>PAISES_SAT[a].localeCompare(PAISES_SAT[b],"es")).forEach(c=>ps.appendChild(new Option(PAISES_SAT[c]+" ("+c+")",c)));
    ps.value=g.extPais||""; fld("País o jurisdicción de residencia fiscal (campo 6)",ps);
    const jur=el("input"); jur.type="text"; jur.maxLength=300; jur.dataset.f="jur"; jur.value=g.extJur||""; const jl=fld("Lugar de jurisdicción fiscal (campo 7, sólo si el país es Otro)",jur);
    const togg=()=>{jl.parentNode.hidden=ps.value!=="ZZZ";}; ps.addEventListener("change",togg); togg();
    body.appendChild(box);
    if(g.key===focusKey) setTimeout(()=>box.scrollIntoView({block:"nearest"}),50);
  });
  const d=$("extDlg"); if(typeof d.showModal==="function"){ if(!d.open) d.showModal(); } else d.setAttribute("open","");
}
$("extSave").addEventListener("click",()=>{
  let faltan=0;
  $("extBody").querySelectorAll(".ext").forEach(box=>{
    const k=box.dataset.key, o={};
    box.querySelectorAll("[data-f]").forEach(i=>{o[i.dataset.f]=i.value.trim(); i.classList.remove("miss");});
    [opField(),"idf","nom","pais"].forEach(f=>{ if(!o[f]){faltan++; box.querySelector('[data-f="'+f+'"]').classList.add("miss");} });
    if(o.pais==="ZZZ"&&!o.jur){faltan++; box.querySelector('[data-f="jur"]').classList.add("miss");}
    setMemo(k,o);
  });
  saveMemo(); recompute();
  if(faltan){ $("extMsg").textContent="Guardado. Aún faltan "+faltan+" datos marcados en rojo."; }
  else { const d=$("extDlg"); if(d.close) d.close(); else d.removeAttribute("open"); }
});
$("extOpen").addEventListener("click",()=>openExt(null));

// ---------- Carga ----------
function loadWorkbook(wb,name,isSample){
  state.sheets=Object.create(null);
  wb.SheetNames.slice(0,50).forEach(n=>{ const ws=wb.Sheets[n]; if(!ws) return;
    if(ws["!ref"]){ const r=XLSX.utils.decode_range(ws["!ref"]); if(r.e.r>MAX_ROWS+200) r.e.r=MAX_ROWS+200; if(r.e.c>200) r.e.c=200; ws["!ref"]=XLSX.utils.encode_range(r); }
    state.sheets[n]=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null,blankrows:true}); });
  let pick=wb.SheetNames[0],best=-1;
  wb.SheetNames.forEach(n=>{const rows=state.sheets[n]; const txt=rows.slice(0,25).map(r=>(r||[]).map(norm).join("|")).join("|"); const s=(/RFC/.test(txt)?1e6:0)+rows.length; if(s>best){best=s;pick=n;}});
  const sel=$("sheet"); sel.textContent=""; wb.SheetNames.forEach(n=>sel.appendChild(new Option(n,n))); sel.value=pick;
  state.isSample=isSample; $("sampleBanner").hidden=!isSample;
  $("fileName").textContent=isSample?"Arrastra aquí tu archivo de Excel":name;
  $("fileHint").textContent=isSample?".xlsx, .xls o .csv, una factura por renglón":"Archivo cargado. Puedes cargar otro cuando quieras.";
  $("outName").dataset.touched="";
  $("optLayout").dataset.touched="";
  useSheet(pick,null);
  // Elige el layout según el ejercicio de las facturas, salvo que el usuario ya lo haya cambiado a mano
  if(!isSample&&state.result&&state.result.yymm){ const y=2000+Number(state.result.yymm.slice(0,2)); const want=y<=2024?"anterior":"vigente";
    if($("optLayout").value!==want){ $("optLayout").value=want; syncLayoutUI(); recompute(); } }
  if(!isSample){ $("wipeMsg").hidden=true; armIdle(); }
  if(!isSample&&state.result&&state.result.pendientes) openExt(null);
}
function useSheet(name,hdrForced){
  state.sheetName=name; state.rows=state.sheets[name]||[];
  state.hdr=hdrForced!=null?hdrForced:guessHeaderRow(state.rows); $("hdrRow").value=state.hdr+1;
  state.headers=(state.rows[state.hdr]||[]).map(v=>v==null?"":String(v).trim());
  const d=detect(state.headers); state.map=d.map; state.roles=d.roles; state.iepsCols=d.ieps;
  if(state.rows.length>MAX_ROWS) fileError("La hoja tiene más de "+MAX_ROWS.toLocaleString("es-MX")+" renglones; sólo se leyeron los primeros. El SAT acepta hasta 40,000 registros por archivo.");
  $("hdrInfo").textContent=state.rows.length?(Math.max(0,state.rows.length-state.hdr-1)+" renglones debajo del encabezado"):"La hoja está vacía";
  renderMap(); recompute();
}
function fileError(t){ const b=$("errBanner"); b.hidden=false; b.textContent=t; }
function readFile(f){
  $("msg").textContent=""; $("errBanner").hidden=true;
  if(!/\.(xlsx|xlsm|xls|csv)$/i.test(f.name)) return fileError("Sólo se aceptan archivos .xlsx, .xlsm, .xls o .csv.");
  if(f.size>MAX_FILE_MB*1048576) return fileError("El archivo pesa más de "+MAX_FILE_MB+" MB. Divide el reporte o quita hojas que no uses.");
  if(f.size===0) return fileError("El archivo está vacío.");
  const rd=new FileReader();
  rd.onload=e=>{ try{
      const u=new Uint8Array(e.target.result);
      const zip=u[0]===0x50&&u[1]===0x4B, ole=u[0]===0xD0&&u[1]===0xCF&&u[2]===0x11&&u[3]===0xE0;
      const ext=f.name.split(".").pop().toLowerCase();
      if((ext==="xlsx"||ext==="xlsm")&&!zip) return fileError("El archivo no es un Excel válido aunque termine en ."+ext+". No se abrió.");
      if(ext==="xls"&&!ole&&!zip) return fileError("El archivo no es un Excel válido aunque termine en .xls. No se abrió.");
      // Sin fórmulas, macros, estilos ni vínculos: sólo se leen valores
      const wb=XLSX.read(u,{type:"array",cellDates:true,cellFormula:false,cellHTML:false,cellStyles:false,bookVBA:false,WTF:false});
      loadWorkbook(wb,clean(f.name,120),false); }
    catch(err){ $("errBanner").hidden=false; $("errBanner").textContent="No pude leer ese archivo. Ábrelo en Excel, guárdalo como .xlsx e inténtalo de nuevo. ("+err.message+")"; } };
  rd.readAsArrayBuffer(f);
}

// ---------- Ejemplo (misma estructura que el reporte RECIBIDOS GENERAL; datos inventados) ----------
function sampleWorkbook(){
  const H=["UUID","Tipo","Fecha emision","RFC emisor","Razon emisor","RFC receptor","Estado","Moneda","Tipo de cambio","Metodo pago","SubTotal","Descuento","IVA Trasladado 0%","IVA Trasladado 16%","IVA Retenido","No Objeto","IEPS Trasladado 8%","Total"];
  const d=s=>new Date(s+"T12:00:00");
  const R=[
    ["EJ-01","I - Ingreso",d("2026-10-03"),"PAP850101AB1","PAPELERIA DEL CENTRO SA DE CV","DES010101AAA","VIGENTE","MXN",1,"PUE",3437.5,0,0,550,0,0,0,3987.5],
    ["EJ-02","I - Ingreso",d("2026-10-07"),"PAP850101AB1","PAPELERIA DEL CENTRO SA DE CV","DES010101AAA","VIGENTE","MXN",1,"PUE",12500,0,0,2000,0,0,0,14500],
    ["EJ-03","I - Ingreso",d("2026-10-11"),"GAS910101AB2","GASOLINERA EJEMPLO SA","DES010101AAA","VIGENTE","MXN",1,"PUE",1003.64,0,0,155.96,0,0,28.89,1159.6],
    ["EJ-04","I - Ingreso",d("2026-10-12"),"HOGM800515KT3","MARIA HERNANDEZ OCHOA","DES010101AAA","VIGENTE","MXN",1,"PUE",10000,0,0,1600,1066.67,0,0,10533.33],
    ["EJ-05","I - Ingreso",d("2026-10-15"),"ALI010203MN4","ALIMENTOS DEL BAJIO SA DE CV","DES010101AAA","VIGENTE","MXN",1,"PUE",9800,0,7800,320,0,0,0,10120],
    ["EJ-06","I - Ingreso",d("2026-10-16"),"BAN940216EQ6","BANCO EJEMPLO SA","DES010101AAA","VIGENTE","MXN",1,"PUE",350,0,0,0,0,350,0,350],
    ["EJ-07","I - Ingreso",d("2026-10-18"),"XAXX010101000","VENTAS AL PUBLICO EN GENERAL","DES010101AAA","VIGENTE","MXN",1,"PUE",1250,0,0,200,0,0,0,1450],
    ["EJ-08","I - Ingreso",d("2026-10-20"),"XEXX010101000","CLOUD SOFTWARE LLC","DES010101AAA","VIGENTE","USD",18.5,"PUE",100,0,0,16,0,0,0,116],
    ["EJ-09","I - Ingreso",d("2026-10-22"),"XEXX010101000","DESIGN STUDIO GMBH","DES010101AAA","VIGENTE","MXN",1,"PUE",4000,0,0,0,0,4000,0,4000]
  ];
  const tot=new Array(H.length).fill(null); for(let c=10;c<H.length;c++) tot[c]=R.reduce((a,r)=>a+r[c],0);
  const res=(l,v)=>{const r=new Array(H.length).fill(null); r[10]=l; r[11]=v; return r;};
  const NO=[
    ["EJ-10","N - Nómina",d("2026-10-09"),"LTS200224SB0","EMPRESA PATRON SA","DES010101AAA","VIGENTE","MXN",1,"PUE",9261.44,1783.44,0,0,0,9261.44,0,7478],
    ["EJ-11","I - Ingreso",d("2026-10-19"),"FAR830930PD3","FARMACIA EJEMPLO SA","DES010101AAA","VIGENTE","MXN",1,"PUE",701.31,0,386.68,50.34,0,0,0,751.65]
  ];
  const aoa=[H,...R,tot,[],res("DEDUCIBLE",tot[10]-tot[11]),res("TASA 16",tot[13]/0.16),[],[],...NO];
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(aoa),"Datos Cfdis");
  // Respuestas de ejemplo para los extranjeros (sólo en la vista de ejemplo, no se guardan)
  return wb;
}

// ---------- Salidas ----------
let downloadsP=null;
function getDownloads(){ if(!downloadsP) downloadsP=(window.claude&&window.claude.use)?window.claude.use("downloads").catch(()=>null):Promise.resolve(null); return downloadsP; }
async function saveFile(filename,blob){
  const msg=$("msg"), dl=await getDownloads();
  if(dl){ try{ await dl.save({filename,data:blob}); msg.textContent="Guardado: "+filename; }
    catch(e){ msg.textContent=e&&e.code==="declined"?"Descarga cancelada.":"No se pudo guardar aquí. Usa “Copiar TXT”, pégalo en el Bloc de notas y guárdalo en UTF-8."; } return; }
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=filename; document.body.appendChild(a); a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500); msg.textContent="Descargado: "+filename;
}
function txtName(){let n=$("outName").value.replace(/[^A-Za-z0-9_.\- ]/g,"").replace(/\.{2,}/g,".").trim().slice(0,80)||"DIOT.txt"; if(!/\.txt$/i.test(n)) n+=".txt"; return n;}
function blocked(){ const r=state.result; if(r&&r.pendientes){ $("msg").textContent="Completa los datos de los proveedores extranjeros antes de descargar."; openExt(null); return true; } return false; }
$("dlTxt").addEventListener("click",()=>{ const r=state.result; if(!r||!r.lines||blocked()) return;
  saveFile(txtName(),new Blob([r.lines.join("\r\n")+"\r\n"],{type:"text/plain;charset=utf-8"})); });
$("dlXlsx").addEventListener("click",()=>{ const r=state.result; if(!r||!r.list) return;
  const H=["RFC","Proveedor","Tipo de tercero","Tipo de operación","País","Facturas","IVA 16%","IVA 8% norte","IVA 8% sur","IVA retenido","Exento","Tasa 0%","No objeto"];
  const aoa=[H,...r.list.map(g=>[g.rfc,g.tt==="05"?(g.extNom||g.nombre):g.nombre,g.tt,g.op,g.tt==="05"?g.extPais:"",g.n,g.s.i16-g.d.i16,g.s.i8n-g.d.i8n,g.s.i8s-g.d.i8s,g.s.ret-g.d.ret,g.s.bex-g.d.bex,g.s.b0-g.d.b0,g.s.nobj-g.d.nobj])];
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(aoa),"Tabla dinámica");
  const camposH=Array.from({length:nCampos()},(_,i)=>"Campo "+(i+1));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([camposH,...r.list.map(g=>g.campos)]),"Layout "+nCampos()+" campos");
  saveFile(txtName().replace(/\.txt$/i,"")+"_tabla.xlsx",new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})])); });
$("copyTxt").addEventListener("click",()=>{ const r=state.result; if(!r||!r.lines||blocked()) return; const t=r.lines.join("\r\n");
  const ok=()=>{$("msg").textContent="TXT copiado. Pégalo en el Bloc de notas y guárdalo con codificación UTF-8.";};
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok,selectPre); else selectPre(); });
function selectPre(){const s=window.getSelection(),rg=document.createRange(); rg.selectNodeContents($("txtPrev")); s.removeAllRanges(); s.addRange(rg); $("msg").textContent="Texto seleccionado: presiona Ctrl+C para copiarlo.";}

// ---------- Eventos ----------
$("pick").addEventListener("click",()=>$("file").click());
$("file").addEventListener("change",e=>{const f=e.target.files[0]; if(f) readFile(f); e.target.value="";});
const drop=$("drop");
["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("over");}));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("over");}));
drop.addEventListener("drop",e=>{const f=e.dataTransfer.files[0]; if(f) readFile(f);});
$("sampleBtn").addEventListener("click",()=>loadWorkbook(sampleWorkbook(),"",true));
$("sheet").addEventListener("change",e=>useSheet(e.target.value,null));
$("hdrRow").addEventListener("change",e=>{const v=Math.max(1,parseInt(e.target.value,10)||1); useSheet(state.sheetName,v-1);});
$("optLayout").addEventListener("change",()=>{ $("optLayout").dataset.touched="1"; syncLayoutUI(); recompute(); });
["optBloque","optCancel","optEgreso","optOtros","optExento","optTC","optManif"].forEach(id=>$(id).addEventListener("change",()=>{renderChips();recompute();}));
$("outName").addEventListener("input",e=>{e.target.dataset.touched="1";});

// ---------- Layout ----------
function syncLayoutUI(){ $("manifWrap").hidden=anterior(); }
$("layoutFix").addEventListener("click",e=>{ $("optLayout").value=e.currentTarget.dataset.to; syncLayoutUI(); recompute(); });

// ---------- Borrado de datos ----------
function wipe(motivo){
  state.rows=[]; state.sheets=Object.create(null); state.result=null; state.headers=[];
  memo=Object.create(null); try{ localStorage.removeItem(STORE_KEY); }catch(e){}
  ["txtPrev","pivot","despuesTbl","extBody","msg"].forEach(id=>$(id).textContent="");
  const d=$("extDlg"); if(d.open&&d.close) d.close();
  $("file").value="";
  loadWorkbook(sampleWorkbook(),"",true);
  const w=$("wipeMsg"); w.hidden=false; w.textContent=motivo+" Se borraron el archivo cargado, la tabla, el TXT y los datos guardados de extranjeros.";
}
$("wipeBtn").addEventListener("click",()=>wipe("Listo."));
$("optRecordar").addEventListener("change",()=>{ try{ localStorage.setItem("diot-recordar",recordar()?"1":"0"); }catch(e){} saveMemo(); });
let idleT=null;
function armIdle(){ clearTimeout(idleT); const min=Number($("optIdle").value); if(min>0&&!state.isSample) idleT=setTimeout(()=>wipe("Se borró todo por "+min+" minutos sin uso."),min*60000); }
["click","keydown","pointermove","scroll"].forEach(ev=>document.addEventListener(ev,armIdle,{passive:true}));
$("optIdle").addEventListener("change",armIdle);

if(window.XLSX) loadWorkbook(sampleWorkbook(),"",true);
else { $("errBanner").hidden=false; $("errBanner").textContent="No cargó el lector de Excel. Revisa tu conexión a internet y recarga la página."; }
})();
