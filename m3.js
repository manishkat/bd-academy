/* Module 3: Cybersecurity */
L.push(
{m:3,id:'security-basics',t:'Security basics: CIA triad and threats',min:16,body:`
<div class="scroll"><svg viewBox="0 0 560 230" class="dg" role="img" aria-label="CIA triad triangle: confidentiality, integrity, availability">
<polygon points="280,20 470,200 90,200" fill="var(--tint)" stroke="var(--blue)" stroke-width="3"/>
<g font-size="16" text-anchor="middle" font-weight="600"><text x="280" y="14" fill="var(--ink)">Confidentiality</text><text x="90" y="224" fill="var(--ink)">Integrity</text><text x="470" y="224" fill="var(--ink)">Availability</text></g>
<g font-size="14" text-anchor="middle" fill="var(--mute)"><text x="280" y="110">Only the right people see it</text><text x="280" y="132">Data isn't secretly changed</text><text x="280" y="154">Systems work when needed</text></g>
</svg></div>
<p>Every security control protects one or more of these three. A data breach hurts <b>confidentiality</b>. Fraudulent changes to payment details hurt <b>integrity</b>. Ransomware hurts all three, especially <b>availability</b>.</p>
<h3>Threats Australian organisations face most</h3>
<table class="stack"><thead><tr><th>Threat</th><th>How it works</th><th>Main defences</th></tr></thead><tbody>
<tr><td>Phishing</td><td>Fake emails steal passwords or install malware</td><td>Email filtering, training, MFA</td></tr>
<tr><td>Business email compromise</td><td>Attacker takes over or fakes an email account to redirect payments</td><td>MFA, payment verification, monitoring</td></tr>
<tr><td>Ransomware</td><td>Encrypts systems, often steals data first, then demands payment</td><td>Patching, MFA, EDR, immutable backups</td></tr>
<tr><td>Credential theft</td><td>Stolen or reused passwords used to log in</td><td>MFA, password managers, monitoring</td></tr>
<tr><td>Vulnerability exploitation</td><td>Unpatched internet-facing systems attacked</td><td>Fast patching, attack-surface scans</td></tr>
<tr><td>Supply chain</td><td>Attack via a supplier or software vendor</td><td>Vendor risk reviews, least privilege</td></tr>
<tr><td>Insider / human error</td><td>Mis-sent emails, misconfigurations</td><td>Training, data loss prevention</td></tr>
</tbody></table>
<h3>Risk = likelihood × impact</h3>
<p>Security leaders think in risk. A system that's easy to attack and holds sensitive data is a high risk. When you speak to executives, link security to business impact: downtime, lost revenue, regulatory fines, reputation.</p>
<h3>Key vocabulary</h3>
<dl class="terms"><dt>Vulnerability</dt><dd>A weakness, e.g. unpatched software.</dd><dt>Exploit</dt><dd>The method to abuse a vulnerability.</dd><dt>Threat actor</dt><dd>Who attacks: criminals, nation states, insiders, hacktivists.</dd><dt>Attack surface</dt><dd>Everything an attacker can reach from outside.</dd><dt>Defence in depth</dt><dd>Multiple layers so one failure doesn't mean compromise.</dd></dl>
<div class="key"><b>Remember</b><ul><li>CIA: confidentiality, integrity, availability.</li><li>Phishing, email compromise and ransomware dominate.</li><li>Talk risk and business impact, not just tools.</li></ul></div>
<div class="try"><b>Try it</b><p>Read the latest ASD Cyber Threat Report summary on <a href="https://www.cyber.gov.au/" target="_blank" rel="noopener">cyber.gov.au</a>. Write down 3 numbers you could use (carefully) in conversations.</p></div>`,
vids:[['Cybersecurity full course for beginners',yt('cyber security full course for beginners')],['CIA triad explained',yt('CIA triad explained cybersecurity')],['How ransomware works',yt('how ransomware attack works explained')]],
quiz:[['Ransomware that encrypts systems mainly attacks…',['Availability','Only confidentiality','Nothing'],0,'Systems become unusable; data theft also hits confidentiality.'],['Risk is commonly described as…',['Likelihood × impact','Cost ÷ users','Threats + firewalls'],0,'This is the standard way to prioritise.']]},

{m:3,id:'identity-zero-trust',t:'Identity, MFA and Zero Trust',min:15,body:`
<p>Most attacks today don't "break in"; they <b>log in</b> with stolen credentials. That's why identity is called the new perimeter.</p>
<h3>Core identity controls</h3>
<ul><li><b>Multi-factor authentication (MFA)</b>: something you know (password) plus something you have (phone app, security key) or are (fingerprint). <b>Phishing-resistant MFA</b> (FIDO2 security keys, passkeys, Windows Hello for Business) is the strongest and is required at higher Essential Eight maturity.</li><li><b>Single sign-on (SSO)</b>: one secure login for many apps.</li><li><b>Least privilege</b>: give people only the access they need.</li><li><b>Privileged access management (PAM)</b>: tightly control admin accounts, use separate admin accounts, just-in-time access.</li><li><b>Conditional access</b>: rules like "block sign-in from overseas" or "require a compliant device".</li><li><b>Joiner-mover-leaver process</b>: accounts created, changed and removed on time.</li></ul>
<h3>Zero Trust</h3>
<div class="scroll"><svg viewBox="0 0 640 170" class="dg" role="img" aria-label="Zero Trust: every request checks user, device and context before access to an app">
<g font-size="14" text-anchor="middle">
<rect x="10" y="60" width="100" height="50" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="60" y="90" fill="var(--ink)">Request</text>
<g fill="var(--blue)"><rect x="150" y="20" width="120" height="36" rx="5"/><rect x="150" y="67" width="120" height="36" rx="5"/><rect x="150" y="114" width="120" height="36" rx="5"/></g>
<g fill="#fff" stroke="none"><text x="210" y="43">User + MFA?</text><text x="210" y="90">Device healthy?</text><text x="210" y="137">Context normal?</text></g>
<rect x="320" y="60" width="130" height="50" rx="6" fill="var(--red)"/><text x="385" y="90" fill="#fff" stroke="none">Policy decision</text>
<rect x="500" y="60" width="130" height="50" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="565" y="83" fill="var(--ink)">Least-privilege</text><text x="565" y="101" fill="var(--ink)">access to app</text>
</g><g stroke="var(--line)" stroke-width="3" fill="none"><path d="M110 85h40M270 38h25v94h-25M270 85h50M450 85h50"/></g></svg></div>
<p>Zero Trust means <b>never trust, always verify</b>. Being on the office network doesn't make you trusted. Each request is checked: who you are, whether the device is managed and patched, whether the behaviour is normal. Then the user gets only the access needed.</p>
<h3>Why this sells</h3>
<p>Identity projects are often fast, high-impact and use tools the customer already licenses (Entra ID conditional access, Intune). They also map directly to Essential Eight controls (MFA, restrict admin privileges).</p>
<div class="key"><b>Remember</b><ul><li>Attackers log in rather than break in.</li><li>MFA everywhere, phishing-resistant for admins.</li><li>Zero Trust = verify user, device and context every time.</li></ul></div>
<div class="try"><b>Try it</b><p>Turn on an authenticator app or passkey for your own Google, Microsoft and LinkedIn accounts. Notice what the user experience feels like; you'll talk about it with customers.</p></div>`,
vids:[['Zero Trust explained (IBM Technology)',yt('IBM Technology zero trust explained')],['MFA and phishing-resistant MFA',yt('phishing resistant MFA FIDO2 explained')],['Entra ID conditional access explained',yt('Entra ID conditional access explained')]],
quiz:[['Which MFA type is strongest?',['SMS code','FIDO2 security key or passkey','Security question'],1,'Phishing-resistant methods can’t be relayed by fake sites.'],['Zero Trust assumes…',['The office network is safe','No request is trusted by default','Firewalls are enough'],1,'Verify every request.']]},

{m:3,id:'endpoint',t:'Endpoint security and device management',min:13,body:`
<p>An <b>endpoint</b> is any device that connects to the network: laptops, desktops, phones, tablets, servers. Endpoints are where malware runs and where users click, so they need strong protection.</p>
<h3>From antivirus to EDR, XDR and MDR</h3>
<table class="stack"><thead><tr><th>Term</th><th>What it does</th><th>Examples</th></tr></thead><tbody>
<tr><td>Antivirus</td><td>Blocks known malware by signature</td><td>Legacy tools</td></tr>
<tr><td>EDR</td><td>Endpoint detection and response: records behaviour, detects attacks, isolates devices</td><td>Microsoft Defender for Endpoint, CrowdStrike Falcon, SentinelOne</td></tr>
<tr><td>XDR</td><td>Extended: joins endpoint, email, identity and cloud signals</td><td>Microsoft Defender XDR, Palo Alto Cortex</td></tr>
<tr><td>MDR</td><td>Managed detection and response: people who watch the alerts 24/7 for you</td><td>Service from partners and vendors</td></tr>
</tbody></table>
<p>An EDR tool is useless if nobody looks at its alerts at 2 am on a Saturday, which is exactly when ransomware groups strike. That gap is why MDR services are in demand.</p>
<h3>Device management</h3>
<p>Tools like <b>Microsoft Intune</b> enforce settings on every device: encryption on, screen lock, approved apps only, updates installed, lost phones wiped. Combined with conditional access, an unmanaged or unpatched device can be blocked from company data.</p>
<h3>Hardening and patching</h3>
<p>Endpoints need patches for the operating system and apps (browsers, PDF readers, Office), disabled macros from the internet, and blocked risky features. These are literally Essential Eight strategies.</p>
<div class="key"><b>Remember</b><ul><li>EDR detects; MDR adds people watching 24/7.</li><li>Intune plus conditional access keeps unhealthy devices away from data.</li></ul></div>
<div class="try"><b>Try it</b><p>Ask yourself for a 50-person company: who watches security alerts on weekends? Write 3 discovery questions about endpoint coverage.</p></div>`,
vids:[['What is EDR?',yt('what is EDR endpoint detection and response explained')],['EDR vs XDR vs MDR',yt('EDR vs XDR vs MDR explained')],['Microsoft Intune overview',yt('Microsoft Intune overview for beginners')]],
quiz:[['What does MDR add to EDR?',['Cheaper licences','Humans monitoring and responding 24/7','A new firewall'],1,'Managed detection adds people and process.'],['Intune is used to…',['Manage and secure devices','Host websites','Store backups'],0,'It enforces device policies.']]},

{m:3,id:'data-backup-dr',t:'Data protection, backup and disaster recovery',min:16,body:`
<h3>Data protection</h3>
<p>Protecting data means knowing <b>what</b> sensitive data you have, <b>where</b> it lives, and <b>who</b> can reach it. Tools such as Microsoft Purview classify documents (e.g. "Confidential – Health"), apply encryption and stop them being emailed outside the company (data loss prevention, DLP). Good data hygiene also means deleting what you don't need; data you don't hold can't be breached.</p>
<h3>Backup</h3>
<div class="scroll"><svg viewBox="0 0 560 190" class="dg" role="img" aria-label="3-2-1-1-0 backup rule">
<g font-size="15" text-anchor="middle">
<g fill="var(--blue)"><rect x="10" y="30" width="96" height="90" rx="6"/><rect x="120" y="30" width="96" height="90" rx="6"/><rect x="230" y="30" width="96" height="90" rx="6"/><rect x="340" y="30" width="96" height="90" rx="6"/></g>
<rect x="450" y="30" width="96" height="90" rx="6" fill="var(--red)"/>
<g fill="#fff" stroke="none" font-size="30" font-weight="700"><text x="58" y="88">3</text><text x="168" y="88">2</text><text x="278" y="88">1</text><text x="388" y="88">1</text><text x="498" y="88">0</text></g>
<g fill="var(--ink)" font-size="14"><text x="58" y="145">copies</text><text x="168" y="145">media types</text><text x="278" y="145">off-site</text><text x="388" y="145">immutable</text><text x="388" y="163">or offline</text><text x="498" y="145">errors after</text><text x="498" y="163">restore test</text></g>
</g></svg></div>
<p>The classic <b>3-2-1 rule</b> has grown to <b>3-2-1-1-0</b> because ransomware gangs target backups first. An <b>immutable</b> copy can't be changed or deleted for a set period, even by an admin. "Zero errors" means restores are actually tested.</p>
<p>Important: <b>Microsoft 365 is not a backup</b>. Microsoft keeps the service running, but under shared responsibility the customer protects their own data, so many companies add a third-party Microsoft 365 backup.</p>
<h3>Disaster recovery (DR) and business continuity</h3>
<dl class="terms"><dt>RTO</dt><dd>Recovery time objective: how quickly a system must be back (e.g. 4 hours).</dd><dt>RPO</dt><dd>Recovery point objective: how much data loss is acceptable (e.g. last 15 minutes).</dd><dt>DRaaS</dt><dd>Disaster recovery as a service: replicate servers to the cloud (e.g. Azure Site Recovery) and fail over if the site is lost.</dd><dt>BCP</dt><dd>Business continuity plan: how the business keeps running, not just IT.</dd></dl>
<p>Tighter RTO and RPO cost more. Helping a customer pick realistic targets is consulting value.</p>
<div class="key"><b>Remember</b><ul><li>Know, locate and limit sensitive data.</li><li>3-2-1-1-0 with immutable, tested backups.</li><li>Microsoft 365 needs its own backup.</li><li>RTO = how fast; RPO = how much data lost.</li></ul></div>
<div class="try"><b>Try it</b><p>For a medical clinic, propose an RTO and RPO for its patient system and its marketing website, and explain the difference in one sentence.</p></div>`,
vids:[['3-2-1 backup rule explained',yt('3-2-1 backup rule explained')],['RTO vs RPO',yt('RTO vs RPO explained')],['Does Microsoft 365 need backup?',yt('does Microsoft 365 need backup shared responsibility')]],
quiz:[['RPO describes…',['How fast you recover','How much data you can afford to lose','Backup cost'],1,'Recovery point = data loss window.'],['Why immutable backups?',['They’re faster','Ransomware can’t delete or encrypt them','They’re free'],1,'Attackers target backups first.']]},

{m:3,id:'essential-eight',t:'The Essential Eight in depth',min:20,body:`
<p>The <b>Essential Eight</b> is published by the Australian Signals Directorate (ASD) through its Australian Cyber Security Centre. It's mandatory for non-corporate Commonwealth entities and widely used as a benchmark by states, councils, schools and businesses. You'll hear it constantly in Australian security conversations.</p>
<table class="stack"><thead><tr><th>Strategy</th><th>What it means</th><th>Typical project</th></tr></thead><tbody>
<tr><td>1. Application control</td><td>Only approved programs can run</td><td>WDAC, AppLocker or third-party allow-listing</td></tr>
<tr><td>2. Patch applications</td><td>Update browsers, Office, PDF readers etc. quickly; remove unsupported apps</td><td>Patch management service</td></tr>
<tr><td>3. Configure Microsoft Office macro settings</td><td>Block macros from the internet; allow only trusted ones</td><td>Intune or Group Policy configuration</td></tr>
<tr><td>4. User application hardening</td><td>Browsers can't run risky content; disable unneeded features</td><td>Browser and Office hardening</td></tr>
<tr><td>5. Restrict administrative privileges</td><td>Few admins, separate admin accounts, reviewed regularly</td><td>PAM, admin tiering</td></tr>
<tr><td>6. Patch operating systems</td><td>Update Windows, servers, network devices fast; replace unsupported OS</td><td>Patching, upgrades, Intune</td></tr>
<tr><td>7. Multi-factor authentication</td><td>MFA for users and admins, phishing-resistant at higher levels</td><td>Entra ID, conditional access, FIDO2</td></tr>
<tr><td>8. Regular backups</td><td>Back up important data, protect and test restores</td><td>Immutable backup, restore testing</td></tr>
</tbody></table>
<h3>Maturity levels</h3>
<div class="ml"><div><b>ML0</b><span>Not meeting ML1</span></div><div><b>ML1</b><span>Basic, stops opportunistic attackers using common tools</span></div><div><b>ML2</b><span>Stops attackers willing to invest a bit more effort</span></div><div class="top"><b>ML3</b><span>Stops more adaptive attackers who target the organisation</span></div></div>
<p>ASD advises reaching the same maturity level across <b>all eight</b> before going higher. Your overall maturity is really as strong as your weakest strategy.</p>
<h3>How partners make money here</h3>
<ol class="steps"><li><b>Assessment</b>: measure current maturity for each strategy (a natural first, paid engagement).</li><li><b>Roadmap</b>: what to fix first and cost.</li><li><b>Uplift projects</b>: implement controls.</li><li><b>Managed service</b>: keep patching, monitoring and reporting maturity.</li></ol>
<p>Discovery question: "Have you had an Essential Eight assessment, and what maturity level did you reach?" If the answer is "no" or "ML0–1", that's a clear need.</p>
<div class="key"><b>Remember</b><ul><li>Learn the eight names exactly.</li><li>Maturity levels 0 to 3, same level across all eight.</li><li>Assessment → roadmap → uplift → managed service.</li></ul></div>
<div class="try"><b>Try it</b><p>Read <a href="https://www.cyber.gov.au/resources-business-and-government/essential-cybersecurity/essential-eight" target="_blank" rel="noopener">ASD's Essential Eight page</a>. Then write the eight from memory. Repeat daily until perfect.</p></div>`,
vids:[['Essential Eight explained',yt('Essential Eight ACSC explained')],['Essential Eight maturity model walkthrough',yt('Essential Eight maturity model levels walkthrough')]],
quiz:[['Which is NOT one of the Essential Eight?',['Regular backups','Penetration testing','Patch applications'],1,'Pen testing is useful but not one of the eight.'],['ASD recommends…',['Reaching ML3 on one strategy first','The same maturity level across all eight before going higher','Skipping MFA'],1,'Uniform maturity avoids weak spots.'],['A natural first paid engagement is…',['An Essential Eight assessment','A 5-year contract','Hardware sales'],0,'Assessments lead to roadmaps and projects.']]},

{m:3,id:'secops-ir',t:'Security operations and incident response',min:14,body:`
<h3>The security operations centre (SOC)</h3>
<p>A SOC is the team (internal or outsourced) that watches for attacks around the clock. It uses a <b>SIEM</b> (security information and event management, e.g. Microsoft Sentinel, Splunk) to collect logs from firewalls, endpoints, identity and cloud, and raise alerts. <b>SOAR</b> tools automate responses. Few mid-sized companies can staff a 24/7 SOC, so they buy MDR or SOC-as-a-service.</p>
<h3>Incident response lifecycle (NIST)</h3>
<div class="scroll"><svg viewBox="0 0 640 140" class="dg" role="img" aria-label="Incident response: prepare, detect and analyse, contain eradicate recover, post-incident review">
<g font-size="14" text-anchor="middle">
<rect x="10" y="40" width="140" height="56" rx="6" fill="var(--blue)"/><text x="80" y="73" fill="#fff" stroke="none">Prepare</text>
<rect x="170" y="40" width="140" height="56" rx="6" fill="var(--blue)"/><text x="240" y="65" fill="#fff" stroke="none">Detect &amp;</text><text x="240" y="83" fill="#fff" stroke="none">analyse</text>
<rect x="330" y="40" width="140" height="56" rx="6" fill="var(--red)"/><text x="400" y="65" fill="#fff" stroke="none">Contain, eradicate,</text><text x="400" y="83" fill="#fff" stroke="none">recover</text>
<rect x="490" y="40" width="140" height="56" rx="6" fill="var(--blue)"/><text x="560" y="65" fill="#fff" stroke="none">Lessons</text><text x="560" y="83" fill="#fff" stroke="none">learned</text>
</g><g stroke="var(--line)" stroke-width="3" fill="none"><path d="M150 68h20M310 68h20M470 68h20M560 96v28H80v-28"/></g></svg></div>
<p>Preparation is where partners help most: an incident response plan, contact lists, tabletop exercises (practice scenarios with executives), and an incident response retainer so experts are on call.</p>
<h3>Testing</h3>
<ul><li><b>Vulnerability scanning</b>: automated search for known weaknesses.</li><li><b>Penetration testing</b>: ethical hackers try to break in.</li><li><b>Red team</b>: realistic, stealthy attack simulation.</li><li><b>Phishing simulation</b>: test and train staff.</li></ul>

<div class="key"><b>Remember</b><ul><li>SIEM collects; SOC people act; MDR outsources it.</li><li>Prepare before incidents: plan, practice, retainer.</li></ul></div>
<div class="try"><b>Try it</b><p>Write a one-page tabletop scenario: "Finance manager's email is compromised and a supplier's bank details are changed." List who must act in the first hour.</p></div>`,
vids:[['What is a SOC?',yt('what is a security operations center SOC explained')],['What is a SIEM?',yt('what is SIEM explained')],['Incident response lifecycle',yt('NIST incident response lifecycle explained')]],
quiz:[['A SIEM mainly…',['Collects and correlates logs to raise alerts','Backs up files','Encrypts email'],0,'It’s the central log and alert platform.'],['A tabletop exercise is…',['A furniture audit','A practice incident scenario discussion','A penetration test'],1,'It rehearses decisions before a real incident.']]}
);
