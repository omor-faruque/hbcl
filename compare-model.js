const CompareModel = (() => {
  const maxAmount=1000000000;
  function amount(value,allowZero=true){
    if(typeof value!=='string'&&typeof value!=='number')return null;
    if(String(value).trim()==='')return null;
    const n=Number(value);
    return Number.isFinite(n)&&n>=0&&n<=maxAmount&&(allowZero||n>0)?n:null;
  }
  function rank(properties,years){
    if(!Number.isInteger(years)||years<0||years>50)return null;
    const complete=[];
    properties.forEach((p,index)=>{
      const price=amount(p.price,false), tax=amount(p.tax);
      const condo=p.condo==null||String(p.condo).trim()===''?0:amount(p.condo);
      if(typeof p.address!=='string'||!p.address.trim()||price===null||tax===null||condo===null)return;
      const annual=tax+12*condo;
      complete.push({index,annual,total:Math.round((price+years*annual)*100)/100});
    });
    complete.sort((a,b)=>a.total-b.total||a.index-b.index);
    complete.forEach((item,i)=>{item.rank=i>0&&item.total===complete[i-1].total?complete[i-1].rank:i+1;});
    return complete;
  }
  return {rank};
})();
if(typeof module!=='undefined')module.exports=CompareModel;
