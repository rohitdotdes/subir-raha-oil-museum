/* ===== All editable content lives here. Image names p1..p7 = files in /images (p1.jpg etc.) ===== */
const SECTORS = ["History & Geology","Exploration & Production","Transportation & Refining","Audio-Visual & ONGC","Outdoor Rig Exhibits"];

const EXHIBITS = [
  {id:"SROM-S1-001",s:1,title:"Digboi Well #1 Diorama",blurb:"Where India’s oil story began, in the fields of Digboi.",img:"p4",method:"360° photography",pri:"Medium"},
  {id:"SROM-S1-002",s:1,title:"Foucault Pendulum",blurb:"A quiet swing that reveals the Earth’s rotation.",img:"p5",method:"Video + technical record",pri:"Medium",
   quick:["A quiet swing. A turning planet.","The pendulum keeps its swing plane while Earth turns beneath it. Watch the floor markers to see the change."],
   tech:["A motion governed by latitude.","Earth’s rotation changes the apparent swing plane. The precession rate depends on latitude: fastest at the poles and zero at the equator."]},
  {id:"SROM-S1-003",s:1,title:"Crude Oil Samples & Hubbert Curve",blurb:"Six samples. Many origins. One finite resource.",img:"p6",method:"Sample imaging + labels",pri:"High"},
  {id:"SROM-S2-004",s:2,title:"Seismic Prospecting & ONGC Drilling Rigs",blurb:"Listen beneath the surface. Discover how oil is found.",img:"p3",method:"3D scan + AV capture",pri:"Medium"},
  {id:"SROM-S3-005",s:3,title:"Petroleum Molecules & Refining Chain",blurb:"From crude oil to the materials of everyday life.",img:"p7",method:"High-resolution imaging",pri:"Low"},
  {id:"SROM-S5-006",s:5,title:"Sucker Rod Pump & Blowout Preventers",blurb:"Meet the machines that lift oil and keep wells safe.",img:"p2",method:"3D scan + condition survey",pri:"High"}
];

const SLOTS = [
  {id:1,time:"11:30 AM",date:"FRI, 04 DEC 2026",long:"Friday, 04 Dec 2026",n:9},
  {id:2,time:"3:00 PM",date:"FRI, 04 DEC 2026",long:"Friday, 04 Dec 2026",n:10},
  {id:3,time:"11:30 AM",date:"MON, 07 DEC 2026",long:"Monday, 07 Dec 2026",n:6},
  {id:4,time:"3:00 PM",date:"MON, 07 DEC 2026",long:"Monday, 07 Dec 2026",n:6}
];
const TIERS = [{name:"Standard entry · ₹10",price:10},{name:"Guided + rig demo pass · ₹50",price:50}];
const PROFILES = ["General visitor","Student","Researcher","Senior citizen"];

const QUIZ = [
  {q:"What was Patiala House originally?",o:["A royal palace","A railway station","A research laboratory"],ok:0},
  {q:"What does the Foucault Pendulum reveal?",o:["The Earth’s rotation","The Moon’s orbit","Changes in air pressure"],ok:0},
  {q:"What does a Blowout Preventer control?",o:["Crude oil refining","Pressure at the wellhead","Underground mapping"],ok:1}
];
