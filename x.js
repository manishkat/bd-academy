// Interactive tools, architecture lessons and hands-on labs. Loaded after m8.js.
(function(){
const S={get(k,d){try{return JSON.parse(localStorage.getItem('bda-x-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('bda-x-'+k,JSON.stringify(v))}catch(e){}}};
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Math.round(n).toLocaleString('en-AU');
const find=id=>L.find(l=>l.id===id);
const addTo=(id,html,before)=>{const l=find(id);if(!l)return;const k=before||'<div class="key">';const i=l.body.indexOf(k);l.body=i<0?l.body+html:l.body.slice(0,i)+html+l.body.slice(i)};
const W=n=>`<div class="w" data-w="${n}"></div>`;

/* styles */
const css=`
.w{border:2px solid var(--blue);border-radius:12px;padding:18px 20px;margin:22px 0;background:var(--bg)}
.w>h4{font-size:19px;margin:0 0 4px;color:var(--blue)}
.w .sub{color:var(--mute);font-size:15px;margin:0 0 12px}
.btns{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.bt{min-height:44px;padding:8px 14px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:15.5px Literata,serif;cursor:pointer}
.bt:hover{border-color:var(--blue)}
.bt.on{background:var(--blue);color:#fff;border-color:var(--blue)}
.bt.go{background:var(--red);color:#fff;border-color:var(--red)}
.out{background:var(--soft);border-radius:8px;padding:12px 14px;margin-top:12px}
.big{font-size:clamp(28px,5vw,40px);font-weight:700;line-height:1.1}
.okc{color:var(--ok)}.badc{color:var(--red)}
.srow{display:grid;grid-template-columns:11em minmax(0,1fr) 5.5em;gap:10px;align-items:center;padding:5px 0;border-bottom:1px solid var(--line);font-size:15px}
.srow i{display:block;height:26px;border-radius:4px}
.fld{display:grid;gap:4px;margin:8px 0}
.fld label{font-weight:600;font-size:15px}
.fld input,.fld select,.fld textarea{font:16px Literata,serif;padding:9px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink);min-height:44px;width:100%}
.grid2w{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px}
.mail{border:1px solid var(--line);border-radius:8px;font-size:15.5px}
.mail .hd{background:var(--soft);padding:10px 14px;border-bottom:1px solid var(--line)}
.mail .bd{padding:12px 14px}
.fl{cursor:pointer;border-bottom:2px dotted var(--mute)}
.fl.hit{background:var(--rtint);border-bottom-color:var(--red)}
.chat{display:grid;gap:8px;margin:10px 0}
.chat .them,.chat .me{padding:10px 14px;border-radius:10px;max-width:88%}
.chat .them{background:var(--soft);justify-self:start}
.chat .me{background:var(--tint);justify-self:end}
.fb{font-size:15px;margin:4px 0 0}
.zone{cursor:pointer}
.zone:hover rect,.zone.sel rect{stroke:var(--red);stroke-width:3}
.didl{display:grid;gap:4px}
.didl button{text-align:left;min-height:46px;border:0;border-radius:6px;color:#fff;font:600 16px Literata,serif;cursor:pointer;padding:8px 14px}
.didl button.sel{outline:3px solid var(--red);outline-offset:2px}
.labsteps{list-style:none;padding:0;counter-reset:s}
.labsteps li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;padding:10px 0;border-bottom:1px solid var(--line);counter-increment:s}
.labsteps li input{width:22px;height:22px;margin-top:4px;accent-color:var(--ok)}
.labsteps li.dn>div{color:var(--mute);text-decoration:line-through}
.labmeta{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}
.labmeta span{background:var(--tint);color:var(--blue);border-radius:4px;padding:3px 10px;font-size:14px}
.warn{border-left:4px solid #b7791f;background:light-dark(#fdf6e7,#2a2212);padding:10px 16px;border-radius:0 8px 8px 0;margin:14px 0}
.dg{max-width:900px}
@media(max-width:600px){.grid2w{grid-template-columns:minmax(0,1fr)}.srow{grid-template-columns:7em minmax(0,1fr) 4.5em;font-size:14px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- widgets ---------- */
const M={};

M.stack=el=>{
 const layers=['Data','Identity and access','Applications','Runtime and middleware','Operating system','Virtualisation','Servers and storage','Networking','Physical data centre'];
 const cut={'On-premises':9,'IaaS':5,'PaaS':3,'SaaS':2};
 const ex={'On-premises':'Your own server room: Exchange server, file server, VMware hosts.','IaaS':'Amazon EC2 or Azure Virtual Machines. You still patch Windows and configure firewalls.','PaaS':'Azure App Service, Amazon RDS, Azure SQL. The provider patches the OS and database engine.','SaaS':'Microsoft 365, Salesforce, Xero. You only manage users, settings and data.'};
 const svc={'On-premises':'Infrastructure modernisation, backup, patching, migration assessment','IaaS':'Landing zone, hardening, patch management, backup, cost optimisation','PaaS':'Secure configuration, identity, monitoring, data protection','SaaS':'Microsoft 365 security, conditional access, Microsoft 365 backup, data loss prevention'};
 let m=S.get('stack','IaaS');
 const draw=()=>{el.innerHTML=`<h4>Who manages what? Pick a model</h4><p class="sub">Red = the customer must secure and run it. Blue = the cloud provider does.</p>
 <div class="btns">${Object.keys(cut).map(k=>`<button class="bt ${k===m?'on':''}" data-k="${k}">${k}</button>`).join('')}</div>
 ${layers.map((x,i)=>{const you=i<cut[m];return `<div class="srow"><span>${x}</span><i style="background:${you?'var(--red)':'var(--tint)'}"></i><b class="${you?'badc':''}" style="${you?'':'color:var(--blue)'}">${you?'Customer':'Provider'}</b></div>`}).join('')}
 <div class="out"><b>Example:</b> ${ex[m]}<br><b>Customer still owns:</b> ${cut[m]} of 9 layers.<br><b>What a partner like SnowShine sells here:</b> ${svc[m]}</div>`;
 el.querySelectorAll('.bt').forEach(b=>b.onclick=()=>{m=b.dataset.k;S.set('stack',m);draw()})};
 draw();
};

M.packet=el=>{
 const N=[['Laptop',70],['Switch',200],['Firewall',330],['Internet',460],['Cloud edge',590],['App',720]];
 const steps=[
  [0,'You open portal.harbour.example.com.au on a laptop at the clinic.','Device hardening, EDR on the laptop.','"What protects your laptops if someone clicks a bad link?"'],
  [6,'The laptop asks a DNS resolver for the site’s IP address.','DNS filtering blocks known malicious domains before any connection.','"Do you filter DNS or web traffic for staff?"'],
  [1,'The request travels across the office LAN through the switch, often on a separate VLAN.','Network segmentation stops an infected PC reaching servers.','"Are servers on a separate network from staff PCs?"'],
  [2,'The firewall checks its rules: outbound HTTPS on port 443 is allowed. It translates the private IP to the public one (NAT).','Next-generation firewall inspects traffic and blocks threats.','"How old is your firewall, and who manages it?"'],
  [3,'Traffic crosses the internet inside an encrypted TLS tunnel.','Encryption in transit protects data from eavesdropping.','"Do remote staff connect through VPN or Zero Trust access?"'],
  [4,'At the cloud, a web application firewall and security group only allow port 443 from the internet.','WAF blocks web attacks; security groups close every other port.','"Who reviews your cloud firewall rules?"'],
  [5,'The app asks Microsoft Entra ID to sign the user in with MFA, then reads the database and replies.','Identity and MFA stop stolen passwords working.','"Is MFA on for every user and every admin?"'],
  [0,'The response returns the same way. Every hop wrote a log that can be sent to a SIEM.','Central logging lets a SOC spot attacks.','"Who looks at your security logs at 2 am?"']];
 let i=0,timer=null;
 const draw=()=>{const s=steps[i];
  const node=(lab,x,y,k)=>{const a=k===s[0];return `<g><rect x="${x-55}" y="${y-26}" width="110" height="52" rx="8" fill="${a?'var(--red)':'var(--soft)'}" stroke="${a?'var(--red)':'var(--line)'}" stroke-width="2"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="600" fill="${a?'#fff':'var(--ink)'}" ${a?'stroke="none"':''}>${lab}</text></g>`};
  el.innerHTML=`<h4>Follow one web request, hop by hop</h4><p class="sub">Step ${i+1} of ${steps.length}. Each hop is a place a security control lives, and a question you can ask.</p>
  <div class="scroll"><svg viewBox="0 0 790 230" class="dg" style="min-width:600px" role="img" aria-label="Network path from laptop to cloud app">
  <path d="M125 160H145M255 160H275M385 160H405M515 160H535M645 160H665" stroke="var(--blue)" stroke-width="4"/>
  <path d="M200 134V96" stroke="var(--line)" stroke-width="3" stroke-dasharray="6 5"/>
  ${N.map(([n,x],k)=>node(n,x,160,k)).join('')}
  ${node('DNS',200,70,6)}
  </svg></div>
  <div class="out"><b>What happens:</b> ${s[1]}<br><b>Security control:</b> ${s[2]}<br><b>Ask the customer:</b> <i>${s[3]}</i></div>
  <div class="btns"><button class="bt" data-a="p">Previous</button><button class="bt go" data-a="n">Next hop</button><button class="bt" data-a="auto">${timer?'Pause':'Play all'}</button></div>`;
  el.querySelector('[data-a=p]').onclick=()=>{i=(i+steps.length-1)%steps.length;draw()};
  el.querySelector('[data-a=n]').onclick=()=>{i=(i+1)%steps.length;draw()};
  el.querySelector('[data-a=auto]').onclick=()=>{if(timer){clearInterval(timer);timer=null}else{timer=setInterval(()=>{if(!el.isConnected){clearInterval(timer);return}i=(i+1)%steps.length;draw()},2600)}draw()};
 };
 draw();
};

M.phish=el=>{
 const F=['The sender domain is micros0ft-support.co, with a zero instead of an o. Microsoft does not send from look-alike domains.','Urgency and threat ("deleted in 2 hours") pushes people to act without thinking.','A generic greeting: real services usually use your name.','The link text shows portal.office.com, but the real address is office365-verify.xyz. Always hover before clicking.','An .html attachment called an invoice is a common way to deliver fake login pages.'];
 let hit=S.get('phish',[]);
 const f=(k,t)=>`<span class="fl ${hit.includes(k)?'hit':''}" data-k="${k}">${t}</span>`;
 const draw=()=>{el.innerHTML=`<h4>Spot the phish: click every red flag</h4><p class="sub">Found <b>${hit.length}</b> of ${F.length}. Click suspicious parts of the email.</p>
 <div class="mail"><div class="hd"><b>From:</b> ${f(0,'Microsoft 365 Support &lt;no-reply@micros0ft-support.co&gt;')}<br><b>Subject:</b> ${f(1,'URGENT: Your mailbox will be deleted in 2 hours')}<br><b>Attachment:</b> ${f(4,'Invoice_8831.html')}</div>
 <div class="bd">${f(2,'Dear user,')}<br><br>We detected unusual activity and your mailbox has been suspended. To keep your emails, verify your account now:<br><br>${f(3,'<u style="color:var(--blue)">https://portal.office.com/verify</u>')}<br><br>Microsoft 365 Team</div></div>
 <div class="out">${hit.length?hit.map(k=>`<p class="fb">🚩 ${F[k]}</p>`).join(''):'No flags found yet.'}${hit.length===F.length?'<p class="fb okc"><b>All found.</b> Sales angle: phishing simulation and training, email filtering and MFA reduce this risk.</p>':''}</div>
 <div class="btns"><button class="bt" data-r>Reset</button></div>`;
 el.querySelectorAll('.fl').forEach(s=>s.onclick=()=>{const k=+s.dataset.k;if(!hit.includes(k))hit.push(k);S.set('phish',hit);draw()});
 el.querySelector('[data-r]').onclick=()=>{hit=[];S.set('phish',hit);draw()}};
 draw();
};

M.zt=el=>{
 const o={mfa:'yes',dev:'yes',loc:'au',risk:'low',app:'normal'};
 const sel=(k,lab,opts)=>`<div class="fld"><label for="zt-${k}">${lab}</label><select id="zt-${k}" data-k="${k}">${opts.map(([v,t])=>`<option value="${v}" ${o[k]===v?'selected':''}>${t}</option>`).join('')}</select></div>`;
 const decide=()=>{
  if(o.risk==='high')return['Block','Entra ID Protection flags this sign-in as high risk (for example leaked credentials). Block and force a password reset.','badc'];
  if(o.mfa==='no')return['Require MFA','No access until the user completes multi-factor authentication.','badc'];
  if(o.dev==='no'&&o.app==='finance')return['Block','Sensitive finance app only allowed from managed, compliant devices.','badc'];
  if(o.loc==='overseas'&&o.app==='finance')return['Block','Finance app is restricted to Australia. Staff travelling must request an exception.','badc'];
  if(o.dev==='no')return['Allow, limited','Browser-only access, no downloads, from an unmanaged device.',''];
  if(o.loc==='overseas')return['Allow, re-check MFA','Unusual location: require MFA again and log for review.',''];
  return['Allow','User verified, device healthy, context normal. Least-privilege access granted.','okc']};
 const draw=()=>{const d=decide();el.innerHTML=`<h4>Zero Trust policy simulator</h4><p class="sub">Change the sign-in conditions and watch the conditional access decision.</p>
 <div class="grid2w">${sel('mfa','MFA completed?',[['yes','Yes'],['no','No']])}${sel('dev','Device managed and compliant (Intune)?',[['yes','Yes'],['no','No, personal laptop']])}${sel('loc','Location',[['au','Australia'],['overseas','Overseas']])}${sel('risk','Sign-in risk',[['low','Low'],['high','High']])}${sel('app','App being accessed',[['normal','Email and Teams'],['finance','Finance system']])}</div>
 <div class="out"><div class="big ${d[2]}">${d[0]}</div><p class="fb">${d[1]}</p></div>`;
 el.querySelectorAll('select').forEach(s=>s.onchange=()=>{o[s.dataset.k]=s.value;draw()})};
 draw();
};

M.e8=el=>{
 const N=['Application control','Patch applications','Office macro settings','User application hardening','Restrict admin privileges','Patch operating systems','Multi-factor authentication','Regular backups'];
 const tip=['Allow-list approved programs (WDAC/AppLocker).','Patch internet-facing apps within 48 hours if exploited; remove unsupported apps.','Block macros from the internet; only allow signed, trusted macros.','Block ads, Java and web content in Office; harden browsers.','Separate admin accounts, few admins, no email or web on admin accounts.','Patch quickly; replace unsupported Windows and Server versions.','MFA for all users; phishing-resistant for admins and higher levels.','Back up, protect from deletion, test restores regularly.'];
 let v=S.get('e8',[1,1,1,1,0,1,1,0]);
 const draw=()=>{const min=Math.min(...v),weak=N.filter((n,i)=>v[i]===min);
 el.innerHTML=`<h4>Essential Eight maturity scorer</h4><p class="sub">Set each strategy from ML0 to ML3. Overall maturity is limited by the weakest strategy.</p>
 <div class="btns"><button class="bt" data-p="0,1,1,0,0,1,1,0">Typical small business</button><button class="bt" data-p="1,1,1,1,1,1,1,1">ML1 baseline</button><button class="bt" data-p="2,3,2,2,1,3,2,2">Uneven</button></div>
 ${N.map((n,i)=>`<div class="srow"><label for="e8-${i}">${n}</label><input id="e8-${i}" type="range" min="0" max="3" step="1" value="${v[i]}" data-i="${i}" style="accent-color:var(--red)"><b>ML${v[i]}</b></div>`).join('')}
 <div class="out"><div class="big ${min===0?'badc':min>=2?'okc':''}">Overall: ML${min}</div><p class="fb"><b>Fix first:</b> ${weak.join(', ')}</p>${weak.map(n=>`<p class="fb">• ${n}: ${tip[N.indexOf(n)]}</p>`).join('')}<p class="fb"><b>Sales next step:</b> ${min===0?'An Essential Eight assessment and a 90-day uplift roadmap.':min===1?'Roadmap to ML2: phishing-resistant MFA, faster patching, admin tiering.':'Managed service to keep maturity and report it to the board.'}</p></div>`;
 el.querySelectorAll('input[type=range]').forEach(r=>r.oninput=()=>{v[+r.dataset.i]=+r.value;S.set('e8',v);draw();const n=el.querySelector('#e8-'+r.dataset.i);n&&n.focus()});
 el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{v=b.dataset.p.split(',').map(Number);S.set('e8',v);draw()})};
 draw();
};

M.rto=el=>{
 const o=S.get('rto',{staff:120,wage:55,rev:4000,a:72,b:4,ra:24,rb:1});
 const cost=(h,r)=>h*(o.staff*o.wage+o.rev)+r*o.staff*o.wage*0.3;
 const fld=(k,l,u)=>`<div class="fld"><label for="rto-${k}">${l}</label><input id="rto-${k}" type="number" min="0" value="${o[k]}" data-k="${k}"><span class="note">${u}</span></div>`;
 const draw=()=>{const A=cost(o.a,o.ra),B=cost(o.b,o.rb),mx=Math.max(A,B,1);
 el.innerHTML=`<h4>What does downtime cost? RTO and RPO calculator</h4><p class="sub">Example: a 120-person medical group. Change any number.</p>
 <div class="grid2w">${fld('staff','Staff affected','people')}${fld('wage','Hourly cost per staff member','$ per hour')}${fld('rev','Revenue lost per hour offline','$ per hour')}<div></div>
 ${fld('a','Current RTO (hours to restore)','untested nightly backup')}${fld('ra','Current RPO (hours of data lost)','last backup was last night')}
 ${fld('b','Improved RTO','tested immutable cloud backup')}${fld('rb','Improved RPO','hourly snapshots')}</div>
 <div class="out"><div class="srow" style="grid-template-columns:8em minmax(0,1fr) 8em"><span>Current</span><i style="background:var(--red);width:${A/mx*100}%"></i><b>${money(A)}</b></div>
 <div class="srow" style="grid-template-columns:8em minmax(0,1fr) 8em"><span>Improved</span><i style="background:var(--blue);width:${Math.max(B/mx*100,1)}%"></i><b>${money(B)}</b></div>
 <p class="fb"><b>Difference per incident: ${money(A-B)}</b>. Cost = hours down × (staff × hourly cost + revenue per hour) + hours of data lost × re-work (30% of staff cost).</p>
 <p class="fb">Use this in discovery: "If you were down for ${o.a} hours, what would that cost?" Let the customer give their own numbers.</p></div>`;
 el.querySelectorAll('input').forEach(n=>n.onchange=()=>{o[n.dataset.k]=Math.max(0,+n.value||0);S.set('rto',o);draw()})};
 draw();
};

M.sevenr=el=>{
 const R=['Retire','Retain','Rehost','Relocate','Replatform','Repurchase','Refactor'];
 const Q=[['Exchange 2016 email server, 150 mailboxes',['Repurchase'],'Moving to Microsoft 365 replaces the server with SaaS.'],['Accounting app nobody has opened since 2022',['Retire'],'Switch it off and archive the data; no point paying to move it.'],['200 VMware VMs, data centre lease ends in 6 months',['Relocate','Rehost'],'Fastest path: move the VMware estate as-is (Azure VMware Solution or VMware Cloud on AWS) or lift and shift the VMs.'],['SQL Server database behind the finance app',['Replatform','Rehost'],'Moving to a managed database (Azure SQL Managed Instance or Amazon RDS) removes patching work.'],['Lab instrument controller that must stay beside the equipment',['Retain'],'Some systems must stay on-site; secure and back them up instead.'],['Customer portal that crashes at peak and is being redesigned anyway',['Refactor'],'A redesign is the moment to rebuild it cloud-native so it scales.']];
 let a=S.get('7r',{}),checked=false;
 const draw=()=>{const sc=Q.filter((q,i)=>q[1].includes(a[i])).length;
 el.innerHTML=`<h4>Migration game: pick the right R</h4><p class="sub">Choose a strategy for each workload, then check.</p>
 ${Q.map((q,i)=>`<div class="fld"><label for="r-${i}">${i+1}. ${q[0]}</label><select id="r-${i}" data-i="${i}"><option value="">Choose…</option>${R.map(r=>`<option ${a[i]===r?'selected':''}>${r}</option>`).join('')}</select>${checked&&a[i]?`<span class="fb ${q[1].includes(a[i])?'okc':'badc'}">${q[1].includes(a[i])?'✓ ':'✗ Best: '+q[1].join(' or ')+'. '}${q[2]}</span>`:''}</div>`).join('')}
 <div class="btns"><button class="bt go" data-c>Check answers</button><button class="bt" data-x>Reset</button></div>${checked?`<div class="out big">${sc} / ${Q.length}</div>`:''}`;
 el.querySelectorAll('select').forEach(s=>s.onchange=()=>{a[s.dataset.i]=s.value;S.set('7r',a)});
 el.querySelector('[data-c]').onclick=()=>{checked=true;draw()};
 el.querySelector('[data-x]').onclick=()=>{a={};checked=false;S.set('7r',a);draw()}};
 draw();
};

M.icp=el=>{
 const ind=['Health and aged care','Professional services','Education','Finance and insurance','Government','Other'];
 let list=S.get('icp',[{n:'Harbourside Medical (example)',s:6},{n:'Coastline Accounting (example)',s:4}]);
 const o={ind:'Health and aged care',staff:150,au:'yes',tech:'yes',sec:'yes',trig:'yes',name:''};
 const score=()=>(ind.slice(0,5).includes(o.ind)?1:0)+(o.staff>=50&&o.staff<=1000?1:0)+(o.au==='yes'?1:0)+(o.tech==='yes'?1:0)+(o.sec==='yes'?1:0)+(o.trig==='yes'?2:0);
 const tier=s=>s>=6?'Tier 1: deep research, personal outreach this week':s>=4?'Tier 2: light research, add to sequence':'Tier 3: monitor for triggers';
 const yn=(k,l)=>`<div class="fld"><label for="icp-${k}">${l}</label><select id="icp-${k}" data-k="${k}"><option value="yes" ${o[k]==='yes'?'selected':''}>Yes</option><option value="no" ${o[k]==='no'?'selected':''}>No</option></select></div>`;
 const draw=()=>{const s=score();
 el.innerHTML=`<h4>Lead scorer</h4><p class="sub">Score a company against the ideal customer profile (0 to 7) and save it to your list.</p>
 <div class="grid2w"><div class="fld"><label for="icp-name">Company name</label><input id="icp-name" data-k="name" value="${E(o.name)}" placeholder="e.g. Northside Allied Health"></div>
 <div class="fld"><label for="icp-ind">Industry</label><select id="icp-ind" data-k="ind">${ind.map(x=>`<option ${o.ind===x?'selected':''}>${x}</option>`).join('')}</select></div>
 <div class="fld"><label for="icp-staff">Staff</label><input id="icp-staff" type="number" min="1" data-k="staff" value="${o.staff}"></div>
 ${yn('au','Based in Australia?')}${yn('tech','Microsoft 365, AWS or Azure in use?')}${yn('sec','Small or no in-house security team?')}${yn('trig','Trigger event in last 6 months? (2 points)')}</div>
 <div class="out"><div class="big ${s>=6?'okc':s<4?'badc':''}">${s} / 7</div><p class="fb">${tier(s)}</p><div class="btns"><button class="bt go" data-save>Save to my list</button></div></div>
 <h4 style="margin-top:16px;font-size:17px">My scored list (${list.length})</h4>
 <table><thead><tr><th>Company</th><th style="text-align:right">Score</th><th></th></tr></thead><tbody>${list.slice().sort((a,b)=>b.s-a.s).map(x=>`<tr><td>${E(x.n)}</td><td style="text-align:right">${x.s}</td><td style="text-align:right"><button class="bt" data-del="${E(x.n)}" style="min-height:36px;padding:2px 10px">Remove</button></td></tr>`).join('')}</tbody></table>`;
 el.querySelectorAll('[data-k]').forEach(n=>n.onchange=()=>{o[n.dataset.k]=n.type==='number'?+n.value:n.value;draw()});
 el.querySelector('[data-save]').onclick=()=>{const n=(o.name||'Unnamed company').trim();list=list.filter(x=>x.n!==n);list.push({n,s:score()});S.set('icp',list);o.name='';draw()};
 el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{list=list.filter(x=>x.n!==b.dataset.del);S.set('icp',list);draw()})};
 draw();
};

M.email=el=>{
 const o=S.get('email',{to:'Daniel',co:'Harbour Legal',trig:'opened a Brisbane office this year',prob:'growth like that often means new devices and accounts faster than security policies can keep up',help:'SnowShine helps law firms check their Essential Eight maturity and fix the gaps without adding headcount',ask:'Is security uplift on your plan for this financial year?',me:'Manish'});
 const spam=['free','guarantee','urgent','act now','100%','!!!','risk-free','limited time'];
 const draw=()=>{const body=`Hi ${o.to},\n\nI saw ${o.co} ${o.trig}. ${o.prob.charAt(0).toUpperCase()+o.prob.slice(1)}.\n\n${o.help}.\n\n${o.ask}\n\nRegards,\n${o.me}\nBusiness Development, SnowShine InfoTech\nIf this isn't relevant, reply "no" and I won't follow up.`;
 const words=body.split(/\s+/).filter(Boolean).length,low=body.toLowerCase(),you=(low.match(/\byou(r)?\b/g)||[]).length+(low.split(o.co.toLowerCase()).length-1),we=(low.match(/\b(we|our|us|snowshine)\b/g)||[]).length,sp=spam.filter(w=>low.includes(w)),q=(o.ask.match(/\?/g)||[]).length;
 const chk=[[words<=110,`Length: ${words} words (aim for under 110)`],[you>=we,`Focus: ${you} about them vs ${we} about us`],[!sp.length,sp.length?'Spammy words: '+sp.join(', '):'No spammy words'],[q===1,`One clear question in the ask (${q} found)`],[/reply "no"/.test(body),'Opt-out line included']];
 const f=(k,l,ta)=>`<div class="fld"><label for="em-${k}">${l}</label>${ta?`<textarea id="em-${k}" data-k="${k}" rows="2">${E(o[k])}</textarea>`:`<input id="em-${k}" data-k="${k}" value="${E(o[k])}">`}</div>`;
 el.innerHTML=`<h4>Cold email builder and checker</h4><p class="sub">Fill in the parts; the email and its quality checks update as you type.</p>
 <div class="grid2w">${f('to','First name')}${f('co','Company')}${f('trig','Trigger: "I saw [company] …"',1)}${f('prob','Problem people like them face',1)}${f('help','How SnowShine helps (one line)',1)}${f('ask','Your one question',1)}</div>
 <div class="copybox"><button class="copy">Copy</button><pre>${E(body)}</pre></div>
 <div class="out">${chk.map(([ok,t])=>`<p class="fb ${ok?'okc':'badc'}">${ok?'✓':'✗'} ${E(t)}</p>`).join('')}</div>`;
 el.querySelectorAll('[data-k]').forEach(n=>n.oninput=()=>{o[n.dataset.k]=n.value;S.set('email',o);const id=n.id,p=n.selectionStart;draw();const m=el.querySelector('#'+id);if(m){m.focus();try{m.setSelectionRange(p,p)}catch(e){}}})};
 draw();
};

M.disc=el=>{
 const T=[
  ['Hi Manish, I’ve got 15 minutes. What did you want to talk about?',[['S','"Thanks Sarah. To make this useful, can you tell me how the clinics’ systems and backups are set up today?"',2,'A good Situation question that hands her the floor.'],['X','"We’re a leading provider with 50 certified engineers and great case studies…"',-1,'Pitching first makes it about you, not her.'],['C','"Do you have backups?"',0,'A closed yes/no question gives you little to work with.']]],
  ['Mostly on-premises. The patient system runs on a server at the main clinic, backed up nightly to a NAS. Email is Microsoft 365.',[['P','"How confident are you a restore would work, and when did you last test one?"',2,'A Problem question that surfaces doubt.'],['X','"Our backup product is the best on the market."',-1,'A product claim she didn’t ask for.'],['S','"How many servers do you have exactly, and what models?"',0,'Too many Situation questions feel like an interrogation; research these.']]],
  ['Honestly, we’ve never done a full restore test. And the NAS is in the same server room.',[['I','"If ransomware encrypted the server and the NAS on a Friday night, how long would the clinics be unable to see patients?"',2,'An Implication question: she pictures the real impact.'],['X','"That’s really bad, you need to fix that immediately."',-1,'Fear and judgement make people defensive.'],['S','"OK. Which antivirus do you use?"',0,'Changing topic just as the pain appears loses momentum.']]],
  ['Probably days. We’d be cancelling around 200 appointments a day across the clinics.',[['N','"If you could restore within a few hours and prove it with a tested plan, what would that mean for you and the practice managers?"',2,'A Need-payoff question: she states the value herself.'],['X','"I can get you a price on our backup service today."',-1,'Pricing is premature and isn’t your commitment to make.'],['C','"Do you have budget for this?"',0,'Budget matters, but asking now feels abrupt.']]],
  ['It would let me sleep at night. And the board asked about cyber after a breach in the news last month.',[['A','"Would a 30-minute session with our backup specialist to review your setup and options be useful? Who else should join?"',2,'Clear next step and you map the buying group.'],['C','"Great, I’ll send you a proposal."',0,'A proposal without scoping wastes everyone’s time.'],['X','"Thanks, I’ll follow up sometime."',-1,'No next step: the conversation dies.']]]];
 let st={i:0,score:0,log:[]};
 const draw=()=>{const done=st.i>=T.length;
 el.innerHTML=`<h4>Discovery call simulator</h4><p class="sub">Sarah is the IT manager at Harbourside Medical (120 staff, 4 clinics; fictional). Pick what you’d say.</p>
 <div class="chat">${st.log.map(x=>`<div class="them">${E(x[0])}</div><div class="me">${E(x[1])}<p class="fb ${x[2]>0?'okc':x[2]<0?'badc':''}">${x[2]>0?'+2':x[2]<0?'−1':'0'} · ${E(x[3])}</p></div>`).join('')}${done?'':`<div class="them">${E(T[st.i][0])}</div>`}</div>
 ${done?`<div class="out"><div class="big ${st.score>=8?'okc':''}">Score ${st.score} / 10</div><p class="fb">${st.score>=8?'Excellent: you uncovered pain, impact and value, and booked the next step. Now write the hand-off brief.':'Try again and aim for Situation → Problem → Implication → Need-payoff → next step.'}</p><div class="btns"><button class="bt go" data-r>Try again</button></div></div>`:`<div class="btns" style="display:grid">${T[st.i][1].map((c,k)=>`<button class="bt" data-k="${k}" style="text-align:left">${E(c[1])}</button>`).join('')}</div>`}`;
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const c=T[st.i][1][+b.dataset.k];st.score+=c[2];st.log.push([T[st.i][0],c[1],c[2],c[3]]);st.i++;draw()});
 const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{st={i:0,score:0,log:[]};draw()}};
 draw();
};

M.funnel=el=>{
 const o=S.get('funnel',{acc:50,found:60,reply:12,meet:30,goal:4});
 const fld=(k,l,u)=>`<div class="fld"><label for="fn-${k}">${l}</label><input id="fn-${k}" type="number" min="0" value="${o[k]}" data-k="${k}"><span class="note">${u}</span></div>`;
 const draw=()=>{const c=o.acc*o.found/100,r=c*o.reply/100,m=r*o.meet/100,need=m>0?Math.ceil(o.goal/m*o.acc):0;
 const rows=[['Accounts researched',o.acc],['Contacts reached',c],['Replies',r],['Meetings',m]];
 el.innerHTML=`<h4>Pipeline maths</h4><p class="sub">Per week. Change your rates and see how many meetings you can expect.</p>
 <div class="grid2w">${fld('acc','Accounts researched per week','companies')}${fld('found','Decision-maker found and contacted','%')}${fld('reply','Reply rate','% of contacted')}${fld('meet','Replies that become meetings','%')}${fld('goal','Meetings goal per week','meetings')}</div>
 <div class="out">${rows.map(([l,v])=>`<div class="srow" style="grid-template-columns:11em minmax(0,1fr) 4em"><span>${l}</span><i style="background:var(--blue);width:${Math.max(v/o.acc*100,1)}%"></i><b>${v.toFixed(v<10?1:0)}</b></div>`).join('')}
 <p class="fb"><b>${m.toFixed(1)} meetings a week</b>, about ${(m*4.3).toFixed(0)} a month. To hit ${o.goal} a week at these rates you'd need to research about <b>${need}</b> accounts weekly, or improve the reply rate.</p></div>`;
 el.querySelectorAll('input').forEach(n=>n.onchange=()=>{o[n.dataset.k]=Math.max(0,+n.value||0);S.set('funnel',o);draw()})};
 draw();
};

M.lz=el=>{
 const Z={hub:['Hub network','Shared services in one central virtual network: firewall, VPN or ExpressRoute/Direct Connect gateway to the office, DNS and bastion host. All traffic between spokes and to the internet passes through here so it can be inspected.'],id:['Identity','Microsoft Entra ID or AWS IAM Identity Center: single sign-on, MFA, conditional access, admin roles with just-in-time access.'],prod:['Production spoke','Business workloads (for example the patient system) in their own network and subscription/account. Only reachable through the hub firewall.'],dev:['Dev/test spoke','Separate network for testing, so mistakes and experiments can’t touch production.'],sec:['Security and logging','Central log workspace and SIEM (Microsoft Sentinel or AWS Security Hub), Defender for Cloud or GuardDuty for threat detection.'],bk:['Backup and DR','Backup vault with immutable copies in another region, plus disaster recovery replication.'],gov:['Governance','Management groups / AWS Organizations, policies (for example "only Australian regions", "tags required", "no public storage"), budgets and cost alerts.'],onp:['Office and on-premises','Clinics and remaining servers connect to the hub over site-to-site VPN or a private link.']};
 let k=S.get('lz','hub');
 const box=(id,x,y,w,h,fill,label,ink)=>`<g class="zone ${k===id?'sel':''}" data-k="${id}" tabindex="0" role="button" aria-label="${Z[id][0]}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="var(--line)" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+6}" text-anchor="middle" font-size="17" font-weight="600" fill="${ink||'#fff'}" ${ink?'':'stroke="none"'}>${label}</text></g>`;
 const draw=()=>{el.innerHTML=`<h4>Secure hybrid landing zone (hub and spoke). Click any part</h4><p class="sub">A reference design many partners build as phase one of a migration.</p>
 <div class="scroll"><svg viewBox="0 0 820 430" class="dg" style="min-width:620px" role="img" aria-label="Hub and spoke landing zone diagram">
 <rect x="150" y="10" width="660" height="410" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="2" stroke-dasharray="8 6"/>
 <text x="480" y="38" text-anchor="middle" font-size="15" fill="var(--blue)" font-weight="600">Cloud tenant (Azure or AWS), Australian region</text>
 <g stroke="var(--blue)" stroke-width="5"><path d="M140 225H330M480 225H560M405 185V120M405 265V330M480 210L560 140M480 240L560 310"/></g>
 ${box('onp',10,185,130,80,'var(--soft)','Office / clinics','var(--ink)')}
 ${box('hub',330,185,150,80,'var(--red)','Hub network')}
 ${box('id',330,60,150,60,'var(--blue)','Identity')}
 ${box('gov',170,60,140,60,'var(--blue)','Governance')}
 ${box('sec',330,330,150,60,'var(--blue)','Security & logs')}
 ${box('prod',560,105,220,70,'var(--bg)','Production spoke','var(--ink)')}
 ${box('dev',560,275,220,70,'var(--bg)','Dev/test spoke','var(--ink)')}
 ${box('bk',560,190,220,70,'var(--bg)','Backup & DR','var(--ink)')}
 <text x="235" y="215" text-anchor="middle" font-size="13" fill="var(--mute)">VPN / private link</text>
 </svg></div>
 <div class="out"><b>${Z[k][0]}:</b> ${Z[k][1]}</div>`;
 el.querySelectorAll('.zone').forEach(g=>{const go=()=>{k=g.dataset.k;S.set('lz',k);draw()};g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}})};
 draw();
};

M.did=el=>{
 const D=[['Policies, people and training','#5b6472','Security awareness training, phishing simulations, incident response plan, supplier risk reviews.','Social engineering, careless mistakes','—','"When did staff last do phishing training?"'],
 ['Email and web filtering','#3d5a80','Email security gateway, DNS and web filtering, attachment sandboxing.','Phishing, malware downloads','User application hardening','"What filters email before it reaches staff?"'],
 ['Network','#0b4f8a','Next-generation firewall, segmentation, Zero Trust access instead of old VPN, closed RDP.','Lateral movement, exposed services','—','"Are servers separated from staff PCs?"'],
 ['Identity','#7a2e8f','MFA everywhere, phishing-resistant for admins, conditional access, separate admin accounts, PAM.','Stolen passwords, admin takeover','MFA; Restrict admin privileges','"How many people have admin rights?"'],
 ['Endpoint','#9c2a3a','EDR/XDR, device management (Intune), application control, macro blocking, patching.','Malware, ransomware execution','Application control; Macros; Patch OS and apps','"Who responds to an EDR alert at night?"'],
 ['Application','#c1121f','Patch applications, web application firewall, secure configuration, vulnerability scanning.','Exploited vulnerabilities','Patch applications','"How fast are critical patches applied?"'],
 ['Data','#7a1520','Encryption, data classification and DLP, immutable and tested backups.','Data theft, ransomware damage','Regular backups','"When did you last test a full restore?"']];
 let k=S.get('did',3);
 const draw=()=>{const d=D[k];el.innerHTML=`<h4>Defence in depth: click a layer</h4><p class="sub">Attackers must get through every layer to reach the data. Each layer is also a service you can offer.</p>
 <div class="grid2w" style="align-items:start"><div class="didl">${D.map((x,i)=>`<button data-i="${i}" class="${i===k?'sel':''}" style="background:${x[1]};margin-inline:${i*10}px">${x[0]}</button>`).join('')}</div>
 <div class="out" style="margin:0"><h4 style="margin:0 0 6px">${d[0]}</h4><p class="fb"><b>Controls:</b> ${d[2]}</p><p class="fb"><b>Stops:</b> ${d[3]}</p><p class="fb"><b>Essential Eight link:</b> ${d[4]}</p><p class="fb"><b>Ask:</b> <i>${d[5]}</i></p></div></div>`;
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{k=+b.dataset.i;S.set('did',k);draw()})};
 draw();
};

/* lab step checklists */
const labSteps=ol=>{const id=ol.dataset.lab,d=S.get('lab-'+id,{});
 [...ol.children].forEach((li,i)=>{const html=li.innerHTML;li.innerHTML=`<input type="checkbox" id="ls-${id}-${i}" ${d[i]?'checked':''} aria-label="Step ${i+1} done"><div><b>Step ${i+1}.</b> ${html}</div>`;if(d[i])li.classList.add('dn');
  li.querySelector('input').onchange=e=>{d[i]=e.target.checked;li.classList.toggle('dn',d[i]);S.set('lab-'+id,d);const p=ol.parentNode.querySelector('.labprog[data-lab="'+id+'"]');if(p)p.textContent=Object.values(d).filter(Boolean).length+' of '+ol.children.length+' steps done'}});
 const p=ol.parentNode.querySelector('.labprog[data-lab="'+id+'"]');if(p)p.textContent=Object.values(d).filter(Boolean).length+' of '+ol.children.length+' steps done'};

const app=document.getElementById('app');
const mount=()=>{app.querySelectorAll('.w:not([data-m])').forEach(el=>{el.dataset.m=1;try{M[el.dataset.w](el)}catch(e){el.textContent='This interactive tool could not load.'}});
 app.querySelectorAll('ol.labsteps:not([data-m])').forEach(ol=>{ol.dataset.m=1;labSteps(ol)})};
new MutationObserver(mount).observe(app,{childList:true,subtree:true});

/* ---------- put widgets into existing lessons ---------- */
addTo('networking-basics',W('packet'));
addTo('service-deployment-models',W('stack'),'<h3>The shared responsibility model</h3>');
addTo('security-basics',W('phish'));
addTo('identity-zero-trust',W('zt'),'<h3>Why this sells</h3>');
addTo('essential-eight',W('e8'),'<h3>How partners make money here</h3>');
addTo('data-backup-dr',W('rto'));
addTo('migration',W('sevenr'),'<h3>Modernisation beyond migration</h3>');
addTo('icp-research',W('icp'),'<h3>Trigger events</h3>');
addTo('email',W('email'),'<h3>Measure</h3>');
addTo('spin',W('disc'),'<h3>Listening skills</h3>');
addTo('metrics-reports',W('funnel'),'<h3>Weekly report template</h3>');

/* ---------- new advanced lessons ---------- */
L.push(
{m:2,id:'landing-zone-architecture',t:'Reference architecture: secure hybrid landing zone',min:20,body:`
<p>When a mid-sized organisation moves to Azure or AWS, a good partner doesn't start by copying servers. It builds a <b>landing zone</b>: a secure, governed foundation that every future workload lands in. Understanding this design lets you follow technical conversations and explain why "phase one" matters.</p>
${W('lz')}
<h3>Why hub and spoke</h3>
<ul><li><b>One front door</b>: all traffic in and out passes the hub firewall, so it's inspected and logged in one place.</li><li><b>Isolation</b>: production, dev/test and other teams each get their own spoke. A mistake in dev can't reach production.</li><li><b>Repeatable</b>: new workloads plug in as new spokes with the same rules.</li></ul>
<h3>Design decisions customers face</h3>
<table class="stack"><thead><tr><th>Decision</th><th>Options</th><th>Question to ask</th></tr></thead><tbody>
<tr><td>Connectivity</td><td>Site-to-site VPN (cheaper) vs ExpressRoute / Direct Connect (private, faster)</td><td>"How many sites need to reach the cloud, and how much data moves daily?"</td></tr>
<tr><td>Region</td><td>Sydney, Melbourne, Canberra (Azure Australia Central for government)</td><td>"Do you have data sovereignty requirements?"</td></tr>
<tr><td>Identity</td><td>Extend existing Active Directory, or cloud-only Entra ID</td><td>"Where do user accounts live today?"</td></tr>
<tr><td>Security monitoring</td><td>In-house, or managed SOC</td><td>"Who will watch the alerts?"</td></tr>
<tr><td>Cost control</td><td>Budgets, tagging, reservations</td><td>"Who will own the monthly cloud bill?"</td></tr>
</tbody></table>
<h3>How it's sold</h3>
<ol class="steps"><li><b>Discovery workshop</b> (1 to 2 days): requirements and current state.</li><li><b>Landing zone build</b> (2 to 6 weeks): often fixed price, using Microsoft's Cloud Adoption Framework or AWS Control Tower.</li><li><b>Migration waves</b>: workloads moved spoke by spoke.</li><li><b>Managed cloud</b>: monitoring, patching, cost optimisation every month.</li></ol>
<div class="key"><b>Remember</b><ul><li>Landing zone = hub, spokes, identity, governance, security, backup.</li><li>It turns a one-off migration into a long-term relationship.</li></ul></div>
<div class="try"><b>Try it</b><p>Read the overview of Microsoft's <a href="https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/" target="_blank" rel="noopener">Azure landing zone</a> design and AWS <a href="https://aws.amazon.com/controltower/" target="_blank" rel="noopener">Control Tower</a>. Write 5 sentences explaining a landing zone to a CFO.</p></div>`,
vids:[['Azure landing zones explained',yt('Azure landing zone explained John Savill')],['AWS Control Tower and landing zone',yt('AWS Control Tower landing zone explained')],['Hub and spoke network topology',yt('hub and spoke network topology azure explained')]],
quiz:[['In hub and spoke, internet traffic from a spoke normally goes…',['Directly out of the spoke','Through the hub firewall','Through the dev spoke'],1,'Central inspection is the point of the hub.'],['A landing zone is built…',['After migration','Before workloads move','Only for AWS'],1,'It is the foundation for migration.']]},

{m:3,id:'defence-in-depth',t:'Security architecture: defence in depth',min:16,body:`
<p>No single product stops every attack. <b>Defence in depth</b> stacks independent layers so that when one fails, the next one catches the attacker. This is the mental model security architects use, and it's the best way for you to map a customer's gaps to services.</p>
${W('did')}
<h3>Walk an attack through the layers</h3>
<ol class="steps"><li>A phishing email arrives. <b>Email filtering</b> should catch it; training helps if it doesn't.</li><li>A user clicks and enters a password. <b>MFA</b> stops the attacker using it.</li><li>If malware runs, <b>EDR and application control</b> block or isolate it.</li><li>If the attacker gets a foothold, <b>segmentation and least privilege</b> stop them spreading.</li><li>If data is encrypted, <b>immutable backups</b> restore it; <b>logging and a SOC</b> show what happened.</li></ol>
<h3>Frameworks you'll hear</h3>
<table class="stack"><thead><tr><th>Framework</th><th>What it is</th><th>When it comes up</th></tr></thead><tbody>
<tr><td>ASD Essential Eight</td><td>Eight prioritised mitigations with maturity levels</td><td>Australian government, councils, most local businesses</td></tr>
<tr><td>ASD ISM</td><td>Detailed control catalogue behind the Essential Eight</td><td>Government and suppliers to government</td></tr>
<tr><td>NIST Cybersecurity Framework 2.0</td><td>Govern, Identify, Protect, Detect, Respond, Recover</td><td>Board reporting, multinationals</td></tr>
<tr><td>ISO/IEC 27001</td><td>Certifiable information security management system</td><td>Companies needing a certificate to win clients</td></tr>
<tr><td>CIS Controls</td><td>18 practical prioritised controls</td><td>Technical teams, MSPs</td></tr>
</tbody></table>
<div class="key"><b>Remember</b><ul><li>Layers: people, email/web, network, identity, endpoint, application, data.</li><li>Find the weakest layer; that's where the conversation starts.</li></ul></div>
<div class="try"><b>Try it</b><p>For a 100-person law firm with only antivirus and a firewall, list one missing control per layer and rank the top 3 to fix first.</p></div>`,
vids:[['Defence in depth explained',yt('defense in depth cybersecurity explained')],['NIST Cybersecurity Framework 2.0 explained',yt('NIST CSF 2.0 explained')],['ISO 27001 explained simply',yt('ISO 27001 explained simply')]],
quiz:[['Defence in depth means…',['One very strong firewall','Several independent layers of controls','Only training staff'],1,'Layers cover each other’s failures.'],['Which layer stops a stolen password being used?',['Identity (MFA)','Backup','Web filtering'],0,'MFA makes the password alone useless.']]}
);

/* ---------- Module 9: hands-on labs ---------- */
MODS.push({n:9,t:'Hands-on labs',d:'Practical, step-by-step labs with real commands and real deliverables: recon from public data, AWS and Azure builds, an Essential Eight assessment, a ransomware tabletop, a prospecting sprint and a capstone account plan.'});
const lab=(id,steps)=>`<p class="labprog note" data-lab="${id}"></p><ol class="labsteps" data-lab="${id}">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;
const meta=a=>`<div class="labmeta">${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
L.push(
{m:9,id:'lab-dns-recon',t:'Lab 1: Read a prospect’s email security from public DNS',min:40,body:`
${meta(['40 minutes','Beginner','Tools: terminal, nslookup','Output: 10-company table'])}
<p>Every company publishes DNS records that reveal which email platform it uses and how well its email is protected against spoofing. This is legal, public information, and it gives you a specific, useful opening line.</p>
<div class="warn"><b>Ethics and the law:</b> only look up public DNS records and public websites. Never port-scan, probe logins or test a company's systems without written permission; unauthorised access is a crime under Australia's Criminal Code.</div>
<h3>Commands</h3>
<div class="copybox"><button class="copy">Copy</button><pre>nslookup -type=mx example.com.au
nslookup -type=txt example.com.au
nslookup -type=txt _dmarc.example.com.au</pre></div>
<p>On Mac or Linux you can also use <code>dig mx example.com.au +short</code>. Web alternative: MXToolbox's free lookup pages.</p>
<h3>How to read the results</h3>
<table class="stack"><thead><tr><th>You see</th><th>It means</th><th>Conversation angle</th></tr></thead><tbody>
<tr><td>MX ends in <code>mail.protection.outlook.com</code></td><td>Microsoft 365 email</td><td>Microsoft 365 security, licences, backup</td></tr>
<tr><td>MX ends in <code>google.com</code></td><td>Google Workspace</td><td>Workspace security, identity</td></tr>
<tr><td>MX at Mimecast, Proofpoint etc.</td><td>Paid email filtering in front</td><td>They already invest in security; ask about the rest</td></tr>
<tr><td>TXT starts <code>v=spf1</code> ending <code>-all</code> or <code>~all</code></td><td>SPF lists allowed senders</td><td>Missing SPF is an easy fix</td></tr>
<tr><td><code>_dmarc</code> shows <code>p=none</code></td><td>Spoofing is monitored but not blocked</td><td>"Your domain could be impersonated in invoice fraud"</td></tr>
<tr><td><code>p=quarantine</code> or <code>p=reject</code></td><td>Spoofed mail is blocked</td><td>Good hygiene; mature team</td></tr>
<tr><td>No DMARC record</td><td>No protection against spoofing</td><td>Strong, concrete opener</td></tr>
</tbody></table>
<h3>Steps</h3>
${lab('dns',['Open a terminal (Windows: PowerShell; Mac: Terminal).','Run the three commands for your own university or a large company you know, and read each line.','Pick 10 companies from your target list.','For each, record: email platform, SPF present (yes/no), DMARC policy (none, quarantine, reject, missing).','Highlight companies with <code>p=none</code> or no DMARC.','Write one opening line per highlighted company, for example: "I noticed your domain’s DMARC policy is set to monitor only, which means emails pretending to be from you aren’t blocked yet."','Save the table to your CRM or spreadsheet.'])}
<div class="key"><b>Deliverable</b><ul><li>A 10-row table: company, platform, SPF, DMARC policy, opening line.</li></ul></div>`,
vids:[['SPF, DKIM and DMARC explained',yt('SPF DKIM DMARC explained')],['nslookup tutorial',yt('nslookup command tutorial MX TXT records')]],
quiz:[['A DMARC policy of p=none means…',['Spoofed emails are blocked','Spoofing is only monitored','The domain has no email'],1,'Only quarantine or reject actually stop spoofed mail.'],['Which is allowed without permission?',['Public DNS lookups','Port-scanning their firewall','Trying default passwords'],0,'Only passive public information is fair game.']]},

{m:9,id:'lab-aws',t:'Lab 2: Build a secure starter environment in AWS',min:90,body:`
${meta(['90 minutes','Intermediate','AWS Free Tier account','Cost: about $0 if you clean up'])}
<div class="warn"><b>Cost safety:</b> set the budget alarm first and delete everything at the end. Free Tier limits apply; anything left running can be charged to your card.</div>
${lab('aws',['Create an AWS account. Sign in as root, turn on <b>MFA for the root user</b> (IAM → Security credentials), then stop using root.','Billing → Budgets → create a <b>$1 zero-spend budget</b> with an email alert.','IAM Identity Center (or IAM) → create an admin user for yourself with MFA. Sign out of root and sign in as that user.','Switch region to <b>Asia Pacific (Sydney) ap-southeast-2</b>.','CloudTrail → confirm event history is on. Note how every console action is recorded.','VPC → use the default VPC. EC2 → launch a <b>t2.micro or t3.micro</b> Amazon Linux instance (Free Tier eligible).','In the security group allow <b>SSH (22) only from "My IP"</b>, never 0.0.0.0/0. Connect using EC2 Instance Connect.','S3 → create a bucket in Sydney. Confirm <b>Block all public access</b> is on and default encryption is enabled. Upload a test file.','AWS Backup → create an on-demand backup of the EC2 instance. Watch the job complete.','Security Hub or Trusted Advisor (free checks) → read the findings and note 3 risks.','Clean up: terminate the instance, delete the bucket and backup recovery points, check Billing shows $0.'])}
<h3>Optional: the same with the AWS CLI</h3>
<div class="copybox"><button class="copy">Copy</button><pre>aws configure   # region ap-southeast-2
aws s3api create-bucket --bucket bd-lab-yourname-2026 --region ap-southeast-2 --create-bucket-configuration LocationConstraint=ap-southeast-2
aws s3api put-public-access-block --bucket bd-lab-yourname-2026 --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
aws s3 cp notes.txt s3://bd-lab-yourname-2026/
aws s3 rb s3://bd-lab-yourname-2026 --force</pre></div>
<div class="key"><b>Deliverable</b><ul><li>A one-page "what I built and how it's secured" summary: root MFA, budget, least-privilege access, closed ports, private encrypted storage, backup, audit log.</li><li>Use it to explain shared responsibility to a prospect in your own words.</li></ul></div>`,
vids:[['AWS Free Tier: avoid surprise bills',yt('AWS free tier budget alert setup avoid charges')],['Launch an EC2 instance step by step',yt('launch EC2 instance step by step beginners')],['S3 block public access explained',yt('S3 block public access explained')]],
quiz:[['Who should be allowed to SSH to your lab instance?',['Everyone (0.0.0.0/0)','Only your IP','Nobody, ever'],1,'Least exposure: only your IP.'],['First thing to do in a new AWS account?',['Launch servers','MFA on root and a budget alarm','Open all ports'],1,'Protect the account and your wallet first.']]},

{m:9,id:'lab-azure',t:'Lab 3: Azure VM, network rules and Defender for Cloud',min:75,body:`
${meta(['75 minutes','Intermediate','Azure free account','Cost: free credit; delete afterwards'])}
${lab('azure',['Create an Azure free account and turn on MFA for your sign-in.','Cost Management → Budgets → create a small budget with an alert.','Create a resource group <code>rg-bdlab</code> in <b>Australia East</b>.','Create a small Linux VM (B1s) in that group. Under networking, allow <b>no public inbound ports</b>, or SSH only from your IP.','Open the VM’s Network security group and read the inbound rules. Note the priority numbers and default deny rule.','Microsoft Defender for Cloud → Recommendations. Note your Secure Score and 3 recommendations for the VM.','Azure Advisor → read the cost and security recommendations.','Microsoft Entra ID → look at Users, Groups and Security → Conditional Access (templates) to see how policies are built.','Delete the resource group to remove everything.'])}
<h3>Optional: Azure CLI (Cloud Shell)</h3>
<div class="copybox"><button class="copy">Copy</button><pre>az group create -n rg-bdlab -l australiaeast
az vm create -g rg-bdlab -n vm-bdlab --image Ubuntu2204 --size Standard_B1s --admin-username azureuser --generate-ssh-keys
az vm show -g rg-bdlab -n vm-bdlab --query "{name:name,location:location}"
az group delete -n rg-bdlab --yes --no-wait</pre></div>
<div class="key"><b>Deliverable</b><ul><li>Screenshot of Secure Score and three recommendations, each rewritten as a plain-English business risk.</li></ul></div>`,
vids:[['Create an Azure VM step by step',yt('create Azure virtual machine step by step')],['Network security groups explained',yt('Azure network security group explained')],['Microsoft Defender for Cloud secure score',yt('Microsoft Defender for Cloud secure score explained')]],
quiz:[['Deleting what removes all lab resources at once?',['The VM','The resource group','The subscription name'],1,'Everything in the group goes with it.']]},

{m:9,id:'lab-e8-assessment',t:'Lab 4: Essential Eight assessment of a fictional client',min:60,body:`
${meta(['60 minutes','Intermediate','Case study','Output: findings and 90-day roadmap'])}
<h3>Case: Northside Allied Health (fictional)</h3>
<p>180 staff, 6 clinics in Queensland. Microsoft 365 Business Premium licences. Two IT staff plus an MSP for after-hours help.</p>
<ul><li>No application control; staff can install software.</li><li>Browsers update automatically; Adobe Reader and Zoom are patched "when someone notices", sometimes months late.</li><li>Office macros from the internet are blocked by policy.</li><li>No browser hardening policies.</li><li>12 people have domain admin rights and use those accounts for email.</li><li>Windows 11 patched monthly; three Windows Server 2012 R2 servers still running (unsupported).</li><li>MFA on Microsoft 365 for remote access only, using SMS codes.</li><li>Nightly backups to a NAS in the same server room; restores never tested.</li></ul>
${W('e8')}
${lab('e8',['Read the case and set each strategy’s level in the scorer above.','Write one sentence of evidence for each rating.','Identify the overall maturity level and the weakest strategies.','Draft a 90-day roadmap: 3 quick wins (weeks 1 to 4), 3 projects (weeks 5 to 12).','Turn the roadmap into 3 discovery questions you’d ask the real IT manager.'])}
<details class="out"><summary><b>Model answer (open after you try)</b></summary><p class="fb">Application control ML0, Patch applications ML0, Macros ML1, User application hardening ML0, Restrict admin ML0, Patch OS ML0 (unsupported servers), MFA ML0 to 1 (not all users, SMS), Backups ML0. Overall ML0.</p><p class="fb">Quick wins: MFA for all users with authenticator app; separate admin accounts and cut admins to 3; isolate backups and run a test restore. Projects: replace Server 2012 R2; Intune app patching and browser hardening; application control pilot; immutable cloud backup.</p></details>`,
vids:[['Essential Eight assessment walkthrough',yt('Essential Eight assessment walkthrough')]],
quiz:[['Unsupported Windows Server 2012 R2 affects which strategy?',['Patch operating systems','Office macros','Backups'],0,'Unsupported OS versions mean ML0 for OS patching.']]},

{m:9,id:'lab-ransomware-tabletop',t:'Lab 5: Ransomware tabletop exercise',min:45,body:`
${meta(['45 minutes','All levels','Pairs or alone','Output: incident timeline and lessons'])}
<p>A tabletop is a guided discussion of a realistic attack. Running one (or knowing how) shows customers you understand what really happens in an incident.</p>
<table class="stack"><thead><tr><th>Time</th><th>Inject</th><th>Discuss</th></tr></thead><tbody>
<tr><td>Fri 9:40 pm</td><td>Night nurse reports files renamed <code>.locked</code> and a ransom note on the shared drive.</td><td>Who gets called first? Is there an after-hours number?</td></tr>
<tr><td>Fri 10:30 pm</td><td>Patient system is down at all clinics. The NAS backup is also encrypted.</td><td>Do we isolate the network? Who has authority to shut systems down?</td></tr>
<tr><td>Sat 8:00 am</td><td>Attackers email: they also stole patient data and will publish it.</td><td>Notifiable Data Breaches assessment, legal advice, ACSC report (cyber.gov.au), insurer.</td></tr>
<tr><td>Sat 2:00 pm</td><td>Media calls asking for comment.</td><td>Who speaks? What do we tell patients and staff?</td></tr>
<tr><td>Mon 7:00 am</td><td>Clinics open. No systems.</td><td>Paper processes? What is the real cost per day?</td></tr>
</tbody></table>
${W('rto')}
${lab('ttx',['Read each inject and write your answers to the discussion questions.','Use the calculator above to estimate the cost of 72 hours down versus 4 hours.','List every control from Module 3 that would have prevented or reduced this incident.','Write 5 lessons learned with an owner for each.','Turn your top 3 lessons into service offers SnowShine could propose.'])}
<div class="key"><b>Deliverable</b><ul><li>A one-page incident timeline, cost estimate and 5 lessons learned.</li></ul></div>`,
vids:[['How to run a cyber tabletop exercise',yt('how to run a cyber tabletop exercise')],['ASD: report a cyber incident',yt('ACSC report cyber incident Australia')]],
quiz:[['Who should you report a significant cyber incident to in Australia?',['Only the IT vendor','ASD’s ACSC via cyber.gov.au (and the OAIC if a notifiable breach)','Nobody'],1,'Report to ACSC; assess and notify under the NDB scheme where required.']]},

{m:9,id:'lab-prospecting-sprint',t:'Lab 6: Prospecting sprint, 20 scored accounts',min:120,body:`
${meta(['2 hours','Core skill','LinkedIn, SEEK, company websites','Output: 20-row target list'])}
${W('icp')}
${lab('sprint',['Choose one sector and one city (for example: allied health in Brisbane).','Use LinkedIn company search with industry, location and 51 to 1,000 employees filters. List 30 companies.','For each, spend 3 minutes: website, LinkedIn headcount, job ads on SEEK, recent news.','Score each in the lead scorer above and save it.','Keep the top 20. For each, find 1 to 2 decision-makers (IT manager, head of IT, CIO).','Run Lab 1’s DNS checks on your top 10.','Write one "why now" line per account.','Put everything in a spreadsheet with columns: company, size, score, tier, trigger, contact, title, source, why now, next step.'])}
<div class="key"><b>Deliverable</b><ul><li>A 20-row scored target list ready for outreach.</li></ul></div>`,
vids:[['LinkedIn Sales Navigator prospecting',yt('LinkedIn Sales Navigator prospecting tutorial')],['How to build a target account list',yt('how to build target account list B2B')]],
quiz:[['How long should basic research per account take in a sprint?',['About 3 minutes','2 hours','No research'],0,'Fast and consistent; go deeper only for Tier 1.']]},

{m:9,id:'lab-outreach-sprint',t:'Lab 7: Outreach sprint, emails and call practice',min:120,body:`
${meta(['2 hours','Core skill','Your Lab 6 list, an AI chatbot, phone recorder','Output: 10 approved emails, 5 recorded calls'])}
${W('email')}
${lab('outreach',['Using your Tier 1 accounts, build 10 personalised emails in the builder above. Every check should be green.','Ask your supervisor to review 3 emails before sending any.','Write a 30-second call opener for your top 5 accounts.','Run the AI role-play prompt from Module 8 for each opener and note the objections you get.','Record yourself on your phone doing each call. Listen back and remove filler words.','Load the approved emails into the 14-day sequence (Module 6).','Log every touch in your CRM or spreadsheet the same day.'])}
<div class="key"><b>Deliverable</b><ul><li>10 approved emails, 5 recorded practice calls, a filled sequence calendar.</li></ul></div>`,
vids:[['Cold call role-play examples',yt('cold call role play example B2B IT')]],
quiz:[['Before sending outreach as an intern you should…',['Send everything immediately','Get templates approved by your supervisor','Skip the opt-out'],1,'Approval protects you, the company and the prospect.']]},

{m:9,id:'lab-discovery',t:'Lab 8: Discovery call simulation and hand-off brief',min:45,body:`
${meta(['45 minutes','Core skill','Simulator below','Output: meeting brief'])}
${W('disc')}
${lab('disc',['Play the simulator until you score 8 or more.','Note which SPIN question type each of your best choices was.','Fill the meeting brief template from Module 7 using what Sarah told you.','Use the downtime calculator (Lab 5) with Sarah’s numbers: 4 clinics, about 200 appointments a day.','Write the calendar invite text for the specialist meeting, with a 3-point agenda.'])}
<div class="key"><b>Deliverable</b><ul><li>A completed meeting brief and invite text.</li></ul></div>`,
vids:[['Discovery call role play',yt('discovery call role play SPIN selling')]],
quiz:[['Which response is a Need-payoff question?',['"How many servers do you have?"','"What would restoring in 4 hours mean for you?"','"Our product is the best."'],1,'The customer states the value.']]},

{m:9,id:'lab-capstone',t:'Lab 9: Capstone, a full account plan',min:180,body:`
${meta(['3 hours','Advanced','Everything so far','Output: 2-page account plan + 5-minute pitch'])}
<p>Bring it all together for one real Tier 1 prospect. This is the kind of document that impresses a manager, and a great portfolio piece for interviews and your internship report.</p>
<div class="copybox"><button class="copy">Copy</button><pre>ACCOUNT PLAN: [Company]
1. Snapshot: sector, size, locations, revenue estimate, IT team size
2. Technology: email platform (DNS check), cloud usage, known systems (job ads)
3. Regulation that applies: Privacy Act / NDB, SOCI, APRA, Essential Eight expectations
4. Triggers and timing: news, hires, end-of-life systems, budget cycle
5. Buying group: names, titles, what each cares about, champion candidate
6. Likely needs (hypotheses): top 3, each linked to a SnowShine service
7. Value story: cost of doing nothing (downtime estimate), outcome of fixing it
8. Outreach plan: channel, message, sequence, first 3 touches with dates
9. Discovery questions: 2 Situation, 2 Problem, 2 Implication, 2 Need-payoff
10. Risks: competitors, existing provider, timing
11. Next step and owner</pre></div>
${lab('cap',['Pick your strongest Tier 1 account from Lab 6.','Complete sections 1 to 5 using public research only.','Write 3 need hypotheses and map each to a service from Modules 2 and 3.','Estimate a cost-of-downtime story with the Lab 5 calculator.','Plan the outreach and write the first email with the Lab 7 builder.','Write your 8 SPIN questions.','Present it in 5 minutes to a friend, mentor or your supervisor and collect feedback.'])}
<div class="key"><b>Deliverable</b><ul><li>A 2-page account plan and a 5-minute pitch.</li></ul></div>`,
vids:[['How to write a strategic account plan',yt('how to write a strategic account plan B2B')]],
quiz:[['An account plan’s needs section should be written as…',['Facts you’re sure of','Hypotheses to test in discovery','A price list'],1,'You confirm them in conversation.']]}
);

/* keep lessons ordered by module */
L.sort((a,b)=>a.m-b.m);
})();
