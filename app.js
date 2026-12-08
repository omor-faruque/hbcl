// Severity: 1 deal-breaker, 2 major, 3 moderate, 4 minor
const SEV = {1:'Deal-breaker',2:'Major',3:'Moderate',4:'Minor'};
const SEV_NOTE = {1:'Can sink the purchase or cost $10,000+',2:'Expensive or risky, but you can plan for it',3:'Wear and tear you can budget for',4:'Low cost or cosmetic'};

const TOP10 = [
 {t:'Is there water in the basement or foundation damage?',w:'Ask about past flooding and insurance claims. Look for cracks, bowing walls and damp.',c:'$10,000 to $30,000+'},
 {t:'What condition is the sewer line in?',w:'Pay for the camera scope. A failed line often shows up only after you own the house.',c:'$5,000 to $15,000+'},
 {t:'What electrical panel and wiring does it have?',w:'A 60-amp or fuse panel, or knob-and-tube wiring, is the problem to look for.',c:'$10,000 to $30,000+'},
 {t:'Will an insurer cover it as it stands?',w:'Get a quote before you waive conditions and disclose the panel, wiring and pipes. No insurance can mean no mortgage.',c:'Can stop the sale'},
 {t:'Is there an old or abandoned oil tank?',w:'Ask directly and have the inspector check. Cleanup is costly and affects insurance.',c:'Often $5,000 to $20,000+'},
 {t:'What are the water service pipe and plumbing made of?',w:'Lead or galvanized pipes can mean costly replacement and health concerns.',c:'$3,000 to $15,000+'},
 {t:'How old are the roof, furnace and windows?',w:'Use their age to plan when you will replace them. Predictable, so lower than hidden problems.',c:'$5,000 to $30,000 over time'},
 {t:'Were the renovations permitted?',w:'Unpermitted basement apartments, removed walls or rewiring can mean rework and insurance trouble. Check City of Toronto records.',c:'Varies'},
 {t:'Is there asbestos, vermiculite or lead paint?',w:'Only a problem if disturbed, but it adds real cost to any renovation.',c:'Adds to reno cost'},
 {t:'Are there liens, easements or title problems?',w:'Rare, but serious. Make sure your lawyer checks title.',c:'Lawyer review'}
];

const DATA = [
 {id:'research',title:'Before you view',note:'Paperwork and research',items:[
  ['Ask the agent for the year built and what has been updated, and when',3],
  ['Ask for permits and receipts for wiring, plumbing, additions and basement work',2],
  ['Check City of Toronto building permit records for the address',3],
  ['Ask about water in the basement, insurance claims and past flooding',1],
  ['Get the PIN and have your lawyer check title for liens, easements and encroachments',2],
  ['Ask if the home is on a heritage register',4]]},
 {id:'electrical',title:'Electrical',note:'Rewiring can cost $10,000 to $30,000+',items:[
  ['Breaker panel at 100 amps or more',1,'A 60-amp or fuse panel is a red flag'],
  ['No knob-and-tube wiring in the attic or basement',1,'Ceramic knobs and cloth-wrapped wires'],
  ['No aluminum wiring',2],
  ['Grounded outlets throughout, GFCIs in kitchen and bathrooms',3],
  ['Insurer confirmed they will cover the wiring and panel',1]]},
 {id:'plumbing',title:'Plumbing',note:'Sewer repairs often run $5,000 to $15,000+',items:[
  ['Pipes are copper or PEX',2,'Galvanized or lead is a problem'],
  ['Water service pipe from the street is not lead or galvanized',2],
  ['Water pressure and drain speed tested at every sink, tub and toilet',3],
  ['Sewer camera scope done ($300 to $500)',1],
  ['Backwater valve and sump pump present',3],
  ['Water heater age checked, and owned or rental confirmed',3]]},
 {id:'foundation',title:'Basement and foundation',note:'Fixes can cost $10,000 to $30,000+',items:[
  ['No horizontal or stair-step cracks, bowing walls or uneven floors',1],
  ['No water stains, white powder on walls or musty smell',1],
  ['Exterior waterproofing checked, with date',2],
  ['Ground slopes away from the house',2],
  ['Ceiling height checked if you plan to finish or rent the basement',4],
  ['No fresh paint or drywall in one spot hiding a problem',3]]},
 {id:'heating',title:'Heating, insulation and energy',note:'Mostly wear and tear, but it adds up',items:[
  ['Furnace age and type (15 to 20 years is near end of life)',3],
  ['No old or abandoned oil tank',1,'Cleanup is costly and affects insurance'],
  ['Attic insulation depth checked, no vermiculite',2,'Vermiculite may contain asbestos'],
  ['Wall insulation checked',4],
  ['Windows checked for age, condition and drafts',4]]},
 {id:'exterior',title:'Roof and exterior',note:'',items:[
  ['Roof age and condition (curling, missing or mossy shingles)',3],
  ['Eavestroughs and downspouts drain away from the house',3],
  ['Brick and mortar are not crumbling or cracked',3],
  ['Chimney condition and lining',3],
  ['Driveway, porch and steps are not cracked or sinking',4]]},
 {id:'interior',title:'Interior and health',note:'',items:[
  ['No water stains or sagging on ceilings and walls',3],
  ['Floors do not slope, bounce or squeak excessively',3],
  ['Old floor tiles, popcorn ceilings or pipe wrap checked for asbestos',2],
  ['Lead paint assumed under old paint, with no sanding plans',2],
  ['No mold or signs of carpenter ants, mice or termites',2],
  ['No unpermitted layout changes such as a basement apartment or removed walls',2]]},
 {id:'conditions',title:'Before you waive conditions',note:'',items:[
  ['Full home inspection done, and you attended',1],
  ['Sewer scope done',1],
  ['Insurance quote in hand, with panel and wiring disclosed',1],
  ['Quotes for big repairs used to negotiate the price',3],
  ['Budget works after a repair reserve of 1% to 3% of home value per year',2]]}
];

const ONLINE = [
 {t:'Is the water service pipe lead?',sev:1,w:'Homes built before the mid-1950s may have a lead water service pipe, so a 1950 house probably does.',
  how:'Ask the city to check its records by submitting a 311 service request for the address (it can take up to 30 business days, so start early). The owner can also have a plumber look at the pipe where it enters the basement. Homeowners can get free lead water testing from the city.',
  links:[['Toronto lead in drinking water','https://www.toronto.ca/services-payments/water-environment/tap-water-in-toronto/lead-drinking-water/']]},
 {t:'Is watermain work planned on the street?',sev:2,w:'The city replaces its side of lead pipes during scheduled street work. You pay for the private side.',
  how:'Read how the replacement program works and ask 311 whether work is planned on this street. If the city is replacing its side, replacing yours at the same time is recommended.',
  links:[['Water service replacement program','https://www.toronto.ca/services-payments/water-environment/tap-water-in-toronto/lead-drinking-water/capital-water-service-replacement-program/']]},
 {t:'What permits were issued for this address?',sev:2,w:'Confirms renovations were permitted and shows what was done and when.',
  how:'Permits from 2000 on are in the city\u2019s open data as downloadable files (active and cleared). Search the file for the street address. For older permits, contact Toronto Building Customer Service. For the former City of Toronto, permit stubs for 1927 to 1970 are held at the City Archives and viewed in person. The Application Information Centre only shows planning and Committee of Adjustment applications, and closed ones may be missing.',
  links:[['Toronto Open Data','https://open.toronto.ca/'],['Application Information Centre','https://www.toronto.ca/city-government/planning-development/application-information-centre/']]},
 {t:'What do past listings and sale records show?',sev:3,w:'Old photos can show earlier renovations, kitchen and basement condition, and past sale prices.',
  how:'Search the exact address on Realtor.ca and HouseSigma and look at sold history. Also search the address on Google for older listing photos. Compare old and new photos for fresh paint covering damage or unpermitted changes.',
  links:[['Realtor.ca','https://www.realtor.ca/'],['HouseSigma','https://housesigma.com/']]},
 {t:'What do old street and satellite images show?',sev:3,w:'Gives rough dates for the roof, additions, driveway and trees near the sewer line.',
  how:'In Google Maps, open Street View and use the time control to step back through past years. In Google Earth, use the historical imagery slider to see when the roof, additions or exterior changed.',
  links:[['Google Maps','https://www.google.com/maps'],['Google Earth','https://earth.google.com/web/']]},
 {t:'Is it on the Heritage Register?',sev:4,w:'Heritage listing can limit renovations and add approval steps.',
  how:'Go to toronto.ca and search for \u201cHeritage Register\u201d, then search the address. Also check the Toronto Maps layers for the property.',
  links:[['City of Toronto','https://www.toronto.ca/'],['Toronto Maps','https://map.toronto.ca/']]},
 {t:'What are the lot size, zoning and tax details?',sev:4,w:'Useful for future additions or a basement suite. The lot and zoning limit what you can build.',
  how:'Use Toronto Maps to view the parcel and its zoning. MPAC shows assessment details, but year built is usually only visible to the owner.',
  links:[['Toronto Maps','https://map.toronto.ca/'],['MPAC','https://www.mpac.ca/']]}
];

const HBP = [
 'You are buying or building a qualifying home in Canada and are a Canadian resident',
 'First-time buyer test: in the last 4 years, you did not live in a home you or your spouse or partner owned (confirm the exact wording with CRA)',
 'You have a written agreement to buy or build the home',
 'You plan to live in it as your main home within one year of buying',
 'Total HBP withdrawals are $60,000 or less per person',
 'Withdraw before you close, or within 30 days after you acquire the home',
 'Fill out Form T1036 and give it to your RRSP provider (ask how long they take to process it)',
 'You will repay 1/15 of the amount each year over 15 years, or the missed amount is added to your income'
];

const BROKER = [
 {id:'b0',title:'Prepayment and lump sums',note:'How fast you can pay the mortgage down',items:[
  ['What is the annual lump-sum limit?','Typically 10 to 20% of the original principal per year, so about $40,000 to $80,000 on a $400k mortgage. Anything within that limit is free.'],
  ['When can I make the payment?','Some lenders allow lump sums on any date, others only on the anniversary date.'],
  ['What is the penalty above the limit?','For a variable rate it is usually three months\u2019 interest on the excess. As a rough example, $100,000 at about 3.4% is around $850. Confirm how your lender calculates it, because some charge on the whole amount prepaid.'],
  ['Can I pay down any amount at renewal with no penalty?','At the end of your term, you can usually pay down any amount with no penalty.'],
  ['Can I raise my regular payments, and by how much?','Many lenders let you increase payments by a set percentage. Ask the limit and how often you can change it.']]},
 {id:'b1',title:'Rate and product',note:'What you are signing up for',items:[
  ['Fixed or variable, and what is the rate on each?','Ask for the actual rate, not just the posted rate, and whether it is the best rate you qualify for.'],
  ['How long is the rate hold?','Ask how many days the quoted rate is guaranteed while you shop for a house.'],
  ['How is the penalty calculated on a fixed rate?','Fixed penalties are often the greater of three months\u2019 interest or the interest rate differential. Ask for an example in dollars.'],
  ['What term and amortization are available to me?','Ask what amortization a first-time buyer can get, and how it changes the payment.'],
  ['Can I port or transfer the mortgage if I move or sell?','Ask what it costs and what the conditions are.']]},
 {id:'b2',title:'Down payment and your RRSP',note:'Using the Home Buyers\u2019 Plan',items:[
  ['Does the lender accept RRSP Home Buyers\u2019 Plan funds as my down payment?','Ask what proof they need and how far before closing the funds must be in your account.'],
  ['How long does the RRSP withdrawal take to arrive?','Ask your RRSP provider too, since they must complete Form T1036.'],
  ['What is the minimum down payment, and what does mortgage default insurance cost?','Ask for the premium in dollars and whether it is added to the mortgage.']]},
 {id:'b3',title:'Fees and closing costs',note:'The money on top of the price',items:[
  ['Which fees apply: appraisal, legal, title insurance, lender or broker fees?','Ask for the full list in writing with amounts.'],
  ['What land transfer tax rebates apply to a first-time buyer?','Ask about both the Ontario and Toronto land transfer taxes.'],
  ['Are there cashback offers, and what are the strings attached?','Cashback often comes with a higher rate or a larger penalty.']]},
 {id:'b4',title:'Buying an older home',note:'Matters for a 1950 house',items:[
  ['Will the lender finance an older home that needs work?','Ask about conditions based on the inspection or appraisal.'],
  ['Is there a purchase-plus-improvements mortgage?','This can roll repair costs into the mortgage. Ask how it works and what it costs.'],
  ['What if insurance is refused because of the wiring or panel?','Ask whether that can stop the mortgage and what the lender requires as proof of insurance.']]},
 {id:'b5',title:'Approval and paperwork',note:'Avoid surprises',items:[
  ['Is this a pre-approval or a full approval, and how long does it last?','Ask what could change it between now and closing.'],
  ['What documents do you need from me?','Ask for the whole list up front, including proof of down payment.'],
  ['What rate was I qualified at?','Ask how much room you have if rates change before closing.']]}
];

// flatten
const ITEMS = [];
ONLINE.forEach((o,i)=>o.k='o:'+i);
DATA.forEach(s => s.items.forEach((it,i) => ITEMS.push({k:s.id+':'+i,t:it[0],sev:it[1],flag:it[2]||'',sec:s.title,sid:s.id})));

const TABS = [{id:'top',label:'Top 10 questions'},{id:'sev',label:'By severity'},{id:'area',label:'By area'},{id:'flagged',label:'Flagged / Notes'}];
const TOOL_TABS = [{id:'rrsp',label:'Down Payment & Tax Shelter Tracker'},{id:'budget',label:'Monthly Budget Calculator'},{id:'closing',label:'Closing Costs Estimator'},{id:'gta',label:'East GTA Affordability Model'},{id:'parcel',label:'Parcel Register Guide'}];
const VIEWS = [...TABS,...TOOL_TABS,{id:'broker'},{id:'affordability'}];
const INTRO = {
 top:'The ten questions that matter most, from most to least serious. Settle the first four before anything cosmetic.',
 sev:'Every checklist item, grouped from deal-breakers down to minor.',
 area:'Every checklist item, grouped by area of the house.',
 flagged:'Your flagged checklist items and items with notes.',
 online:'Things you can confirm for free from your couch, with where to look. Ordered from most to least serious.',
 rrsp:'Counts the days since your RRSP contribution so you know when you can withdraw under the Home Buyers\u2019 Plan.',
 broker:'Questions to ask your mortgage broker. Tick each one when asked and write down the answer.',
 budget:'Your essential monthly baseline for a family of three, with no daycare or car loan.',
 closing:'Plan for the costs due when you buy. Estimates are in Canadian dollars.',
 gta:'Explore how incomes, housing costs and mortgage rates affect affordability.',
 parcel:'An Ontario buyer\u2019s guide to checking the land registry.',
 affordability:'Estimate purchase prices at different housing budgets with an adjustable down payment.'};

const $ = (s,el=document)=>el.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function tween(el,to,format,dur=700){
  cancelAnimationFrame(el._raf);
  const from=el._cur??0;
  if(RM.matches||from===to){el._cur=to;el.textContent=format(to);return;}
  const t0=performance.now();
  el.textContent=format(from);
  const step=now=>{
    const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3);
    el._cur=Math.round(from+(to-from)*e);el.textContent=format(el._cur);
    if(p<1)el._raf=requestAnimationFrame(step);
  };
  el._raf=requestAnimationFrame(step);
}
const FX=(()=>{
  let cv,ctx,parts=[],raf=0;
  const size=()=>{const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);};
  const ensure=()=>{if(cv)return;cv=document.createElement('canvas');cv.className='fx';cv.setAttribute('aria-hidden','true');document.body.append(cv);ctx=cv.getContext('2d');size();addEventListener('resize',size);};
  const colors=()=>{const cs=getComputedStyle(document.documentElement);return ['--fg','--accent','--mid','--accent'].map(v=>cs.getPropertyValue(v).trim());};
  const loop=()=>{
    ctx.clearRect(0,0,innerWidth,innerHeight);
    parts=parts.filter(p=>p.life>0);
    for(const p of parts){
      p.vx*=p.drag;p.vy=p.vy*p.drag+p.g;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life--;
      ctx.save();ctx.globalAlpha=Math.min(1,p.life/25);ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.scale(1,Math.cos(p.r*1.7));
      ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();
    }
    raf=parts.length?requestAnimationFrame(loop):0;
  };
  const start=()=>{if(!raf)raf=requestAnimationFrame(loop);};
  return {
    burst(x,y,{n=70,power=10,size=1,life=90}={}){
      if(RM.matches)return;ensure();const c=colors();
      for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=power*(.3+Math.random()*.7);
        parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-power*.35,g:.25,drag:.96,r:Math.random()*6,vr:(Math.random()-.5)*.4,w:(4+Math.random()*5)*size,h:(6+Math.random()*7)*size,c:c[i%c.length],life:life*(.6+Math.random()*.6)});}
      start();
    },
    rain(n=180){
      if(RM.matches)return;ensure();const c=colors();
      for(let i=0;i<n;i++)parts.push({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.6,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.05,drag:.995,r:Math.random()*6,vr:(Math.random()-.5)*.3,w:5+Math.random()*6,h:8+Math.random()*8,c:c[i%c.length],life:260+Math.random()*80});
      start();
    }
  };
})();
let toastTimer;
function toast(msg){
  const t=$('#toast');t.textContent=msg;t.classList.remove('show');void t.offsetWidth;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800);
}
function replay(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
function animateView(){
  const v=$('#view');
  replay($('#intro'),'rise');
  requestAnimationFrame(()=>requestAnimationFrame(()=>v.querySelectorAll('[data-w]').forEach(i=>{i.style.width=i.dataset.w+'%';})));
  if(RM.matches)return;
  v.querySelectorAll(':scope > :not(ol,ul), :scope > ol > li, :scope > ul > li, :scope > section > *').forEach((el,i)=>{el.style.setProperty('--i',Math.min(i,16));el.classList.add('rise');});
  const rl=$('#rrLeft');if(rl){rl._cur=90;tween(rl,Number(rl.dataset.to),String,1100);}
}
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{toast('Could not read saved data from this browser');return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('Could not save your changes in this browser')}}};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let checked=store.get('hbc2.checked',{});
let tab=store.get('hbc2.tab','top');
if(tab==='compare')tab='affordability';
if(!VIEWS.some(t=>t.id===tab))tab='top';
let open=new Set(store.get('hbc2.open',['s1','research','b0']));
let notes=store.get('hbc2.notes',{});
let flags=store.get('hbc2.flags',{});

// group: 'any' = paid whether you rent or own, 'own' = only because you own the home
const BUDGET = [
  ['Groceries & Household Staples',400,'any'],['Property Taxes',500,'own'],['Utilities',300,'any'],
  ['Car Gas',200,'any'],['Basic Home Maintenance',100,'own'],['Car Insurance',200,'any'],
  ['Child & Health Basics',150,'any'],['Internet & Cell Phones',150,'any'],
  ['Home Insurance',125,'own'],['Routine Car Maintenance',100,'any']
];
const BUDGET_ROWS=[['Mortgage Payment',0,'own'],...BUDGET];
const BUDGET_GROUPS=[
  {id:'any',title:'Everyday essentials',note:'You pay these whether you rent or own'},
  {id:'own',title:'Costs of owning',note:'Only because you own the home'}
];
const money=n=>n.toLocaleString('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0});
function mortgagePayment(amount,rate){
  // Canadian fixed-rate estimate: nominal annual interest compounded semi-annually.
  const monthly=Math.expm1(Math.log1p(rate/200)/6);
  return monthly===0?amount/300:amount*monthly/-Math.expm1(-300*Math.log1p(monthly));
}
const BUDGET_CONTROLS = [
  {key:'downPayment',id:'down-payment',label:'Down payment',min:100000,max:400000,step:10000,value:300000,presets:[300000,350000,400000]},
  {key:'rate',id:'mortgage-rate',label:'Interest rate (%)',max:15,step:0.01,value:4},
  {key:'tax',id:'property-tax',label:'Property taxes (monthly)',max:3000,step:1,value:490}
];
function normalizeDownPayment(value){
  const control=BUDGET_CONTROLS.find(({key})=>key==='downPayment');
  const amount=Number.isFinite(value)?value:control.value;
  return Math.min(control.max,Math.max(control.min,control.min+Math.round((amount-control.min)/control.step)*control.step));
}
function budgetHTML(){
  const saved=store.get('hbc2.budget',{});
  const savedDownPayment=normalizeDownPayment(saved?.downPayment);
  const initialHousePrice=Number.isFinite(saved?.housePrice)&&saved.housePrice>=savedDownPayment&&saved.housePrice<=3000000
    ?saved.housePrice
    :Number.isFinite(saved?.amount)&&saved.amount>=0&&saved.amount<=1500000
      ?Math.min(3000000,saved.amount+savedDownPayment)
      :600000;
  return `<section aria-labelledby="budget-title">
    <h1 id="budget-title" class="budget-heading">Complete monthly essential budget</h1>
    <p class="muted budget-subtitle">Family of 3 &middot; No daycare &middot; No car loan &middot; All amounts in CAD</p>
    <div class="budget-summary" aria-live="polite" aria-atomic="true">
      <div>
        <span class="muted">Total essential monthly cost</span>
        <strong id="budget-total" class="budget-total"></strong>
        <p id="budget-housing-payment"></p>
      </div>
      <div class="budget-split">${BUDGET_GROUPS.map(g=>`<div class="budget-split-${g.id}"><span>${g.title}</span><b id="budget-sub-${g.id}"></b><small>${g.note}</small></div>`).join('')}</div>
    </div>
    <div class="budget-controls">
      <div class="budget-house-price">
        <label for="house-price">Total house price <output id="house-price-value" for="house-price"></output></label>
        <input id="house-price" type="range" min="${savedDownPayment}" max="3000000" step="1" value="${initialHousePrice}" data-budget="housePrice" aria-describedby="mortgage-assumptions">
        <div class="budget-range"><span id="house-price-min"></span><span id="house-price-max"></span></div>
        <div class="budget-presets" role="group" aria-label="House price presets">${[600000,650000,700000,750000,800000].map(price=>`<button type="button" class="rr-toggle" data-budget-preset="${price}" data-budget-target="house-price" aria-pressed="false">${price/1000}k</button>`).join('')}</div>
      </div>
      <div class="budget-calculated"><span>Mortgage amount</span><output id="mortgage-amount" aria-live="polite"></output></div>
      ${BUDGET_CONTROLS.map(control=>{
        const {key,id,label,min=0,max,step}=control;
        const value=key==='downPayment'?savedDownPayment:Number.isFinite(saved?.[key])&&saved[key]>=min&&saved[key]<=max?saved[key]:control.value;
        const format=n=>key==='rate'?n.toFixed(2)+'%':money(n);
        return `<div><label for="${id}">${label} <output id="${id}-value" for="${id}"></output></label>
          <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-budget="${key}" aria-label="${label} slider" aria-describedby="mortgage-assumptions">
          <div class="budget-range"><span>${format(min)}</span><span>${format(max)}</span></div>
          ${control.presets?`<div class="budget-presets" role="group" aria-label="${label} presets">${control.presets.map(amount=>`<button type="button" class="rr-toggle" data-budget-preset="${amount}" data-budget-target="${id}" aria-pressed="${value===amount}">${amount/1000}k</button>`).join('')}</div>`:''}
          </div>
          ${key==='tax'?`<form id="annual-tax-form" class="annual-tax">
            <label for="annual-tax">Yearly property tax (CAD)</label>
            <div class="annual-tax-entry"><input id="annual-tax" type="text" inputmode="decimal" data-max="${max*12}" value="${value*12}" required aria-describedby="annual-tax-help"><button type="submit" class="ghost">Apply</button></div>
            <p id="annual-tax-help">Press Enter or Apply. Divided by 12 and rounded to the nearest dollar for the monthly budget (up to ${money(max*12)}/year).</p>
          </form>`:''}`;
      }).join('')}
    </div>
    <p id="mortgage-assumptions" class="note-box">Mortgage amount is total house price minus down payment. The payment estimate uses a 25-year amortization, monthly payments and Canadian fixed-rate semi-annual compounding. Closing costs and financed mortgage insurance are excluded. Payments are rounded to the nearest dollar. Taxes and home insurance are listed separately below; lender quotes may differ.</p>
    <table class="budget-table">
      <caption>Monthly breakdown, split into costs you would have anyway and costs of owning. Adjust the mortgage and property taxes; other essentials stay fixed.</caption>
      <thead><tr><th scope="col">Expense category</th><th scope="col">Monthly cost</th><th scope="col">Share</th></tr></thead>
      ${BUDGET_GROUPS.map(g=>`<tbody class="budget-group budget-group-${g.id}">
        <tr class="budget-group-head"><th scope="rowgroup" colspan="3">${g.title}<span>${g.note}</span></th></tr>
        ${BUDGET_ROWS.map((row,i)=>row[2]!==g.id?'':`<tr><th scope="row">${esc(row[0])}<div class="bar" aria-hidden="true"><i id="budget-bar-${i}"></i></div></th><td id="budget-cost-${i}"></td><td id="budget-share-${i}"></td></tr>`).join('')}
        <tr class="budget-subtotal"><th scope="row">Subtotal: ${g.title.toLowerCase()}</th><td id="budget-subtotal-${g.id}"></td><td id="budget-subshare-${g.id}"></td></tr>
      </tbody>`).join('')}
      <tfoot><tr><th scope="row">Total essentials</th><td id="budget-table-total"></td><td>100%</td></tr></tfoot>
    </table>
    <p class="muted">Original baseline: $1,500 mortgage + $2,775 other essentials = $4,275/month. If you rent instead, replace the costs of owning with rent plus tenant insurance (usually $20 to $40/month). Utilities are counted as everyday because most renters pay some of them, though owners usually also pay water and more of the heating. This is an essentials-only estimate, excluding savings, discretionary spending and one-time closing costs. Rounded shares may not add to exactly 100%.</p>
  </section>`;
}
function updateBudget(){
  const housePriceControl=$('#house-price'), downPayment=Number($('#down-payment').value);
  housePriceControl.min=downPayment;
  if(Number(housePriceControl.value)<downPayment)housePriceControl.value=downPayment;
  const housePrice=Number(housePriceControl.value);
  const amount=housePrice-downPayment, rate=Number($('#mortgage-rate').value), tax=Number($('#property-tax').value);
  const payment=Math.round(mortgagePayment(amount,rate));
  const costs=BUDGET_ROWS.map(([label,cost])=>label==='Mortgage Payment'?payment:label==='Property Taxes'?tax:cost), total=costs.reduce((sum,cost)=>sum+cost,0);
  BUDGET_CONTROLS.forEach(({key,id})=>{
    const value=Number($('#'+id).value), formatted=key==='rate'?value.toFixed(2)+'%':money(value);
    $('#'+id+'-value').textContent=formatted;
    $('#'+id).setAttribute('aria-valuetext',formatted);
  });
  tween($('#budget-total'),total,money,500);
  const maxPrice=3000000;
  housePriceControl.setAttribute('aria-valuetext',money(Number(housePriceControl.value)));
  $('#mortgage-amount').textContent=money(amount);
  $('#house-price-value').textContent=money(Number(housePriceControl.value));
  $('#house-price-min').textContent=money(downPayment);
  $('#house-price-max').textContent=money(maxPrice);
  document.querySelectorAll('[data-budget-preset]').forEach(button=>{
    const slider=$('#'+button.dataset.budgetTarget), value=Number(button.dataset.budgetPreset);
    button.setAttribute('aria-pressed',value===Number(slider.value)?'true':'false');
    button.disabled=value<Number(slider.min)||value>Number(slider.max);
  });
  $('#budget-table-total').textContent=money(total);
  $('#budget-housing-payment').textContent=`Mortgage + property tax: ${money(payment+tax)}/month`;
  costs.forEach((cost,i)=>{
    const share=cost/total*100;
    $('#budget-cost-'+i).textContent=money(cost);
    $('#budget-share-'+i).textContent=share.toFixed(1)+'%';
    $('#budget-bar-'+i).style.width=share+'%';
  });
  BUDGET_GROUPS.forEach(({id})=>{
    const sub=costs.reduce((sum,cost,i)=>BUDGET_ROWS[i][2]===id?sum+cost:sum,0);
    tween($('#budget-sub-'+id),sub,money,500);
    $('#budget-subtotal-'+id).textContent=money(sub);
    $('#budget-subshare-'+id).textContent=(sub/total*100).toFixed(1)+'%';
  });
}
function saveBudget(){
  store.set('hbc2.budget',{
    housePrice:Number($('#house-price').value),
    ...Object.fromEntries(BUDGET_CONTROLS.map(({key,id})=>[key,Number($('#'+id).value)]))
  });
}

function itemTools(k){
  return `<div class="item-tools"><button type="button" class="flag-button" data-flag="${k}" aria-pressed="${!!flags[k]}">${flags[k]?'Flagged':'Flag'}</button><input class="ans" data-n="${k}" value="${esc(notes[k]||'')}" placeholder="Add a note" aria-label="Note for checklist item"></div>`;
}
function itemRow(it,showSec){
  return `<li><label><input type="checkbox" data-k="${it.k}" ${checked[it.k]?'checked':''}><span class="box"></span>
  <span class="txt"><span class="t">${esc(it.t)}</span>${showSec?`<span class="where">${esc(it.sec)}</span>`:''}${it.flag?`<span class="flag">${esc(it.flag)}</span>`:''}</span>
  <span class="sev s${it.sev}">${SEV[it.sev]}</span></label>${itemTools(it.k)}</li>`;
}
function group(id,title,note,list,showSec){
  const n=list.filter(i=>checked[i.k]).length;
  return `<details data-id="${id}" class="${n===list.length?'done':''}" ${open.has(id)?'open':''}>
  <summary><h2>${esc(title)}</h2><span class="note">${esc(note)}</span><span class="tally">${n}/${list.length}</span><span class="chev"></span></summary>
  <ul class="items">${list.map(i=>itemRow(i,showSec)).join('')}</ul></details>`;
}

function numberField(label,key,value){
  return `<label class="field">${label}<input type="number" min="0" step="0.01" inputmode="decimal" data-${key} value="${esc(String(value))}"></label>`;
}
function fhsaHTML(){
  const saved=store.get('hbc2.fhsa',{room:'8000',year:'0',lifetime:'0'});
  return `<section aria-labelledby="fhsa-title"><h2 id="fhsa-title" class="h2">FHSA contribution tracker</h2>
    <p class="muted">The annual participation amount is $8,000 and the lifetime limit is $40,000. Enter your total room at the start of this year, including any eligible carryforward, before subtracting this year's contributions.</p>
    <div class="form-grid">${numberField('Participation room at start of year (CAD)','fhsa="room"',saved.room)}${numberField('Contributions and transfers from RRSPs this year (CAD)','fhsa="year"',saved.year)}${numberField('Lifetime contributions and RRSP transfers, including this year (CAD)','fhsa="lifetime"',saved.lifetime)}</div>
    <div id="fhsa-result" class="result-box" aria-live="polite"></div>
    <p class="muted">Room begins when you open your first FHSA. Carryforward is limited to $8,000. Withdrawals do not restore room; RRSP transfers also use room. Excess amounts may be taxable. Verify your actual room and eligibility with CRA.</p>
    <a class="pill" href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html" target="_blank" rel="noopener noreferrer">CRA: FHSA contributions</a></section>`;
}
function updateFhsa(){
  const fields=[...document.querySelectorAll('[data-fhsa]')], values=Object.fromEntries(fields.map(f=>[f.dataset.fhsa,f.value]));
  store.set('hbc2.fhsa',values);
  const result=$('#fhsa-result');
  if(fields.some(f=>!f.value||!f.validity.valid)||Number(values.lifetime)<Number(values.year)){
    result.textContent='Enter non-negative amounts. Lifetime contributions must include this year’s contributions.';return;
  }
  const annual=Number(values.room)-Number(values.year), lifetime=40000-Number(values.lifetime);
  result.textContent=annual<0||lifetime<0
    ?`Potential excess: ${money(Math.max(0,-annual,-lifetime))}. Check your CRA records and seek advice.`
    :`Estimated remaining contribution room: ${money(Math.min(annual,lifetime))} (annual: ${money(annual)}; lifetime: ${money(lifetime)}).`;
}
function closingHTML(){
  const s=store.get('hbc2.closing',{price:'600000',legal:'2000',inspection:'500',title:'500',toronto:false,ontarioRebate:false,torontoRebate:false});
  return `<section><h1 class="workspace-heading">Closing costs estimator</h1>
    <p class="muted">For a resale home in Ontario, with an optional Toronto municipal tax. Toronto rates apply to transfers on or after April 1, 2026. Other provinces and municipalities are not covered.</p>
    <div class="form-grid">${numberField('Purchase price (CAD)','closing="price"',s.price)}${numberField('Legal fees (CAD)','closing="legal"',s.legal)}${numberField('Home inspection (CAD)','closing="inspection"',s.inspection)}${numberField('Title insurance (CAD)','closing="title"',s.title)}</div>
    <label class="check-option"><input type="checkbox" data-closing="toronto" ${s.toronto?'checked':''}> Property is in Toronto</label>
    <label class="check-option"><input type="checkbox" data-closing="ontarioRebate" ${s.ontarioRebate?'checked':''}> Eligible for the full Ontario first-time buyer rebate</label>
    <label class="check-option"><input type="checkbox" data-closing="torontoRebate" ${s.torontoRebate?'checked':''}> Eligible for the full Toronto first-time buyer rebate</label>
    <div id="closing-result" class="result-box" aria-live="polite"></div>
    <p class="muted">Assumes a qualifying residential property with one or two single-family residences and 100% eligible ownership for selected rebates. Partial eligibility, non-resident speculation taxes, municipal administration fees, new-home HST, adjustments and other closing costs are excluded. Confirm eligibility and amounts with your lawyer.</p>
    <p><a class="rr-source" href="https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers" target="_blank" rel="noopener noreferrer">Ontario rebate</a> &middot; <a class="rr-source" href="https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/" target="_blank" rel="noopener noreferrer">Toronto rates and rebate</a></p>
  </section>`;
}
function tieredTax(price,tiers){
  return tiers.reduce((sum,[start,rate],i)=>sum+Math.max(0,Math.min(price,(tiers[i+1]?.[0]??Infinity))-start)*rate,0);
}
function updateClosing(){
  const fields=[...document.querySelectorAll('[data-closing]')], values=Object.fromEntries(fields.map(f=>[f.dataset.closing,f.type==='checkbox'?f.checked:f.value]));
  store.set('hbc2.closing',values);
  const result=$('#closing-result');
  if(fields.some(f=>f.type==='number'&&(!f.value||!f.validity.valid))){
    result.textContent='Enter a non-negative amount for each cost.';return;
  }
  const price=Number(values.price);
  const ontario=tieredTax(price,[[0,.005],[55000,.01],[250000,.015],[400000,.02],[2000000,.025]]);
  const toronto=values.toronto?tieredTax(price,[[0,.005],[55000,.01],[250000,.015],[400000,.02],[2000000,.025],[3000000,.044],[4000000,.0545],[5000000,.065],[10000000,.0755],[20000000,.086]]):0;
  const rebateOntario=values.ontarioRebate?Math.min(4000,ontario):0, rebateToronto=values.toronto&&values.torontoRebate?Math.min(4475,toronto):0;
  const fees=Number(values.legal)+Number(values.inspection)+Number(values.title);
  const rows=[['Ontario land transfer tax',ontario],['Ontario rebate',-rebateOntario],['Toronto land transfer tax',toronto],['Toronto rebate',-rebateToronto],['Legal, inspection and title insurance',fees],['Estimated total',ontario+toronto-rebateOntario-rebateToronto+fees]];
  result.innerHTML=rows.map(([label,amount])=>`<div class="result-row"><span>${label}</span><span>${amount<0?'\u2212':''}${money(Math.abs(amount))}</span></div>`).join('');
}
const AFFORDABILITY_SCENARIOS=[
  {id:'strict',baseBudget:2145,basePrice:507000,baseClosing:17000},
  {id:'average',baseBudget:2725,basePrice:590000,baseClosing:20000},
  {id:'generous',baseBudget:3225,basePrice:662000,baseClosing:23000}
];
const AFFORDABILITY_RATE=4.5;
const AFFORDABILITY_PROPERTY_TAX_RATE=.72;
const AFFORDABILITY_MAINTENANCE_RATE=1;
const AFFORDABILITY_FIXED_MONTHLY=273;
const AFFORDABILITY_BASE_GROSS_ANNUAL=110000;
const AFFORDABILITY_BASE_TAKE_HOME=7167;
const AFFORDABILITY_TAKE_HOME_RATE=AFFORDABILITY_BASE_TAKE_HOME/(AFFORDABILITY_BASE_GROSS_ANNUAL/12);
const AFFORDABILITY_STRESS_MORTGAGE=443000;
const AFFORDABILITY_INCOME_MIN=0;
const AFFORDABILITY_INCOME_MAX=150000;
const AFFORDABILITY_INCOME_STEP=5000;
const AFFORDABILITY_DEFAULT_INCOME=110000;
function normalizeAffordabilityIncome(value){
  if(!Number.isFinite(value))return AFFORDABILITY_DEFAULT_INCOME;
  const stepped=AFFORDABILITY_INCOME_MIN+Math.round((value-AFFORDABILITY_INCOME_MIN)/AFFORDABILITY_INCOME_STEP)*AFFORDABILITY_INCOME_STEP;
  return Math.min(AFFORDABILITY_INCOME_MAX,Math.max(AFFORDABILITY_INCOME_MIN,stepped));
}
function affordabilityScenarios(downPayment,annualIncome){
  const overheadRate=(AFFORDABILITY_PROPERTY_TAX_RATE+AFFORDABILITY_MAINTENANCE_RATE)/1200;
  const paymentFactor=mortgagePayment(1,AFFORDABILITY_RATE);
  return AFFORDABILITY_SCENARIOS.map(scenario=>{
    const budget=scenario.baseBudget*annualIncome/AFFORDABILITY_BASE_GROSS_ANNUAL;
    const price=(budget+paymentFactor*downPayment-AFFORDABILITY_FIXED_MONTHLY)/(paymentFactor+overheadRate);
    if(price<downPayment)return {...scenario,unavailable:true};
    const mortgage=price-downPayment;
    const monthly=mortgagePayment(mortgage,AFFORDABILITY_RATE)+price*overheadRate+AFFORDABILITY_FIXED_MONTHLY;
    const closing=scenario.baseClosing*price/scenario.basePrice;
    return {...scenario,price,mortgage,monthly,closing};
  });
}
function compactAffordabilityAmount(n){
  if(n>=1000000)return `$${(n/1000000).toFixed(2).replace(/\.?0+$/,'')}M`;
  return `$${Math.round(n/1000).toLocaleString('en-CA')}K`;
}
const affordabilityK=n=>`~${compactAffordabilityAmount(n)}`;
function updateAffordability(){
  const slider=$('#affordability-down-payment'), incomeSlider=$('#affordability-annual-income');
  if(!slider||!incomeSlider)return;
  const downPayment=Number(slider.value), annualIncome=Number(incomeSlider.value);
  const takeHome=annualIncome/12*AFFORDABILITY_TAKE_HOME_RATE;
  const scenarios=affordabilityScenarios(downPayment,annualIncome);
  const available=scenarios.filter(scenario=>!scenario.unavailable);
  const moneyK=compactAffordabilityAmount;
  const rangeAmount=n=>compactAffordabilityAmount(Math.round(n/5000)*5000);
  $('#affordability-down-payment-value').textContent=moneyK(downPayment);
  $('#affordability-annual-income-value').textContent=money(annualIncome);
  $('#affordability-take-home').textContent=`Estimated take-home: ${money(takeHome)} / month`;
  slider.setAttribute('aria-valuetext',moneyK(downPayment));
  incomeSlider.setAttribute('aria-valuetext',`${money(annualIncome)} gross per year`);
  const lead=$('#affordability-lead');
  if(available.length===0){
    lead.textContent='The selected income does not cover estimated ongoing housing costs within any of these budgets, even without a mortgage.';
  }else if(available.length===1){
    lead.textContent=`With a ${moneyK(downPayment)} down payment and closing costs paid separately, only the generous budget supports the full down payment: about ${rangeAmount(available[0].price)}.`;
  }else{
    lead.textContent=`With a ${moneyK(downPayment)} down payment and closing costs paid separately, the available budgets support homes around ${rangeAmount(available[0].price)}–${rangeAmount(available[available.length-1].price)}.`;
  }
  scenarios.forEach(scenario=>{
    const id=scenario.id;
    if(scenario.unavailable){
      ['price','down','mortgage','closing','monthly'].forEach(field=>{$(`[data-affordability="${id}-${field}"]`).textContent='Not supported';});
      return;
    }
    $(`[data-affordability="${id}-price"]`).textContent=affordabilityK(scenario.price);
    $(`[data-affordability="${id}-down"]`).textContent=`${moneyK(downPayment)} (${Math.round(downPayment/scenario.price*100)}%)`;
    $(`[data-affordability="${id}-mortgage"]`).textContent=affordabilityK(scenario.mortgage);
    $(`[data-affordability="${id}-closing"]`).textContent=affordabilityK(scenario.closing);
    $(`[data-affordability="${id}-monthly"]`).textContent=money(scenario.monthly);
  });
  $('#affordability-bank-result').hidden=annualIncome===0;
  $('#affordability-bank-unavailable').hidden=annualIncome!==0;
  $('#affordability-800k').hidden=annualIncome===0;
  $('#affordability-closing-range').textContent=available.length
    ?`${affordabilityK(available[0].closing)}${available.length>1?`–${affordabilityK(available[available.length-1].closing)}`:''}`
    :'not available for these budgets';
  if(annualIncome===0)return;
  const stressMortgage=AFFORDABILITY_STRESS_MORTGAGE*annualIncome/AFFORDABILITY_BASE_GROSS_ANNUAL;
  const stressPrice=downPayment+stressMortgage;
  const bankMonthly=mortgagePayment(stressMortgage,AFFORDABILITY_RATE)+stressPrice*(AFFORDABILITY_PROPERTY_TAX_RATE+AFFORDABILITY_MAINTENANCE_RATE)/1200+AFFORDABILITY_FIXED_MONTHLY;
  $('#affordability-bank-mortgage').textContent=affordabilityK(stressMortgage);
  $('#affordability-bank-price').textContent=moneyK(stressPrice);
  $('#affordability-bank-monthly').textContent=`${money(bankMonthly)} a month`;
  $('#affordability-bank-share').textContent=`${Math.round(bankMonthly/takeHome*100)}% of estimated take-home pay`;
  const eightHundredMortgage=800000-downPayment;
  $('#affordability-800k').textContent=eightHundredMortgage<=stressMortgage
    ?`At $800K, the mortgage would be about ${moneyK(eightHundredMortgage)}, within this estimated mortgage ceiling. Approval still depends on lender rules and your full application.`
    :`An $800K home needs a ${moneyK(eightHundredMortgage)} mortgage, more than the ${affordabilityK(stressMortgage)} rough stress-test estimate.`;
}
function affordabilityHTML(){
  const downPayment=normalizeDownPayment(store.get('hbc2.budget',{})?.downPayment);
  const savedAnnualIncome=store.get('hbc2.affordability.annualIncome',null);
  const savedMonthlyIncome=store.get('hbc2.affordability.income',null);
  const annualIncome=normalizeAffordabilityIncome(savedAnnualIncome??(Number.isFinite(savedMonthlyIncome)?savedMonthlyIncome*12:AFFORDABILITY_DEFAULT_INCOME));
  return `<section class="affordability">
    <h1 class="workspace-heading">What your down payment can buy</h1>
    <p id="affordability-lead" class="affordability-lead"></p>
    <div class="affordability-controls">
      <div class="affordability-down-control">
        <label for="affordability-down-payment">Down payment <output id="affordability-down-payment-value">${money(downPayment)}</output></label>
        <input id="affordability-down-payment" type="range" min="100000" max="400000" step="10000" value="${downPayment}" aria-describedby="affordability-down-range">
        <div id="affordability-down-range" class="budget-range"><span>$100K</span><span>$400K</span></div>
      </div>
      <div class="affordability-down-control">
        <label for="affordability-annual-income">Annual gross income <output id="affordability-annual-income-value">${money(annualIncome)}</output></label>
        <input id="affordability-annual-income" type="range" min="${AFFORDABILITY_INCOME_MIN}" max="${AFFORDABILITY_INCOME_MAX}" step="${AFFORDABILITY_INCOME_STEP}" value="${annualIncome}" aria-describedby="affordability-income-range">
        <div id="affordability-income-range" class="budget-range"><span>$0</span><span>$150K</span></div>
        <p id="affordability-take-home" class="muted"></p>
      </div>
    </div>
    <div class="affordability-table-wrap" role="region" aria-label="Estimated affordability scenarios" tabindex="0">
      <table class="affordability-table">
        <caption>Estimated purchase scenarios</caption>
        <thead><tr><th scope="col">Rule</th><th scope="col">Strict</th><th scope="col">Average</th><th scope="col">Generous</th></tr></thead>
        <tbody>
          <tr><th scope="row">Housing share of take-home</th><td>≤ 30%</td><td>≤ 38%</td><td>≤ 45%</td></tr>
          <tr><th scope="row">Home price</th>${AFFORDABILITY_SCENARIOS.map(s=>`<td data-affordability="${s.id}-price"></td>`).join('')}</tr>
          <tr><th scope="row">Down payment</th>${AFFORDABILITY_SCENARIOS.map(s=>`<td data-affordability="${s.id}-down"></td>`).join('')}</tr>
          <tr><th scope="row">Mortgage</th>${AFFORDABILITY_SCENARIOS.map(s=>`<td data-affordability="${s.id}-mortgage"></td>`).join('')}</tr>
          <tr><th scope="row">Closing costs (extra cash)</th>${AFFORDABILITY_SCENARIOS.map(s=>`<td data-affordability="${s.id}-closing"></td>`).join('')}</tr>
          <tr><th scope="row">All-in monthly cost</th>${AFFORDABILITY_SCENARIOS.map(s=>`<td data-affordability="${s.id}-monthly"></td>`).join('')}</tr>
        </tbody>
      </table>
    </div>
    <p class="muted">“Not supported” means that estimated ongoing costs exceed that budget even with the full selected down payment and no mortgage. A less expensive cash purchase may still be possible. Scenarios do not include mortgage insurance or limit prices to the stress-test estimate below.</p>
    <section class="affordability-callout" aria-labelledby="bank-maximum">
      <h2 id="bank-maximum">The bank maximum is not the affordability target</h2>
      <p id="affordability-bank-result">A rough estimate based on the 6.5% stress-test baseline suggests a mortgage of about <strong id="affordability-bank-mortgage"></strong>. With your selected down payment, the estimated home price is <strong id="affordability-bank-price"></strong>; its all-in cost at 4.5% is <strong id="affordability-bank-monthly"></strong>, or <strong id="affordability-bank-share"></strong>. This is not a lender pre-approval or a guaranteed lending ceiling.</p>
      <p id="affordability-bank-unavailable" hidden>No mortgage estimate is available at zero income; ongoing costs still apply to a cash purchase.</p>
      <p id="affordability-800k"></p>
    </section>
    <section class="affordability-notes" aria-labelledby="down-payment-effect">
      <h2 id="down-payment-effect">What the extra down payment changes</h2>
      <p>At the supplied $300K down payment and $110K annual-income baseline, paying closing costs separately rather than taking them from $300K total savings added roughly <strong>$35K–$45K</strong> to the purchase price.</p>
      <p>Across the scenarios, a higher down payment raises the price you can afford while keeping monthly housing costs near the selected budget. It also ties more of your net worth up in one home.</p>
    </section>
    <section class="affordability-assumptions" aria-labelledby="assumptions">
      <h2 id="assumptions">Assumptions behind the estimate</h2>
      <p>4.5% mortgage rate, 25-year amortization, Toronto-area home and no other debts. The slider is gross annual income; estimated take-home pay scales using the supplied baseline of $110K gross annually and ~$7,167 net monthly. Actual taxes and deductions vary with income and household circumstances. Monthly costs include mortgage payments, property tax, heat, insurance and maintenance at 1% of the home value per year. Property tax is modeled at 0.72% and heat and insurance at $273/month, calibrated to the supplied $300K figures. The rough stress-test estimate scales from the $443K mortgage baseline at $110K gross income; actual lender qualification also depends on property costs and lending rules. Closing costs scale with estimated home price; the estimated additional cash required is <strong id="affordability-closing-range"></strong>.</p>
    </section>
    <p class="affordability-disclaimer">This is a model, not financial advice. Get a mortgage pre-approval for real numbers.</p>
  </section>`;
}
const dnum=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
const fmt=n=>new Date(n*864e5).toLocaleDateString('en-CA',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
function rrspTiming(start,now=new Date()){
  if(typeof start!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(start))return null;
  const [y,m,d]=start.split('-').map(Number), a=dnum(y,m,d), date=new Date(a*864e5);
  if(date.getUTCFullYear()!==y||date.getUTCMonth()+1!==m||date.getUTCDate()!==d)return null;
  const today=dnum(now.getFullYear(),now.getMonth()+1,now.getDate()), elapsed=today-a;
  const left=Math.max(0,90-elapsed), pct=Math.min(100,Math.max(0,elapsed/90*100));
  const status=elapsed<0?'That date is in the future.':elapsed<90?`Day ${elapsed} of 90. Safe to withdraw from ${fmt(a+91)}.`:elapsed<91?`90 days complete today. Safe to withdraw from tomorrow, ${fmt(a+91)}.`:`Past the safe day (${fmt(a+91)}). You can withdraw.`;
  return {a,elapsed,left,pct,status};
}
function updateRrspCounter(){
  const timing=rrspTiming(store.get('hbc2.rrspStart','2026-10-20'));
  const button=$('#header-rrsp');
  const value=$('.rrsp-pill-value',button);
  const label=!timing?'set date':timing.elapsed<0?'future date':`${timing.left}d`;
  const description=!timing?'RRSP countdown: set a contribution date':timing.elapsed<0?'RRSP countdown: contribution date is in the future':`RRSP countdown: ${timing.left} ${timing.left===1?'day':'days'} left. ${timing.status}`;
  if(value.textContent!==label){
    value.textContent=label;
    if(!RM.matches&&value.animate)value.animate([{opacity:.4,transform:'translateY(4px) scale(.9)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  button.title=description;button.setAttribute('aria-label',description+' Open tracker');
  if(tab==='rrsp'&&timing&&$('#rrLeft')&&($('#rrLeft').dataset.to!==String(timing.left)||$('.rr-status').textContent!==timing.status)){
    const number=$('#rrLeft');cancelAnimationFrame(number._raf);number._cur=timing.left;number.dataset.to=timing.left;number.textContent=timing.left;
    $('.rr-num small').textContent=timing.left===1?'day left':'days left';
    $('.rr-status').textContent=timing.status;
    $('.rr-prog .bar i').style.width=timing.pct+'%';
  }
}
let rrspTimer;
function scheduleRrspCounter(){
  clearTimeout(rrspTimer);updateRrspCounter();
  const now=new Date(), midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  rrspTimer=setTimeout(scheduleRrspCounter,midnight-now+50);
}
function rrspHTML(){
  const start=store.get('hbc2.rrspStart','2026-10-20');
  const timing=rrspTiming(start);
  const field=v=>`<label for="rrspDate">RRSP contribution date</label><input id="rrspDate" type="date" class="property" value="${v}">`;
  let hero;
  if(!timing){hero=`<div class="rr"><div class="rr-num"><span>?</span><small>days left</small></div><div class="rr-side">${field('')}<p class="rr-status muted">Pick the date your RRSP provider received the contribution.</p></div></div>`;}
  else{
    const {a,left,pct,status}=timing;
    hero=`<div class="rr"><div class="rr-num"><span id="rrLeft" data-to="${left}">${left}</span><small>${left===1?'day left':'days left'}</small></div><div class="rr-side">${field(start)}<p class="rr-status">${status}</p></div></div>
    <div class="rr-prog"><div class="bar"><i data-w="${pct}"></i></div><div class="rr-ticks"><span>Day 0</span><span>Day 45</span><span>Day 90</span></div></div>
    <div class="rr-dates"><div><b>${fmt(a+89)}</b><span>CRA 89-day mark</span></div><div><b>${fmt(a+90)}</b><span>90 days complete</span></div><div class="key"><b>${fmt(a+91)}</b><span>Safe to withdraw</span></div></div>`;
  }
  return `<h1 class="workspace-heading">Down payment &amp; tax shelters</h1><p class="muted">Track your Home Buyers' Plan timing and FHSA contributions.</p>`+hero+`<details class="rr-note"><summary><h2>How the 90-day rule works</h2><span class="chev"></span></summary>
  <p>CRA looks at the 89-day period before you withdraw. Contributions made in that period may not be fully tax-deductible if your RRSP value after the withdrawal is lower than those contributions.</p>
  <ul><li>Withdrawing early may cost you a tax deduction. It does not block the plan.</li><li>The safe day is one day after the full 90, which adds a small buffer.</li><li>Count from the day your RRSP provider received the money, not the day you decided to contribute.</li></ul>
  <p>I am not a tax advisor, so confirm with your RRSP provider or CRA.</p></details>
  ${fhsaHTML()}
  <h2 class="h2">Home Buyers\u2019 Plan checklist</h2><ul class="items">${HBP.map((t,i)=>`<li><label><input type="checkbox" data-k="h:${i}" ${checked['h:'+i]?'checked':''}><span class="box"></span><span class="txt"><span class="t">${esc(t)}</span></span></label></li>`).join('')}</ul>
  <a class="pill" href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan/withdraw-funds-rrsp-s-under-home-buyers-plan.html" target="_blank" rel="noopener noreferrer">CRA: how to withdraw under the HBP</a>
  <section class="rr-reference" aria-labelledby="closing-reference-title">
    <h2 id="closing-reference-title">Closing timing reference</h2>
    <p>Example planning notes based on an October 20, 2026 contribution, not the date entered above. Confirm eligibility and processing times with CRA, your lawyer and your RRSP provider.</p>
    <div class="rr-toggles" role="group" aria-label="Choose a closing strategy">
      <button class="rr-toggle" type="button" data-closing-option="a" aria-pressed="true">Option A · Use RRSP for closing</button>
      <button class="rr-toggle" type="button" data-closing-option="b" aria-pressed="false">Option B · Bridge funds</button>
    </div>
    <div class="rr-option" data-closing-panel="a" aria-labelledby="closing-option-a">
      <h3 id="closing-option-a">Option A: Use RRSP funds for closing</h3>
      <p>Use this approach when your HBP withdrawal can be processed before closing.</p>
      <ul>
        <li><b>Target closing date:</b> February 2, 2027, or later.</li>
        <li><b>Tuesday, January 19, 2027 (Day 91):</b> Submit Form T1036 to TD before closing, as soon as the 90-day holding period is complete.</li>
        <li><b>Processing buffer:</b> This allows about 10 business days for TD to process the withdrawal before closing. Confirm TD's current processing time and leave extra time if possible.</li>
      </ul>
    </div>
    <div class="rr-option" data-closing-panel="b" aria-labelledby="closing-option-b" hidden>
      <h3 id="closing-option-b">Option B: Earliest Possible Closing (Using Bridge Funds)</h3>
      <p>Choose this option if the seller insists on an earlier closing and you have other cash available temporarily.</p>
      <ul>
        <li><b>Target closing date:</b> Monday, January 4, 2027, or later. A Monday or other business day helps ensure the land registry is open.</li>
        <li><b>January 4, 2027:</b> Close using temporary bridge cash. The 30-day post-closing HBP withdrawal window runs until February 3, 2027.</li>
        <li><b>Tuesday, January 19, 2027 (Day 91):</b> Submit Form T1036 to TD as soon as the 90-day holding period is complete.</li>
        <li><b>By February 3, 2027:</b> This leaves 15 calendar days (about 11 business days) for TD to process the withdrawal before the 30-day post-closing window ends. Processing times are not guaranteed, so confirm them with TD before relying on this schedule.</li>
      </ul>
    </div>
    <h3>Summary comparison</h3>
    <div class="rr-table-wrap"><table class="rr-table">
      <thead><tr><th>Strategy</th><th>Ideal closing date</th><th>When you submit Form T1036</th><th>Buffer for TD processing</th></tr></thead>
      <tbody>
        <tr><td>Use RRSP for closing</td><td>February 2, 2027 or later</td><td>January 19, 2027 (before closing)</td><td>10 business days before closing</td></tr>
        <tr><td>Bridge &amp; withdraw after</td><td>January 4, 2027 or later</td><td>January 19, 2027 (after closing)</td><td>About 11 business days before the deadline</td></tr>
      </tbody>
    </table></div>
    <p class="muted">Reference: <a class="rr-source" href="https://www.google.com/goto?url=CAESlAEBxCJF1_XzKSCDQB6-vQXp9LiJVHRMipNJgniehzcJc8AIPcH3RVw7O8i_CwDQpaFchOXIFOm8EDkQ-BjMoNNt5tvvLgrbvHCm8yBcjQ_rj7QIoCUH1qXfTOEyS0RPZnEF6CHeytivDrHh0RoT7LrAxPMGahQRe3n4LXebz1gXJ3O1yUvr9zX03T9hnsxy1alHPP0X" target="_blank" rel="noopener noreferrer">Source [1]</a></p>
    <div class="rr-question"><b>To confirm TD's withdrawal steps</b><p>Are your TD RRSP funds held in cash/savings or investments (such as mutual funds or stocks), and are they with TD Canada Trust or TD Direct Investing? Processing steps and timing may differ.</p></div>
  </section>`;
}
function brokerGroup(g,gi){
  const n=g.items.filter((_,i)=>checked['b:'+gi+':'+i]).length;
  return `<details data-id="${g.id}" class="${n===g.items.length?'done':''}" ${open.has(g.id)?'open':''}>
  <summary><h2>${esc(g.title)}</h2><span class="note">${esc(g.note)}</span><span class="tally">${n}/${g.items.length}</span><span class="chev"></span></summary>
  <ul class="ask">${g.items.map((it,i)=>{const k='b:'+gi+':'+i;return `<li><label><input type="checkbox" data-k="${k}" ${checked[k]?'checked':''}><span class="box"></span><span class="txt"><span class="q">${esc(it[0])}</span><span class="d">${esc(it[1])}</span></span></label>
  <input class="ans" data-n="${k}" value="${esc(notes[k]||'')}" placeholder="What they said" aria-label="Answer"></li>`}).join('')}</ul></details>`;
}
function parcelHTML(){
  return `<section class="parcel-guide" aria-labelledby="parcel-title">
    <h1 id="parcel-title" class="workspace-heading">The parcel register, explained</h1>
    <p class="parcel-lead">A closer look at the property behind the listing.</p>
    <p class="note-box">For Ontario properties. The parcel register is a useful starting point, not a guarantee of clear title or a substitute for your lawyer's title search and advice.</p>

    <section aria-labelledby="parcel-why">
      <h2 id="parcel-why" class="h2">Why check it?</h2>
      <p>The register connects a property identification number (PIN) with its legal description, registered owner and recorded instruments. It can reveal mortgages, easements, restrictions or other entries worth asking about before you commit.</p>
      <p>It is a snapshot of registered information, not a complete picture: unregistered interests, physical boundaries, encroachments, zoning and building condition may require other checks. A listing address or map alone does not establish a boundary.</p>
    </section>

    <section aria-labelledby="parcel-how">
      <h2 id="parcel-how" class="h2">How to get it</h2>
      <ol class="parcel-steps">
        <li>Ask your realtor for the PIN and legal description, and whether the purchase includes more than one PIN. Confirm the right parcel with your lawyer; an address search can return multiple results.</li>
        <li>Open <a href="https://www.onland.ca/ui/" target="_blank" rel="noopener noreferrer">OnLand</a>, select the land registry office for the property, then choose <b>Property</b>. Search by PIN or address, enter the requested-by name and select <b>Search</b>.</li>
        <li>Check the result and select <b>Buy Parcel Register</b>. Choose <b>All</b> for registered document dates rather than a narrow date range; ask your lawyer whether to include deleted documents for the history you need. Add it to the cart and check the current price before paying. Guest checkout is available.</li>
        <li>Save the register and send it to your lawyer and realtor. Ask your lawyer which referenced instruments or plans need to be ordered separately, what they mean, and whether a further search is needed before your offer or condition deadline.</li>
      </ol>
      <p>Fees apply and records can change. Ask your lawyer to conduct an up-to-date search as part of the transaction, including appropriate follow-up before closing.</p>
      <div class="parcel-links">
        <a class="pill" href="https://help.onland.ca/en/property-search/" target="_blank" rel="noopener noreferrer">OnLand: property search</a>
        <a class="pill" href="https://help.onland.ca/en/parcel-register-options/" target="_blank" rel="noopener noreferrer">OnLand: register options</a>
      </div>
    </section>

    <section aria-labelledby="parcel-read">
      <h2 id="parcel-read" class="h2">How to read the register</h2>
      <p>Start at the top, then review the entries and their references together. A line is a pointer to a document; its full wording can matter more than its label.</p>
      <dl class="parcel-key">
        <div><dt>PIN &amp; legal description</dt><dd>Identify the parcel and compare the description with the agreement. Ask about separate PINs, shared areas or rights of way. A plan or survey may be needed to understand boundaries.</dd></div>
        <div><dt>Registered owner</dt><dd>Compare the name with the seller and ask your lawyer to resolve any mismatch. Names alone do not prove who can sign or sell.</dd></div>
        <div><dt>Instruments, numbers &amp; dates</dt><dd>Each entry points to a registered document, such as a transfer, charge or easement. Note its registration number and date so your lawyer can obtain and review the underlying document.</dd></div>
        <div><dt>Charges &amp; discharges</dt><dd>A charge may be a mortgage or other registered security; a discharge records a release. Do not assume a charge is a problem or that an older entry is still enforceable. Ask your lawyer what remains and what must be discharged on closing.</dd></div>
        <div><dt>Easements, rights of way &amp; restrictions</dt><dd>These may allow others to use land or limit its use. Ask where they apply, whether they benefit or burden the property, and how they affect your plans.</dd></div>
        <div><dt>Deleted entries &amp; history</dt><dd>Deleted does not simply mean unimportant. If included, historical entries can help explain later changes; ask your lawyer to interpret their status and related documents.</dd></div>
      </dl>
      <a class="pill" href="https://help.onland.ca/wp-content/uploads/English-Parcel-Register.pdf" target="_blank" rel="noopener noreferrer">View OnLand's sample register</a>
    </section>

    <section aria-labelledby="parcel-seller">
      <h2 id="parcel-seller" class="h2">Can the seller sell the house?</h2>
      <p>The register helps identify who holds registered title, but it cannot by itself prove the seller's identity or legal authority to sell. Ask your lawyer to verify both before you commit or waive conditions.</p>
      <ol class="parcel-steps">
        <li><b>Check the right property.</b> Match the PIN and legal description to the agreement and ask whether all land being sold has been included. Check each relevant PIN.</li>
        <li><b>Find the registered owner or owners.</b> Compare every owner's name on the current register with the seller names in the agreement. A match is a starting point, not proof of identity. Ask your realtor to raise any mismatch and your lawyer to verify identity and explain it.</li>
        <li><b>Check who must sign.</b> If there are multiple owners, ask your lawyer who must sign to transfer the interests you are buying. Also ask whether a spouse's consent or signature is required, even if the spouse is not on title.</li>
        <li><b>Check anyone signing for an owner.</b> If a representative, corporation or estate is selling, ask your lawyer to review the applicable authority and supporting documents. For example, an attorney for property may need a valid power of attorney; a corporate seller needs authorized signers; an estate sale may require proof of the estate trustee's authority and probate. Do not assume a relative or a listing agent can sign for an owner.</li>
        <li><b>Review entries and follow up.</b> Ask your lawyer to review relevant transfers, restrictions, court orders or other instruments, and to confirm how mortgages or other charges will be dealt with at closing. A charge alone does not mean the owner cannot sell. The lawyer should update the search and resolve outstanding issues before closing.</li>
      </ol>
      <p class="parcel-question"><b>Ask your lawyer:</b> &ldquo;Have you confirmed the current owners, the identity and authority of everyone signing, any required consents, and whether they can transfer the full property to me? What remains unresolved before my deadlines?&rdquo;</p>
      <div class="parcel-links">
        <a class="pill" href="https://www.ontario.ca/page/make-power-attorney" target="_blank" rel="noopener noreferrer">Ontario: powers of attorney</a>
        <a class="pill" href="https://www.ontario.ca/page/apply-probate-estate" target="_blank" rel="noopener noreferrer">Ontario: probate and estates</a>
      </div>
    </section>

    <section aria-labelledby="parcel-team">
      <h2 id="parcel-team" class="h2">Your realtor and lawyer</h2>
      <div class="parcel-roles">
        <div><h3>Ask your realtor</h3><p>Help identify the PIN and legal description, request available documents from the seller, share known material facts and communicate questions or concerns. Ask what they have verified and what still needs investigation. Their specific obligations depend on your representation agreement and Ontario law.</p></div>
        <div><h3>Ask your lawyer</h3><p>Confirm the parcels being purchased, conduct and interpret the title search, review relevant instruments and plans, explain risks and remedies, and advise on title insurance and closing requirements. Engage them early; do not rely on your realtor for legal interpretation.</p></div>
      </div>
      <p class="parcel-question"><b>Ask both:</b> &ldquo;Does the register match everything I am buying? Which entries need investigation, who will follow up, and can it be resolved before I waive conditions or close?&rdquo;</p>
    </section>
  </section>`;
}
function render(){
  let h='';
  if(tab==='top'){
    h='<ol class="rank">'+TOP10.map((q,i)=>`<li><label><input type="checkbox" data-k="q:${i}" ${checked['q:'+i]?'checked':''}><span class="box"></span>
      <span class="n">${i+1}</span><span class="txt"><h3>${esc(q.t)}</h3><p>${esc(q.w)}</p><span class="cost">${esc(q.c)}</span></span></label>${i===9?'<button type="button" class="parcel-open" data-open-parcel>Explore the parcel register guide &rarr;</button>':''}${itemTools('q:'+i)}</li>`).join('')+'</ol>';
  }else if(tab==='sev'){
    h=[1,2,3,4].map(s=>group('s'+s,SEV[s],SEV_NOTE[s],ITEMS.filter(i=>i.sev===s),true)).join('');
  }else if(tab==='flagged'){
    const marked=k=>flags[k]||(notes[k]||'').trim();
    const top=TOP10.map((q,i)=>({k:'q:'+i,t:q.t,sec:'Top 10 questions'})).filter(i=>marked(i.k));
    const items=ITEMS.filter(i=>marked(i.k));
    h=top.length||items.length?`<ul class="items">${[...top,...items].map(i=>i.sev?itemRow(i,true):`<li><label><input type="checkbox" data-k="${i.k}" ${checked[i.k]?'checked':''}><span class="box"></span><span class="txt"><span class="t">${esc(i.t)}</span><span class="where">${i.sec}</span></span></label>${itemTools(i.k)}</li>`).join('')}</ul>`:'<p class="empty">Flag an item or add a note to see it here.</p>';
  }else if(tab==='online'){
    h='<p class="note-box">Insurance quotes, the sewer scope and the home inspection are not online checks. Do those before you waive conditions.</p><ul class="online">'+ONLINE.map(o=>`<li><label class="row"><input type="checkbox" data-k="${o.k}" ${checked[o.k]?'checked':''}><span class="box"></span>
      <span class="txt"><h3>${esc(o.t)}</h3><p class="what">${esc(o.w)}</p></span><span class="sev s${o.sev}">${SEV[o.sev]}</span></label>
      <p class="how">${esc(o.how)}</p><div class="links">${o.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener noreferrer">${esc(l[0])}</a>`).join('')}</div></li>`).join('')+'</ul>';
  }else if(tab==='rrsp'){
    h=rrspHTML();
  }else if(tab==='broker'){
    h=BROKER.map(brokerGroup).join('');
  }else if(tab==='budget'){
    h=budgetHTML();
  }else if(tab==='closing'){
    h=closingHTML();
  }else if(tab==='affordability'){
    h=affordabilityHTML();
  }else if(tab==='gta'){
    h=GTA.html();
  }else if(tab==='parcel'){
    h=parcelHTML();
  }else{
    h=DATA.map(s=>group(s.id,s.title,s.note,ITEMS.filter(i=>i.sid===s.id),false)).join('');
  }
  const checklist=TABS.some(t=>t.id===tab);
  $('#hero').hidden=!checklist;
  $('#reset').hidden=!checklist&&tab!=='broker'&&tab!=='rrsp';
  $('#tabs').hidden=!checklist;
  $('#view').innerHTML=h;
  if(tab==='budget'){
    updateBudget();
    if(!RM.matches){
      const bars=[...$('#view').querySelectorAll('.budget-table .bar i')], widths=bars.map(b=>b.style.width);
      bars.forEach(b=>{b.style.width='0';});
      void document.body.offsetWidth;
      bars.forEach((b,i)=>{b.style.transitionDelay=(200+i*50)+'ms';b.style.width=widths[i];
        b.addEventListener('transitionend',()=>{b.style.transitionDelay='';},{once:true});});
    }
  }
  if(tab==='rrsp')updateFhsa();
  if(tab==='closing')updateClosing();
  if(tab==='affordability')updateAffordability();
  if(tab==='gta')GTA.draw();
  $('#intro').textContent=INTRO[tab];
  document.querySelectorAll('[data-nav]').forEach(b=>{
    const active=b.dataset.nav===tab||(b.dataset.nav==='top'&&checklist);
    if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  document.querySelectorAll('[data-dropdown]').forEach(b=>b.classList.toggle('tool-active',TOOL_TABS.some(t=>t.id===tab)));
  document.querySelectorAll('#tabs button').forEach(b=>{
    if(b.dataset.nav===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  animateView();
  progress();
  updateRrspCounter();
}
let lastPct=0;
function progress(){
  const done=ITEMS.filter(i=>checked[i.k]).length, total=ITEMS.length, pct=Math.round(done/total*100);
  tween($('#pct'),pct,String,900); $('#bar').style.width=pct+'%';
  $('#big').classList.toggle('complete',pct===100);
  $('#logo').classList.toggle('lit',pct===100);
  lastPct=pct;
  $('#header-progress').textContent=`${done}/${total} Checked`;
  const q=TOP10.filter((_,i)=>checked['q:'+i]).length;
  $('#count').textContent=`${done} of ${total} checklist items checked, ${q} of 10 top questions answered`;
}

$('#tabs').innerHTML=TABS.map(t=>`<button data-nav="${t.id}">${t.label}</button>`).join('');
document.querySelectorAll('.dropdown-panel').forEach(panel=>panel.innerHTML=TOOL_TABS.map(t=>`<button class="nav-button" data-nav="${t.id}">${t.label}</button>`).join(''));
function closeMenus(){
  document.querySelectorAll('[data-dropdown]').forEach(b=>{b.setAttribute('aria-expanded','false');$('#'+b.getAttribute('aria-controls')).hidden=true;});
  $('#mobile-drawer').hidden=true;$('#mobile-menu').setAttribute('aria-expanded','false');$('#mobile-menu').setAttribute('aria-label','Open navigation menu');
}
document.querySelector('header').addEventListener('click',e=>{
  const menu=e.target.closest('#mobile-menu');
  if(menu){const expanded=menu.getAttribute('aria-expanded')==='true';closeMenus();if(!expanded){$('#mobile-drawer').hidden=false;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation menu');}return;}
  const dropdown=e.target.closest('[data-dropdown]');
  if(dropdown){const expanded=dropdown.getAttribute('aria-expanded')==='true';document.querySelectorAll('[data-dropdown]').forEach(b=>{b.setAttribute('aria-expanded','false');$('#'+b.getAttribute('aria-controls')).hidden=true;});if(!expanded){dropdown.setAttribute('aria-expanded','true');$('#'+dropdown.getAttribute('aria-controls')).hidden=false;}return;}
  const nav=e.target.closest('[data-nav]');
  if(nav){tab=nav.dataset.nav;store.set('hbc2.tab',tab);closeMenus();render();return;}
  if(e.target.closest('[data-export]')){closeMenus();printSummary();}
});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus();});
function printSummary(){
  const all=[...TOP10.map((q,i)=>({k:'q:'+i,t:q.t,sec:'Top 10 questions'})),...ITEMS,...ONLINE.map(o=>({k:o.k,t:o.t,sec:'Online research'})),...HBP.map((t,i)=>({k:'h:'+i,t,sec:'Home Buyers’ Plan'})),...BROKER.flatMap((g,gi)=>g.items.map((it,i)=>({k:`b:${gi}:${i}`,t:it[0],sec:g.title})))];
  const selected=all.filter(i=>checked[i.k]||(notes[i.k]||'').trim());
  $('#print-summary').innerHTML=`<h1>Home Buying Checklist</h1><p>${esc($('#property').value||'Property not specified')}</p><p>Checked items and notes</p>${selected.length?`<ul>${selected.map(i=>`<li><b>${checked[i.k]?'&#10003; ':''}${esc(i.t)}</b> <small>(${esc(i.sec)})</small>${notes[i.k]?`<br>Note: ${esc(notes[i.k])}`:''}</li>`).join('')}</ul>`:'<p>No checked items or notes yet.</p>'}`;
  window.print();
}
$('#view').addEventListener('click',e=>{
  if(e.target.closest('[data-open-parcel]')){tab='parcel';store.set('hbc2.tab',tab);render();window.scrollTo(0,0);return;}
  const flag=e.target.closest('[data-flag]');
  if(flag){const k=flag.dataset.flag;flags[k]=!flags[k];store.set('hbc2.flags',flags);flag.setAttribute('aria-pressed',String(flags[k]));flag.textContent=flags[k]?'Flagged':'Flag';return;}
  const preset=e.target.closest('[data-budget-preset]');
  if(preset){
    const slider=$('#'+preset.dataset.budgetTarget);
    slider.value=preset.dataset.budgetPreset;
    slider.dispatchEvent(new Event('input',{bubbles:true}));
    return;
  }
  const button=e.target.closest('[data-closing-option]');if(!button)return;
  const reference=button.closest('.rr-reference'), option=button.dataset.closingOption;
  reference.querySelectorAll('[data-closing-option]').forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'));
  reference.querySelectorAll('[data-closing-panel]').forEach(panel=>{panel.hidden=panel.dataset.closingPanel!==option;});
});
$('#view').addEventListener('change',e=>{
  if(e.target.id==='rrspDate'){store.set('hbc2.rrspStart',e.target.value);render();return;}
  if(e.target.dataset.gtaCity!==undefined){GTA.change(e);return;}
  if(e.target.dataset.closing){updateClosing();return;}
  const k=e.target.dataset.k;if(!k)return;
  checked[k]=e.target.checked;store.set('hbc2.checked',checked);
  const on=e.target.checked, box=e.target.nextElementSibling;
  const r=box.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
  if(on){replay(box,'pop');FX.burst(x,y,{n:14,power:4.5,size:.6,life:40});}
  const det=e.target.closest('details');
  if(det){const boxes=det.querySelectorAll('input[type=checkbox]');const n=[...boxes].filter(b=>b.checked).length;
    const tally=$('.tally',det);tally.textContent=n+'/'+boxes.length;replay(tally,'bump');det.classList.toggle('done',n===boxes.length);
    if(on&&n===boxes.length){FX.burst(x,y,{n:90,power:11});toast(`${$('h2',det).textContent}: all checked`);}}
  const before=lastPct;
  progress();
  if(on&&k.startsWith('q:')&&TOP10.every((_,i)=>checked['q:'+i])){FX.rain();toast('All 10 top questions answered');}
  else if(on&&before<100&&lastPct===100){FX.rain(260);toast('Every checklist item is checked');}
});
$('#view').addEventListener('input',e=>{
  if(e.target.dataset.gtaGlobal){GTA.input(e);return;}
  if(e.target.dataset.fhsa){updateFhsa();return;}
  if(e.target.dataset.closing){updateClosing();return;}
  if(e.target.id==='affordability-down-payment'){
    const saved=store.get('hbc2.budget',{});
    store.set('hbc2.budget',{...(saved&&typeof saved==='object'?saved:{}),downPayment:Number(e.target.value)});
    updateAffordability();
    return;
  }
  if(e.target.id==='affordability-annual-income'){
    const annualIncome=normalizeAffordabilityIncome(Number(e.target.value));
    store.set('hbc2.affordability.annualIncome',annualIncome);
    updateAffordability();
    return;
  }
  if(e.target.id==='annual-tax')e.target.setCustomValidity('');
  if(e.target.dataset.budget){
    if(e.target.id==='property-tax')$('#annual-tax').value=Number(e.target.value)*12;
    updateBudget();
    saveBudget();
    return;
  }
  const n=e.target.dataset&&e.target.dataset.n;if(!n)return;notes[n]=e.target.value;store.set('hbc2.notes',notes);
});
$('#view').addEventListener('submit',e=>{
  if(e.target.id!=='annual-tax-form')return;
  e.preventDefault();
  const annualTax=$('#annual-tax'), raw=annualTax.value.trim();
  const validFormat=/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw);
  const amount=Number(raw.replace(/,/g,''));
  const max=Number(annualTax.dataset.max);
  annualTax.setCustomValidity(validFormat&&Number.isFinite(amount)&&amount<=max?'':`Enter a yearly tax amount up to ${money(max)}, using commas only as thousands separators.`);
  if(!e.target.reportValidity())return;
  $('#property-tax').value=Math.round(amount/12);
  updateBudget();
  saveBudget();
});
$('#view').addEventListener('toggle',e=>{const id=e.target.dataset&&e.target.dataset.id;if(!id)return;
  e.target.open?open.add(id):open.delete(id);store.set('hbc2.open',[...open]);},true);
$('#reset').addEventListener('click',()=>{if(confirm('Clear every checkmark?')){checked={};store.set('hbc2.checked',checked);render();}});
const prop=$('#property');prop.value=store.get('hbc2.property','');prop.addEventListener('input',()=>store.set('hbc2.property',prop.value));
document.documentElement.dataset.theme=store.get('hbc2.theme','dark');
function updateThemeButton(){
  const light=document.documentElement.dataset.theme==='light', button=$('#theme');
  button.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
  button.innerHTML=light?'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>':'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>';
}
updateThemeButton();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleRrspCounter();});
addEventListener('storage',e=>{if(e.key==='hbc2.rrspStart'){if(tab==='rrsp')render();else updateRrspCounter();}});
$('#theme').addEventListener('click',e=>{
  const apply=()=>{const n=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=n;store.set('hbc2.theme',n);updateThemeButton();};
  if(!document.startViewTransition||RM.matches){apply();return;}
  const r=e.currentTarget.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
  const rad=Math.hypot(Math.max(cx,innerWidth-cx),Math.max(cy,innerHeight-cy));
  document.startViewTransition(apply).ready.then(()=>document.documentElement.animate(
    {clipPath:[`circle(0px at ${cx}px ${cy}px)`,`circle(${rad}px at ${cx}px ${cy}px)`]},
    {duration:650,easing:'cubic-bezier(.6,0,.2,1)',pseudoElement:'::view-transition-new(root)'}));
});
render();
scheduleRrspCounter();
