/* Module 1: IT and networking foundations */
L.push(
{m:1,id:'it-infrastructure',t:'What IT infrastructure is',min:12,body:`
<p>Every business, from a 20-person accounting firm to a hospital, runs on <b>IT infrastructure</b>: the hardware, software, networks and services that let staff work and store information. When you talk to an IT manager, this is the world they look after every day.</p>
<h3>The building blocks</h3>
<div class="scroll"><svg viewBox="0 0 640 250" class="dg" role="img" aria-label="Layers of IT infrastructure from facilities at the bottom to users at the top">
<g font-size="15">
<rect x="40" y="10" width="560" height="34" rx="4" fill="var(--red)"/><text x="320" y="32" text-anchor="middle" fill="#fff" stroke="none">Users and devices: laptops, phones, printers</text>
<rect x="40" y="50" width="560" height="34" rx="4" fill="var(--blue)" opacity=".95"/><text x="320" y="72" text-anchor="middle" fill="#fff" stroke="none">Applications: email, finance, CRM, line-of-business apps</text>
<rect x="40" y="90" width="560" height="34" rx="4" fill="var(--blue)" opacity=".8"/><text x="320" y="112" text-anchor="middle" fill="#fff" stroke="none">Data: databases, file shares, backups</text>
<rect x="40" y="130" width="560" height="34" rx="4" fill="var(--blue)" opacity=".65"/><text x="320" y="152" text-anchor="middle" fill="#fff" stroke="none">Servers, storage and virtualisation</text>
<rect x="40" y="170" width="560" height="34" rx="4" fill="var(--blue)" opacity=".5"/><text x="320" y="192" text-anchor="middle" fill="#fff" stroke="none">Network: switches, routers, Wi-Fi, firewalls, internet</text>
<rect x="40" y="210" width="560" height="34" rx="4" fill="var(--soft)" stroke="var(--line)"/><text x="320" y="232" text-anchor="middle" fill="var(--ink)">Facilities: server room or data centre, power, cooling</text>
</g></svg></div>
<p>Security is not one layer. It runs through all of them: who can log in to the device, who can open the app, whether the data is encrypted, whether the network blocks attackers, whether the server room is locked.</p>
<h3>On-premises, hosted and cloud</h3>
<ul>
<li><b>On-premises</b>: the company owns servers in its own building. Full control, but they buy hardware every 4 to 6 years, and staff must patch, back up and fix it.</li>
<li><b>Colocation or hosted</b>: their servers sit in someone else's data centre, which provides power, cooling and security.</li>
<li><b>Public cloud</b>: they rent computing from AWS, Microsoft Azure or Google Cloud and pay for what they use.</li>
<li><b>Hybrid</b>: a mix. Most Australian mid-sized organisations are here, with some systems in the cloud (often Microsoft 365) and some still on-premises.</li>
</ul>
<h3>Who looks after it</h3>
<p>Smaller companies often have one IT manager plus an outsourced <b>managed service provider (MSP)</b>. Larger ones have internal teams for infrastructure, service desk, applications and security, led by a CIO. Knowing which model a company uses tells you who to talk to and what kind of help they might buy.</p>
<div class="key"><b>Remember</b><ul><li>Infrastructure is layered: facilities, network, servers, data, apps, users.</li><li>Most organisations are hybrid, part on-premises and part cloud.</li><li>Ageing hardware and stretched IT teams are two of the biggest reasons companies call a partner.</li></ul></div>
<div class="try"><b>Try it</b><p>Pick a local business you know (a hospital, a school, a supermarket). List 5 systems it must run, and guess whether each is on-premises or cloud.</p></div>`,
vids:[['What is IT infrastructure?',yt('what is IT infrastructure explained')],['On-premises vs cloud explained',yt('on premises vs cloud explained')]],
quiz:[['Which model mixes on-premises systems with public cloud?',['Colocation','Hybrid','SaaS'],1,'Hybrid combines both, and it is the most common setup.'],['What is an MSP?',['A cloud region','A managed service provider that runs IT for a company','A type of firewall'],1,'MSPs look after IT for companies that lack a large internal team.']]},

{m:1,id:'networking-basics',t:'Networking basics: how data moves',min:18,body:`
<p>You do not need to configure a router, but you must understand the words customers use: LAN, WAN, IP address, DNS, VPN, firewall, SD-WAN.</p>
<h3>A typical office network</h3>
<div class="scroll"><svg viewBox="0 0 680 230" class="dg" role="img" aria-label="Office network: laptops and phones connect through switch and Wi-Fi to a firewall and router, then the internet, reaching cloud services and a branch office over VPN">
<g fill="none" stroke="var(--line)" stroke-width="3"><path d="M95 60H190M95 120H190M95 180H190M260 120H330M410 120H470M550 120h30M520 95V50M520 145V185"/></g>
<g font-size="14" text-anchor="middle">
<rect x="20" y="42" width="75" height="36" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="57" y="65" fill="var(--ink)">Laptops</text>
<rect x="20" y="102" width="75" height="36" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="57" y="125" fill="var(--ink)">Phones</text>
<rect x="20" y="162" width="75" height="36" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="57" y="185" fill="var(--ink)">Printers</text>
<rect x="190" y="95" width="70" height="50" rx="5" fill="var(--blue)"/><text x="225" y="117" fill="#fff" stroke="none">Switch</text><text x="225" y="135" fill="#fff" stroke="none">Wi-Fi</text>
<rect x="330" y="95" width="80" height="50" rx="5" fill="var(--red)"/><text x="370" y="117" fill="#fff" stroke="none">Firewall</text><text x="370" y="135" fill="#fff" stroke="none">Router</text>
<ellipse cx="510" cy="120" rx="42" ry="26" fill="var(--tint)" stroke="var(--blue)"/><text x="510" y="125" fill="var(--ink)">Internet</text>
<rect x="580" y="102" width="90" height="36" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="625" y="125" fill="var(--ink)">Cloud apps</text>
<rect x="470" y="14" width="100" height="36" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="520" y="37" fill="var(--ink)">Branch (VPN)</text>
<rect x="465" y="185" width="110" height="36" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="520" y="208" fill="var(--ink)">Remote staff</text>
<text x="140" y="30" fill="var(--mute)">LAN</text><text x="520" y="80" fill="var(--mute)" font-size="13">WAN</text>
</g></svg></div>
<h3>Key terms</h3>
<dl class="terms">
<dt>LAN</dt><dd>Local area network: the devices in one building connected by switches and Wi-Fi.</dd>
<dt>WAN</dt><dd>Wide area network: links between offices, often over the internet. <b>SD-WAN</b> is software that manages those links smartly and is a common modernisation project.</dd>
<dt>IP address</dt><dd>A device's address on a network, like 192.168.1.20 (private) or a public address on the internet.</dd>
<dt>DNS</dt><dd>The internet's phone book: turns snowshine.example into an IP address. Attackers abuse it, so DNS filtering is a common security control.</dd>
<dt>Firewall</dt><dd>Decides which traffic is allowed in and out. "Next-generation" firewalls also inspect apps and threats (vendors: Fortinet, Palo Alto, Cisco).</dd>
<dt>VPN</dt><dd>An encrypted tunnel so remote staff or branch offices connect safely. Old VPNs are a frequent attack target; many companies are moving to <b>Zero Trust Network Access (ZTNA)</b>.</dd>
<dt>Bandwidth and latency</dt><dd>How much data fits through the link, and how long it takes. Remote Australian sites, like those in the NT, often struggle with both.</dd>
</dl>
<h3>The OSI model, the short version</h3>
<p>Engineers describe networks in 7 layers, from physical cables (layer 1) to applications (layer 7). For your job, remember three: <b>layer 3</b> is IP routing, <b>layer 4</b> is ports (for example 443 for HTTPS, 3389 for Remote Desktop, which should never be open to the internet), and <b>layer 7</b> is applications.</p>
<div class="key"><b>Remember</b><ul><li>Old firewalls, old VPNs and slow links between sites are network projects a partner can sell.</li><li>Port 3389 open to the internet is a classic ransomware entry point.</li></ul></div>
<div class="try"><b>Try it</b><p>On your laptop, open a terminal and run <code>nslookup cdu.edu.au</code> and <code>ipconfig</code> (Windows) or <code>ifconfig</code> (Mac). Find your private IP and the IP your DNS returns.</p></div>`,
vids:[['Computer networking full course (freeCodeCamp)',yt('freeCodeCamp computer networking full course')],['NetworkChuck: what is a VPN, firewall, DNS',yt('NetworkChuck DNS explained')],['OSI model explained',yt('OSI model explained simply')]],
quiz:[['What does DNS do?',['Encrypts traffic','Turns names into IP addresses','Blocks viruses'],1,'DNS is the internet’s phone book.'],['Which port should never be exposed to the internet?',['443 (HTTPS)','3389 (Remote Desktop)','80 (HTTP) redirect'],1,'Exposed RDP is a common ransomware entry point.'],['SD-WAN manages…',['Links between sites','Email filtering','Database backups'],0,'It routes traffic intelligently across WAN links.']]},

{m:1,id:'servers-virtualisation',t:'Servers, storage and virtualisation',min:14,body:`
<p>A <b>server</b> is a computer that provides a service to others: files, email, a database, a website. In the past one physical box ran one application. Today most servers are <b>virtual</b>.</p>
<h3>Virtualisation</h3>
<div class="scroll"><svg viewBox="0 0 600 200" class="dg" role="img" aria-label="One physical server running a hypervisor which hosts four virtual machines">
<g font-size="14" text-anchor="middle">
<rect x="30" y="150" width="540" height="40" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="300" y="175" fill="var(--ink)">Physical server: CPU, memory, disks</text>
<rect x="30" y="105" width="540" height="38" rx="5" fill="var(--red)"/><text x="300" y="129" fill="#fff" stroke="none">Hypervisor: VMware ESXi, Microsoft Hyper-V</text>
<g fill="var(--blue)"><rect x="30" y="20" width="126" height="78" rx="5"/><rect x="168" y="20" width="126" height="78" rx="5"/><rect x="306" y="20" width="126" height="78" rx="5"/><rect x="444" y="20" width="126" height="78" rx="5"/></g>
<g fill="#fff" stroke="none"><text x="93" y="55">VM: Windows</text><text x="93" y="75">file server</text><text x="231" y="55">VM: SQL</text><text x="231" y="75">database</text><text x="369" y="55">VM: Linux</text><text x="369" y="75">web app</text><text x="507" y="55">VM: domain</text><text x="507" y="75">controller</text></g>
</g></svg></div>
<p>A <b>hypervisor</b> lets one physical machine run many <b>virtual machines (VMs)</b>. VMware has been the market leader. After Broadcom bought VMware in 2023 it changed licensing, and many customers saw costs rise sharply. That pushed lots of organisations to look at moving VMs to Azure or AWS, or to other hypervisors. Ask "Are you on VMware, and how did the licensing changes affect you?" It is a strong conversation opener.</p>
<h3>Storage types</h3>
<ul><li><b>File storage</b>: shared folders (NAS, Windows file servers, Azure Files, Amazon FSx).</li><li><b>Block storage</b>: disks attached to servers and databases (SAN, Amazon EBS, Azure Managed Disks).</li><li><b>Object storage</b>: huge, cheap buckets for backups, images and archives (Amazon S3, Azure Blob).</li></ul>
<h3>Active Directory</h3>
<p>Most organisations use Microsoft <b>Active Directory (AD)</b> to manage users, passwords and computers. In the cloud it is joined by <b>Microsoft Entra ID</b> (formerly Azure AD). If AD is compromised, attackers control everything, which is why identity protection matters so much.</p>
<h3>End of life</h3>
<p>Software and hardware have support end dates. After that, no more security patches. Windows 10 support ended in October 2025, and older Windows Server versions are also past support. End-of-life systems are a reason to modernise and a risk under the Essential Eight.</p>
<div class="key"><b>Remember</b><ul><li>Most servers are VMs on VMware or Hyper-V.</li><li>VMware licensing changes and end-of-life systems are strong buying triggers.</li><li>Active Directory and Entra ID are the keys to the kingdom.</li></ul></div>
<div class="try"><b>Try it</b><p>Search a company's job ads on SEEK. Note which technologies appear (VMware, Hyper-V, Azure, AWS, Intune). That's their tech stack.</p></div>`,
vids:[['Virtualisation explained (IBM Technology)',yt('IBM Technology virtualization explained')],['File vs block vs object storage',yt('file vs block vs object storage explained')],['Active Directory explained',yt('Active Directory explained for beginners')]],
quiz:[['What runs multiple VMs on one physical machine?',['A hypervisor','A switch','A firewall'],0,'The hypervisor shares hardware between VMs.'],['Which storage suits huge backup archives cheaply?',['Block','Object','RAM'],1,'Object storage such as S3 or Blob is cheap at scale.']]},

{m:1,id:'how-it-teams-buy',t:'How IT teams think and buy',min:10,body:`
<p>Technology knowledge helps, but you also need to know <b>how organisations decide</b> to spend money on IT.</p>
<h3>The typical buying journey</h3>
<ol class="steps"><li><b>Trigger</b>: something changes, such as a breach in the news, an audit finding, a new CIO, a hardware refresh or a merger.</li><li><b>Problem defined</b>: IT writes down the issue and estimates impact.</li><li><b>Options explored</b>: they research, talk to vendors and partners, and get quotes.</li><li><b>Business case</b>: costs, risks and benefits go to the CFO or the board.</li><li><b>Procurement</b>: quotes, sometimes a formal tender, legal and security checks of the supplier.</li><li><b>Delivery</b>: a project runs, then often becomes an ongoing managed service.</li></ol>
<p>Your job is to appear at steps 1 to 3: be the helpful contact when they realise they have a problem.</p>
<h3>Money: CapEx vs OpEx</h3>
<p><b>CapEx</b> (capital expenditure) is buying assets like servers up front. <b>OpEx</b> (operating expenditure) is ongoing spending like cloud subscriptions. Cloud moves IT spending from CapEx to OpEx, which some CFOs like and some don't.</p>
<h3>The Australian financial year</h3>
<p>Australia's financial year runs 1 July to 30 June. Budgets are often planned between February and May. Organisations with unspent budget may buy quickly in May and June. Timing your outreach around this helps.</p>
<h3>Vendors, distributors and partners</h3>
<p>Microsoft, AWS, Fortinet and others are <b>vendors</b>. They rarely do the hands-on work for mid-sized customers. <b>Partners</b> (like SnowShine) design, implement and manage. Vendors run partner programs with funding and incentives, so partners often help customers access migration credits or assessments.</p>
<div class="key"><b>Remember</b><ul><li>Find companies at the trigger stage.</li><li>Australian budgets follow a July to June year.</li><li>Partners do the hands-on work that vendors don't.</li></ul></div>
<div class="try"><b>Try it</b><p>Write down 5 trigger events you could spot from public information (news, job ads, LinkedIn). Keep this list; you'll use it in Module 5.</p></div>`,
vids:[['CapEx vs OpEx in IT',yt('CapEx vs OpEx cloud explained')],['How B2B buyers make decisions',yt('B2B buying process explained')]],
quiz:[['When does the Australian financial year end?',['31 December','30 June','31 March'],1,'It runs 1 July to 30 June.'],['Moving to cloud generally shifts spending from…',['OpEx to CapEx','CapEx to OpEx','Neither'],1,'Subscriptions are operating expenditure.']]}
);
