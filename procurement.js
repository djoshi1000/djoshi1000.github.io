(() => {
  const rows = [
    {id:"AIR2022",year:"2022",product:"Aerial imagery",value:null,events:0,orgs:0,local:null,federal:null},
    {id:"AIR2024",year:"2024",product:"Aerial imagery",value:630000,events:3,orgs:17,local:null,federal:null},
    {id:"LIDAR2024",year:"2024",product:"LiDAR",value:2828735,events:2,orgs:18,local:1764480,federal:1064255},
    {id:"AIR2026",year:"2026",product:"Aerial imagery",value:null,events:1,orgs:0,local:null,federal:null}
  ];
  const year=document.getElementById("demo-year"), product=document.getElementById("demo-product");
  if (!year || !product) return;
  const money=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
  const compact=n=>n===null?"Not reported":n>=1000000?"$"+(n/1000000).toFixed(2)+"M":money.format(n);
  function render(){
    const selected=rows.filter(r=>(year.value==="all"||r.year===year.value)&&(product.value==="all"||r.product===product.value));
    const sum=(field,rs=selected)=>rs.some(r=>r[field]!==null)?rs.reduce((s,r)=>s+(r[field]??0),0):null;
    const both=selected.some(r=>r.id==="AIR2024")&&selected.some(r=>r.id==="LIDAR2024");
    const org=selected.reduce((s,r)=>s+r.orgs,0)-(both?6:0);
    const set=(id,value)=>document.getElementById("demo-"+id).textContent=value;
    set("programs",selected.length);set("value",compact(sum("value")));
    set("events",selected.reduce((s,r)=>s+r.events,0));
    set("local",compact(sum("local")));set("federal",compact(sum("federal")));
    set("orgs",org);
    const bars=document.getElementById("demo-bars");bars.replaceChildren();
    for(const name of ["Aerial imagery","LiDAR"]){
      const subset=selected.filter(r=>r.product===name);
      if(!subset.length)continue;
      const value=sum("value",subset);
      const row=document.createElement("div");row.className="demo-bar-row";
      const label=document.createElement("span");label.textContent=name;
      const track=document.createElement("div");track.className="demo-bar-track";
      const fill=document.createElement("div");fill.className="demo-bar-fill";fill.style.width=(value===null?0:100*value/3000000)+"%";
      track.append(fill);const amount=document.createElement("strong");amount.textContent=compact(value);
      row.append(label,track,amount);bars.append(row);
    }
    if(!selected.length) bars.textContent="No matching programs.";
    set("coverage",selected.filter(r=>r.value!==null).length+" of "+selected.length+" selected programs have reported values. Organization and event totals count documented records only; a zero does not establish absence of actual participation.");
  }
  year.addEventListener("change",render);product.addEventListener("change",render);
  document.getElementById("demo-reset").addEventListener("click",()=>{year.value=product.value="all";render()});
  render();
})();
