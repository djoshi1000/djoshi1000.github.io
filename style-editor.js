(() => {
 const groups=window.THEME_GROUPS, defaults=Object.fromEntries(Object.values(groups).flat().map(t=>[t.name,t.value]));
 let values={...defaults};
 const root=document.getElementById('controls'),frame=document.getElementById('frame'),status=document.getElementById('status');
 const push=()=>frame.contentWindow?.postMessage({kind:'portfolio-theme-preview',values},'*');
 function setValue(key,value){if(/[;{}]/.test(value)||value.length>249)return;values[key]=value;push()}
 function build(){
  root.replaceChildren();
  for(const [group,tokens] of Object.entries(groups)){
   const details=document.createElement('details');details.open=group==='Fonts'||group==='Typography'||group==='Colors';
   const summary=document.createElement('summary');summary.textContent=group;details.append(summary);
   for(const token of tokens){
    const label=document.createElement('label');label.className='control';
    const caption=document.createElement('span');caption.textContent=token.label;
    const row=document.createElement('div');row.className='colorrow';
    const input=document.createElement('input');input.type='text';input.value=values[token.name];input.setAttribute('aria-label',token.label);if(group==='Fonts')input.setAttribute('list','font-options');
    let swatch;
    if(group==='Colors'){
      swatch=document.createElement('input');swatch.type='color';swatch.setAttribute('aria-label',token.label+' color picker');
      swatch.value=/^#[0-9a-f]{6}/i.test(input.value)?input.value.slice(0,7):'#000000';
      swatch.addEventListener('input',()=>{input.value=swatch.value;setValue(token.name,swatch.value)});
      row.append(swatch);
    }
    input.addEventListener('input',()=>{setValue(token.name,input.value);if(swatch&&/^#[0-9a-f]{6}$/i.test(input.value))swatch.value=input.value});
    row.append(input);label.append(caption,row);details.append(label);
   }
   root.append(details);
  }
  push();
 }
 function importCSS(text){
  for(const k of Object.keys(defaults)){
   const match=text.match(new RegExp('--'+k+'\\s*:\\s*([^;{}]+);'));
   if(match)values[k]=match[1].trim();
  }
  build();
 }
 function css(){return '/* Portfolio theme — replace theme.css with this file. */\n:root {\n'+Object.entries(groups).map(([g,ts])=>'  /* '+g+' */\n'+ts.map(t=>'  --'+t.name+': '+values[t.name]+';').join('\n')).join('\n\n')+'\n}\n'}
 document.getElementById('download').onclick=()=>{const url=URL.createObjectURL(new Blob([css()],{type:'text/css'}));const a=document.createElement('a');a.href=url;a.download='theme.css';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Downloaded theme.css. Replace the original file to apply permanently.'};
 document.getElementById('reset').onclick=()=>{values={...defaults};build();status.textContent='Original defaults restored.'};
 document.getElementById('load').onchange=async e=>{const f=e.target.files[0];if(f){importCSS(await f.text());status.textContent='Theme loaded from '+f.name}};
 document.getElementById('page').onchange=e=>{frame.src=e.target.value};
 frame.addEventListener('load',push);
 document.getElementById('mobile').onclick=e=>{const active=document.getElementById('preview').classList.toggle('small');e.target.textContent=active?'Full width':'Mobile width'};
 build();
 if(location.protocol!=='file:')fetch('theme.css',{cache:'no-store'}).then(r=>{if(r.ok)return r.text()}).then(t=>{if(t)importCSS(t)}).catch(()=>{});
})();
