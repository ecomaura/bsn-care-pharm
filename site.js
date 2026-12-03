const P=document.body.dataset.page,WA='https://wa.me/2348080111188',HI='?text=Hello%20BSN%20Care%20Pharm';
const N=[['index','Home'],['about','About'],['services','Services'],['contact','Contact']];
const cap=(a,b)=>`<svg viewBox="0 0 80 32" aria-hidden="true"><path d="M18 2H40V30H18a14 14 0 0 1 0-28z" fill="${a}" stroke="#0C2B28" stroke-opacity=".3" stroke-width="1.5"/><path d="M40 2H62a14 14 0 0 1 0 28H40z" fill="${b}" stroke="#0C2B28" stroke-opacity=".3" stroke-width="1.5"/><path d="M22 7H38" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></svg>`;
const S=[
['generic','Generic Products','Professional pharmaceutical products supplied to global standards.','#0F5C54','#F6F9F8'],
['speciality','Speciality Products','Innovative, reliable therapeutic products for varied healthcare needs.','#B8650C','#F6F9F8'],
['packaging','Packaging Machinery and Spares','Machinery and spare parts that keep supply chains moving across international markets.','#0C2B28','#8FB8B0'],
['api','API, Chemicals & Semi-Finished Formulations','Active ingredients, chemicals and semi-finished formulations for manufacturers.','#8FB8B0','#0F5C54'],
['nutraceuticals','Nutraceuticals','Nutraceutical products supplied within strict global compliance and regulatory standards.','#B8650C','#E1EEEA'],
['regulatory','Regulatory Services','Licensing and regulatory support, and lasting relationships with institutions worldwide.','#0F5C54','#B8650C']];
document.body.insertAdjacentHTML('afterbegin',`<header class="hd"><a class="logo" href="index.html" aria-label="BSN Care Pharm home">${cap('#0F5C54','#B8650C')}<b>BSN CARE PHARM<small>Pharmaceutical services &amp; consultancy</small></b></a><nav id="nv" aria-label="Main">${N.map(n=>`<a href="${n[0]}.html"${P==n[0]?' aria-current="page"':''}>${n[1]}</a>`).join('')}</nav><a class="btn sm" href="${WA+HI}" target="_blank" rel="noopener">WhatsApp us</a><button class="mb" aria-label="Menu" aria-expanded="false" onclick="nv.classList.toggle('open');this.setAttribute('aria-expanded',nv.classList.contains('open'))">Menu</button></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="ft"><div class="w"><div class="fg"><div><h3>BSN CARE PHARM LTD</h3><p>Pharmaceutical services and consultancy, formed as a joint venture of industry veterans from different nationalities.</p></div><div><h3>Pages</h3>${N.map(n=>`<a href="${n[0]}.html">${n[1]}</a>`).join('')}</div><div><h3>Distributed from</h3><a href="https://maps.google.com/?q=20+Ogunaaike+Street+Shomolu+Palmgrove+Lagos">20, Ogunaaike Street, Shomolu, Palmgrove, Lagos State</a><a href="mailto:bsncare@gmail.com">bsncare@gmail.com</a><a href="tel:+2348080111188">+234-8080111188</a></div></div><div class="cp">&copy; ${new Date().getFullYear()} BSN CARE PHARM LTD. All rights reserved.</div></div></footer>`);
const pk=document.getElementById('pk');
if(pk)pk.innerHTML=S.map((s,i)=>`<a class="pocket" style="--i:${i}" href="services.html#${s[0]}"><span class="dome">${cap(s[3],s[4])}</span>${s[1]}</a>`).join('');
const sg=document.getElementById('sg');
if(sg)sg.innerHTML=S.map(s=>`<div class="row"><div><h3>${s[1]}</h3></div><p>${s[2]}</p><a class="btn sm alt" href="services.html#${s[0]}">Details</a></div>`).join('');
const sl=document.getElementById('sl');
if(sl)sl.innerHTML=S.map(s=>`<div class="row" id="${s[0]}"><div>${cap(s[3],s[4]).replace('<svg','<svg class="cap"')}<h3>${s[1]}</h3></div><p>${s[2]}</p><a class="btn sm" target="_blank" rel="noopener" href="${WA}?text=${encodeURIComponent('Hello, I would like to enquire about '+s[1])}">Enquire on WhatsApp</a></div>`).join('');
const cf=document.getElementById('cf');
if(cf)cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);open(`${WA}?text=${encodeURIComponent(`Hello BSN Care Pharm,\nName: ${f.get('n')}\nEmail: ${f.get('e')}\n\n${f.get('m')}`)}`,'_blank')};
