import {useEffect,useMemo,useState} from 'react'
import {Activity, Zap, Factory, TrendingUp, Cpu, Map, Trophy, Settings, ShoppingCart, BatteryCharging, Thermometer, Droplets, CircleDollarSign, ChevronRight, Plus, Lock, Download, Upload, RotateCcw, Power, Gauge, Menu, X} from 'lucide-react'

type Tab='overview'|'stations'|'research'|'districts'|'market'
type Station={id:number,name:string,kind:string,level:number,base:number,rate:number,cost:number,color:string,desc:string}
const initial:Station[]=[
{id:1,name:'Угольная ТЭЦ',kind:'coal',level:1,base:1.2,rate:1.2,cost:120,color:'amber',desc:'Надёжная классика энергетики'},
{id:2,name:'Газовая турбина',kind:'gas',level:0,base:8,rate:8,cost:1800,color:'cyan',desc:'Больше мощности, меньше выбросов'},
{id:3,name:'Ветряной парк',kind:'wind',level:0,base:22,rate:22,cost:12500,color:'green',desc:'Чистая энергия от ветра'},
{id:4,name:'Солнечная станция',kind:'solar',level:0,base:55,rate:55,cost:85000,color:'amber',desc:'Панели нового поколения'},
{id:5,name:'Атомная станция',kind:'nuclear',level:0,base:260,rate:260,cost:850000,color:'purple',desc:'Колоссальная стабильная мощность'},
{id:6,name:'Термоядерный реактор',kind:'fusion',level:0,base:1800,rate:1800,cost:12000000,color:'cyan',desc:'Энергия будущего'}
]
const fmt=(n:number)=>{if(n>=1e12)return '$'+(n/1e12).toFixed(2)+'T';if(n>=1e9)return '$'+(n/1e9).toFixed(2)+'B';if(n>=1e6)return '$'+(n/1e6).toFixed(2)+'M';if(n>=1e3)return '$'+(n/1e3).toFixed(2)+'K';return '$'+n.toFixed(2)}
const load=()=>{try{return JSON.parse(localStorage.getItem('energy-tycoon-save')||'{}')}catch{return {}}}
export default function App(){
 const saved=load()
 const [cash,setCash]=useState<number>(saved.cash??250)
 const [total,setTotal]=useState<number>(saved.total??0)
 const [stations,setStations]=useState<Station[]>(saved.stations??initial)
 const [tab,setTab]=useState<Tab>('overview')
 const [heat,setHeat]=useState<number>(saved.heat??22)
 const [battery,setBattery]=useState<number>(saved.battery??38)
 const [tariff,setTariff]=useState<number>(saved.tariff??1)
 const [research,setResearch]=useState<string[]>(saved.research??[])
 const [district,setDistrict]=useState<number>(saved.district??0)
 const [notice,setNotice]=useState('Сеть работает стабильно')
 const [menu,setMenu]=useState(false)
 const [showInstall,setShowInstall]=useState(false)
 const [lastSave,setLastSave]=useState(Date.now())
 const production=useMemo(()=>stations.reduce((s,x)=>s+x.level*x.rate,0)*(1+research.length*.12),[stations,research])
 const income=production*tariff
 useEffect(()=>{const t=setInterval(()=>{setCash(c=>c+income);setTotal(v=>v+income);setHeat(h=>Math.min(100,h+(production>80?0.22:0.07)));setBattery(b=>Math.min(100,b+production*.012))},1000);return()=>clearInterval(t)},[income,production])
 useEffect(()=>{const id=setInterval(()=>{const data={cash,total,stations,heat,battery,tariff,research,district};localStorage.setItem('energy-tycoon-save',JSON.stringify(data));setLastSave(Date.now())},3000);return()=>clearInterval(id)},[cash,total,stations,heat,battery,tariff,research,district])
 const buy=(id:number)=>{const s=stations.find(x=>x.id===id)!;if(s.level===0&&cash<s.cost){setNotice('Недостаточно средств для строительства');return}const price=s.level===0?s.cost:Math.floor(s.cost*Math.pow(1.65,s.level));if(cash<price){setNotice('Не хватает средств');return}setCash(c=>c-price);setStations(a=>a.map(x=>x.id===id?{...x,level:x.level+1}:x));setNotice(`${s.name}: мощность увеличена`)}
 const researchItems=[{id:'smart',name:'Умная диспетчеризация',cost:2500,desc:'+12% к производству энергии'},{id:'cool',name:'Жидкостное охлаждение',cost:12000,desc:'Снижение нагрева сети'},{id:'grid',name:'Сверхпроводники',cost:75000,desc:'+12% к производству энергии'},{id:'ai',name:'ИИ-балансировка сети',cost:450000,desc:'+12% к производству энергии'}]
 const invest=(id:string,cost:number)=>{if(cash<cost){setNotice('Недостаточно средств');return}setCash(c=>c-cost);setResearch(a=>[...a,id]);setNotice('Исследование завершено')}
 const nav=[['overview','Обзор',Activity],['stations','Энергостанции',Factory],['research','Технологии',Cpu],['districts','Районы',Map],['market','Рынок',TrendingUp]] as const
 const saveFile=()=>{const blob=new Blob([JSON.stringify({cash,total,stations,heat,battery,tariff,research,district},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='energy-tycoon-save.json';a.click();URL.revokeObjectURL(a.href)}
 const importFile=(f:File)=>{const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(String(r.result));setCash(d.cash??250);setTotal(d.total??0);setStations(d.stations??initial);setHeat(d.heat??22);setBattery(d.battery??38);setTariff(d.tariff??1);setResearch(d.research??[]);setDistrict(d.district??0);setNotice('Сохранение загружено')}catch{setNotice('Не удалось прочитать сохранение')}};r.readAsText(f)}
 const reset=()=>{if(confirm('Точно начать новую игру? Весь прогресс будет удалён.')){setCash(250);setTotal(0);setStations(initial);setHeat(22);setBattery(38);setTariff(1);setResearch([]);setDistrict(0);localStorage.removeItem('energy-tycoon-save')}}
 return <div className="app">
 <header className="top"><div className="brand"><div className="brandIcon"><Zap size={22}/></div><div><b>ENERGY<span> TYCOON</span></b><small>POWER GRID MANAGEMENT</small></div></div><button className="iconBtn mobileMenu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><div className="topRight"><span className="live"><i/> СЕТЬ ОНЛАЙН</span><span className="saveState">АВТОСОХРАНЕНИЕ</span></div></header>
 <div className="shell">
 <aside className={menu?'side open':'side'}><div className="sideLabel">УПРАВЛЕНИЕ</div>{nav.map(([id,label,Icon])=><button key={id} className={'navItem '+(tab===id?'active':'')} onClick={()=>{setTab(id);setMenu(false)}}><Icon size={18}/><span>{label}</span>{tab===id&&<ChevronRight size={16}/>}</button>)}<div className="sideBottom"><div className="sideLabel">СИСТЕМА</div><button className="navItem" onClick={saveFile}><Download size={18}/>Экспорт сохранения</button><label className="navItem upload"><Upload size={18}/>Импорт сохранения<input type="file" accept="application/json" onChange={e=>e.target.files?.[0]&&importFile(e.target.files[0])}/></label><button className="navItem danger" onClick={reset}><RotateCcw size={18}/>Новая игра</button><div className="version">ENERGY OS v1.0.0<br/>СОХРАНЕНО ЛОКАЛЬНО</div></div></aside>
 <main className="main">
 <div className="pageHead"><div><div className="eyebrow">ГЛАВНАЯ ПАНЕЛЬ / {nav.find(x=>x[0]===tab)?.[1].toUpperCase()}</div><h1>{tab==='overview'?'Энергосистема':tab==='stations'?'Энергостанции':tab==='research'?'Технологии и разработки':tab==='districts'?'Городские районы':'Энергетический рынок'}</h1><p>Управляй генерацией. Развивай инфраструктуру. Запитай город.</p></div><div className="rank"><Trophy size={17}/><span>УРОВЕНЬ 01</span></div></div>
 <section className="stats">
 <div className="stat primary"><div className="statTop"><span>БАЛАНС КОМПАНИИ</span><CircleDollarSign size={17}/></div><strong>{fmt(cash)}</strong><small>ДОХОД {fmt(income)} / СЕК</small></div>
 <div className="stat"><div className="statTop"><span>ГЕНЕРАЦИЯ</span><Zap size={17}/></div><strong>{production.toFixed(1)} <em>МВт</em></strong><small>ОБЩАЯ МОЩНОСТЬ</small></div>
 <div className="stat"><div className="statTop"><span>НАКОПИТЕЛЬ</span><BatteryCharging size={17}/></div><strong>{battery.toFixed(0)}<em>%</em></strong><div className="meter"><i style={{width:battery+'%'}}/></div></div>
 <div className="stat"><div className="statTop"><span>ТЕМПЕРАТУРА</span><Thermometer size={17}/></div><strong>{heat.toFixed(0)}<em>°C</em></strong><div className="meter heat"><i style={{width:heat+'%'}}/></div></div>
 </section>
 {tab==='overview'&&<><div className="grid2"><section className="panel network"><div className="panelHead"><div><span className="eyebrow">LIVE MONITORING</span><h2>Схема энергосети</h2></div><span className="pill good">НОРМА</span></div><div className="networkArt"><div className="gridLines"/><div className="node n1"><Factory/><small>ГЕНЕРАЦИЯ</small><b>{production.toFixed(1)} МВт</b></div><div className="wire w1"/><div className="hub"><Zap size={28}/></div><div className="wire w2"/><div className="node n2"><Map/><small>ГОРОД</small><b>4 РАЙОНА</b></div><div className="wire w3"/><div className="node n3"><BatteryCharging/><small>РЕЗЕРВ</small><b>{battery.toFixed(0)}%</b></div></div><div className="networkFoot"><span><i className="dot amber"/> Генерация</span><span><i className="dot cyan"/> Передача</span><span><i className="dot green"/> Стабильность</span></div></section>
 <section className="panel"><div className="panelHead"><div><span className="eyebrow">OPERATIONS</span><h2>Оперативная сводка</h2></div><Activity size={18}/></div><div className="ops"><div><span>Спрос города</span><b>{(production*.78).toFixed(1)} МВт</b></div><div><span>Потери сети</span><b>4.2%</b></div><div><span>Резерв мощности</span><b className="greenText">{(production*.22).toFixed(1)} МВт</b></div><div><span>Тариф продажи</span><b>{tariff.toFixed(2)}×</b></div></div><div className="notice"><span className="noticeDot"/> {notice}</div><button className="wideBtn" onClick={()=>setTab('stations')}>УПРАВЛЯТЬ СТАНЦИЯМИ <ChevronRight size={16}/></button></section></div>
 <section className="panel quick"><div className="panelHead"><div><span className="eyebrow">ASSET OVERVIEW</span><h2>Инфраструктура</h2></div><button className="textBtn" onClick={()=>setTab('stations')}>ВСЕ СТАНЦИИ <ChevronRight size={15}/></button></div><div className="assetGrid">{stations.slice(0,4).map(s=><div className="asset" key={s.id}><div className={'assetIcon '+s.color}><Factory size={19}/></div><div><b>{s.name}</b><small>{s.level?s.level+' МОД. УРОВЕНЬ':'НЕ ПОСТРОЕНА'}</small></div><strong>{s.level?(s.level*s.rate).toFixed(1)+' МВт':'—'}</strong></div>)}</div></section></>}
 {tab==='stations'&&<section className="stationGrid">{stations.map(s=>{const price=s.level===0?s.cost:Math.floor(s.cost*Math.pow(1.65,s.level));return <div className="panel station" key={s.id}><div className={'stationIcon '+s.color}><Factory size={24}/></div><div className="stationTitle"><h2>{s.name}</h2><span className={s.level?'pill good':'pill muted'}>{s.level?'УРОВЕНЬ '+s.level:'НЕ ПОСТРОЕНА'}</span></div><p>{s.desc}</p><div className="stationStats"><span>МОЩНОСТЬ</span><b>{s.level?(s.level*s.rate).toFixed(1)+' МВт':'0 МВт'}</b></div><button className="buyBtn" onClick={()=>buy(s.id)}><Plus size={16}/>{s.level?'УЛУЧШИТЬ':'ПОСТРОИТЬ'} <b>{fmt(price)}</b></button></div>})}</section>}
 {tab==='research'&&<section className="researchGrid">{researchItems.map(r=><div className="panel research" key={r.id}><div className="researchIcon"><Cpu/></div><div><h2>{r.name}</h2><p>{r.desc}</p></div>{research.includes(r.id)?<span className="pill good">ИЗУЧЕНО</span>:<button className="buyBtn" onClick={()=>invest(r.id,r.cost)}><Lock size={14}/> ИССЛЕДОВАТЬ · {fmt(r.cost)}</button>}</div>)}</section>}
 {tab==='districts'&&<section className="panel districtPanel"><div className="panelHead"><div><span className="eyebrow">CITY INFRASTRUCTURE</span><h2>Энергопотребление районов</h2></div><Map/></div><div className="districtMap">{['Центр','Промзона','Жилой сектор','Технопарк'].map((d,i)=><button key={d} className={'district '+(district===i?'selected':'')} onClick={()=>setDistrict(i)}><div className="building">▥ ▥ ▥</div><b>{d}</b><small>{[35,28,22,15][i]}% спроса</small></button>)}</div><div className="districtDetail"><div><span className="eyebrow">ВЫБРАННЫЙ РАЙОН</span><h2>{['Центр','Промзона','Жилой сектор','Технопарк'][district]}</h2></div><div><b>{[35,28,22,15][district]}%</b><small>ДОЛЯ ПОТРЕБЛЕНИЯ</small></div></div></section>}
 {tab==='market'&&<section className="panel marketPanel"><div className="panelHead"><div><span className="eyebrow">ENERGY EXCHANGE</span><h2>Тариф продажи энергии</h2></div><TrendingUp/></div><p>Повышай тариф, чтобы зарабатывать больше. Слишком высокий тариф снижает спрос.</p><div className="tariffValue">{tariff.toFixed(2)}<small>× БАЗОВЫЙ ТАРИФ</small></div><input className="range" type="range" min="0.5" max="2.5" step="0.05" value={tariff} onChange={e=>setTariff(Number(e.target.value))}/><div className="rangeLabels"><span>0.50× · Доступно</span><span>2.50× · Премиум</span></div><div className="notice"><CircleDollarSign size={17}/> Прогноз дохода: {fmt(income)} в секунду</div></section>}
 <footer>ENERGY TYCOON <span>•</span> BUILD YOUR POWER EMPIRE <span>•</span> {new Date(lastSave).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})} — АВТОСОХРАНЕНИЕ</footer>
 </main></div>
 {showInstall&&<div className="installToast" onClick={()=>setShowInstall(false)}>Чтобы установить: Safari → Поделиться → На экран «Домой» <X size={15}/></div>}
 </div>
}
