const GTA = (() => {
  const defaults = {
    global:{share:40,tds:44,rate:4.4,years:25,down:20,maint:1,fixed:510,debt:0,taxrate:24,grocery:1300,other:1500,gdp:1.8,inflation:2.3},
    cities:[
      {name:'Scarborough',income:105000,ptax:.76,market:1000000,gi:1},
      {name:'East York',income:110000,ptax:.76,market:1150000,gi:1},
      {name:'Ajax',income:138000,ptax:1.30,market:950000,gi:.98},
      {name:'Pickering',income:136000,ptax:1.20,market:1000000,gi:.98}
    ]
  };
  const previousDefaultIncomeSets=[
    [95000,100000,128000,126000],
    [122250,122250,122250,122250]
  ];
  const controls = [
    ['share','Share of gross income for housing','%',25,50,1],
    ['tds','Maximum total debt share','%',30,50,1],
    ['rate','Mortgage rate','%',2,8,.05],
    ['years','Amortization','years',15,30,5],
    ['down','Down payment','%',5,40,1],
    ['maint','Annual maintenance','% of value',.5,2,.1],
    ['fixed','Utilities and insurance','/ month',300,1000,10],
    ['debt','Other debt payments','/ month',0,3000,50],
    ['taxrate','Income tax and payroll deductions','%',10,40,1],
    ['grocery','Groceries, family of four','/ month',600,2500,25],
    ['other','Transport and other essentials','/ month',500,4000,50],
    ['gdp','Real GDP growth','%',-1,4,.1],
    ['inflation','Inflation','%',0,6,.1]
  ];
  let state;
  function load(){
    if(state)return;
    const saved=store.get('hbc2.gta',null);
    const valid=saved && controls.every(([key,,,min,max])=>Number.isFinite(saved.global?.[key])&&saved.global[key]>=min&&saved.global[key]<=max)
      && Array.isArray(saved.cities)&&saved.cities.length===defaults.cities.length
      && saved.cities.every((c,i)=>c.name===defaults.cities[i].name&&c.gi===defaults.cities[i].gi&&['income','ptax','market'].every(key=>Number.isFinite(c[key])&&c[key]>=0&&c[key]<=(key==='ptax'?100:1000000000)));
    if(saved&&!valid)toast('Saved GTA model inputs were invalid; defaults restored');
    state=valid?saved:structuredClone(defaults);
    if(valid&&previousDefaultIncomeSets.some(incomes=>state.cities.every((city,i)=>city.income===incomes[i]))){
      state.cities.forEach((city,i)=>{city.income=defaults.cities[i].income;});
      store.set('hbc2.gta',state);
    }
  }
  function factor(g,rate){
    const monthly=Math.expm1(Math.log1p(rate/200)/6);
    return monthly===0?1/(g.years*12):monthly/-Math.expm1(-g.years*12*Math.log1p(monthly));
  }
  function price(g,c,income,rate){
    const budget=Math.min(income*g.share/1200,income*g.tds/1200-g.debt);
    const perDollar=(1-g.down/100)*factor(g,rate)+(c.ptax+g.maint)/1200;
    return Math.max(0,(budget-g.fixed)/perDollar);
  }
  function calculate(g,c){
    const fair=price(g,c,c.income,g.rate), f=factor(g,g.rate);
    const budget=Math.min(c.income*g.share/1200,c.income*g.tds/1200-g.debt);
    const mortgage=fair*(1-g.down/100)*f, tax=fair*c.ptax/1200, maintenance=fair*g.maint/1200;
    const housing=mortgage+tax+maintenance+g.fixed;
    const net=c.income*(1-g.taxrate/100)/12, groceries=g.grocery*c.gi;
    const monthly={mortgage,tax,maintenance,housing,net,groceries,left:net-housing-g.debt-groceries-g.other};
    const perDollar=(1-g.down/100)*f+(c.ptax+g.maint)/1200;
    const needed=Math.max((c.market*perDollar+g.fixed)*1200/g.share,(c.market*perDollar+g.fixed+g.debt)*1200/g.tds);
    return {fair,budget,monthly,needed,
      binding:c.income*g.share/1200<=c.income*g.tds/1200-g.debt?'housing share':'total debt limit',
      sensitivity:[-1,0,1,2].map(d=>({rate:g.rate+d,price:price(g,c,c.income,g.rate+d)})),
      projection:[0,1,2,3,4,5].map(year=>({year,price:price(g,c,c.income*Math.pow(1+(g.gdp+g.inflation)/100,year),g.rate)}))};
  }
  function html(){
    load();
    return `<section aria-labelledby="gta-title">
      <h1 id="gta-title" class="workspace-heading">East GTA affordability model</h1>
      <p class="muted">Estimate what household incomes can support for a 3-bedroom, 2-bathroom home in Scarborough, East York, Ajax and Pickering. These illustrative inputs are not current market data or a valuation.</p>
      <details class="model-assumptions"><summary><h2>Model assumptions</h2><span class="chev"></span></summary>
        <div class="model-controls">${controls.map(([key,label,unit,min,max,step])=>`<label class="model-control" for="gta-${key}">${label}<output id="gta-value-${key}">${state.global[key]} ${unit}</output><input id="gta-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${state.global[key]}" data-gta-global="${key}"></label>`).join('')}</div>
      </details>
      <p class="note-box">The model uses the lower of the housing and total-debt limits, Canadian semi-annual mortgage compounding, and estimated tax and maintenance. Groceries and other essentials affect cash left over, not the supported price. Mortgage default insurance premiums, closing costs, stress testing and other lender requirements are excluded. Verify all inputs and consult a professional.</p>
      <div id="gta-results"></div>
    </section>`;
  }
  function cityHTML(c,i,open){
    const g=state.global,r=calculate(g,c),m=r.monthly;
    const difference=r.fair>0?(c.market/r.fair-1)*100:null;
    const verdict=difference===null?'A price comparison is unavailable because the supported price is $0.':`Assumed market price is ${Math.abs(difference).toFixed(0)}% ${difference>=0?'above':'below'} the supported price.`;
    const maxPrice=Math.max(r.fair,c.market);
    const costs=[['Mortgage',m.mortgage],['Property tax',m.tax],['Maintenance',m.maintenance],['Utilities and insurance',g.fixed]];
    const detail=(name)=>open.has(name)?'open':'';
    const fields=[['income','Annual household income (CAD)',1000000000],['ptax','Annual property tax rate (%)',100],['market','Assumed market price (CAD)',1000000000]];
    return `<article class="model-city">
      <div class="model-city-heading"><div><h2>${esc(c.name)}</h2><span class="muted">Income-supported price</span></div><strong>${money(r.fair)}</strong></div>
      <p>${verdict} <span class="muted">Market: ${money(c.market)}</span></p>
      ${r.fair===0?'<p class="muted">After fixed housing costs, no positive price is supported.</p>':''}
      <div class="model-price-bar" aria-hidden="true"><i style="width:${maxPrice?r.fair/maxPrice*100:0}%"></i><span style="left:${maxPrice?c.market/maxPrice*100:0}%"></span></div>
      <p class="model-chart-label">Bar: supported price &middot; Marker: assumed market price</p>
      <div class="model-cost-bar" aria-hidden="true">${costs.map(([label,amount],index)=>`<i class="model-cost-${index}" style="width:${m.housing?amount/m.housing*100:0}%"></i>`).join('')}</div>
      <div class="model-legend">${costs.map(([label,amount],index)=>`<span><i class="model-cost-${index}" aria-hidden="true"></i>${label}: ${money(amount)}</span>`).join('')}</div>
      <div class="model-stats"><div><b>${money(m.housing)}</b><span>Housing / month</span></div><div><b>${money(r.fair*g.down/100)}</b><span>Down payment</span></div><div><b>${money(m.left)}</b><span>Left after essentials / month</span></div><div><b>${money(r.needed)}</b><span>Income needed at market price</span></div></div>
      <details data-gta-detail="why-${i}" ${detail('why-'+i)}><summary><h3>How this price is calculated</h3><span class="chev"></span></summary>
        <p>Annual household income of ${money(c.income)} gives a monthly housing budget of ${money(r.budget)}, limited by the ${r.binding}. After ${money(g.fixed)} in utilities and insurance, the remainder supports the mortgage, property tax and maintenance.</p>
        <p>At the supported price, monthly costs are ${money(m.mortgage)} for the mortgage, ${money(m.tax)} for property tax, ${money(m.maintenance)} for maintenance and ${money(g.fixed)} for utilities and insurance. Estimated net income is ${money(m.net)} per month; groceries are ${money(m.groceries)}, other essentials ${money(g.other)} and other debt ${money(g.debt)}.</p>
      </details>
      <details data-gta-detail="outlook-${i}" ${detail('outlook-'+i)}><summary><h3>Rate sensitivity and five-year outlook</h3><span class="chev"></span></summary>
        <div class="model-table-wrap"><table class="rr-table"><caption>Estimated supported price at different mortgage rates</caption><thead><tr><th>Rate</th>${r.sensitivity.map(s=>`<th>${Number(s.rate.toFixed(2))}%</th>`).join('')}</tr></thead><tbody><tr><th>Price</th>${r.sensitivity.map(s=>`<td>${money(s.price)}</td>`).join('')}</tr></tbody></table>
        <table class="rr-table"><caption>Illustrative income growth at GDP plus inflation; not a forecast of market prices</caption><thead><tr><th>Year</th>${r.projection.map(p=>`<th>${p.year}</th>`).join('')}</tr></thead><tbody><tr><th>Price</th>${r.projection.map(p=>`<td>${money(p.price)}</td>`).join('')}</tr></tbody></table></div>
      </details>
      <details data-gta-detail="edit-${i}" ${detail('edit-'+i)}><summary><h3>Edit ${esc(c.name)} inputs</h3><span class="chev"></span></summary>
        <div class="model-city-inputs">${fields.map(([key,label,max])=>`<label class="field">${label}<input type="number" min="0" max="${max}" step="any" required data-gta-city="${i}" data-gta-field="${key}" value="${c[key]}"></label>`).join('')}</div>
        <p class="muted model-error" role="status"></p>
      </details>
    </article>`;
  }
  function draw(){
    const results=$('#gta-results');
    const existing=[...results.querySelectorAll('details[data-gta-detail]')];
    const open=new Set(existing.filter(d=>d.open).map(d=>d.dataset.gtaDetail));
    const drafts=[...results.querySelectorAll('[data-gta-city]')].map(input=>({city:input.dataset.gtaCity,field:input.dataset.gtaField,value:input.value}));
    const errors=[...results.querySelectorAll('.model-error')].map(error=>error.textContent);
    if(!existing.length)state.cities.forEach((_,i)=>open.add('why-'+i));
    results.innerHTML=state.cities.map((c,i)=>cityHTML(c,i,open)).join('');
    drafts.forEach(({city,field,value})=>{$(`[data-gta-city="${city}"][data-gta-field="${field}"]`,results).value=value;});
    results.querySelectorAll('.model-error').forEach((error,i)=>{error.textContent=errors[i]||'';});
  }
  function input(e){
    const key=e.target.dataset.gtaGlobal;
    if(!key)return;
    state.global[key]=Number(e.target.value);
    const unit=controls.find(control=>control[0]===key)[2];
    $('#gta-value-'+key).textContent=e.target.value+' '+unit;
    store.set('hbc2.gta',state);
    draw();
  }
  function change(e){
    const input=e.target;
    if(input.dataset.gtaCity===undefined)return;
    const detail=input.closest('details'), error=$('.model-error',detail), fields=[...detail.querySelectorAll('[data-gta-city]')];
    if(fields.some(field=>!field.value||!field.validity.valid||!Number.isFinite(Number(field.value)))){
      error.textContent='Enter non-negative values: up to $1 billion for income and price, and 100% for property tax.';return;
    }
    error.textContent='';
    fields.forEach(field=>{state.cities[Number(field.dataset.gtaCity)][field.dataset.gtaField]=Number(field.value);});
    store.set('hbc2.gta',state);
    draw();
  }
  return {html,draw,input,change,calculate,defaults};
})();
if(typeof module!=='undefined')module.exports=GTA;
