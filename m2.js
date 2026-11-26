/* Module 2: Cloud computing */
L.push(
{m:2,id:'what-is-cloud',t:'What cloud computing really is',min:14,body:`
<p><b>Cloud computing</b> means renting computing resources (servers, storage, databases, software) over the internet, on demand, and paying for what you use. The customer doesn't own the hardware; AWS, Microsoft or Google do.</p>
<h3>The five essential characteristics (NIST definition)</h3>
<ol><li><b>On-demand self-service</b>: create a server in minutes without calling anyone.</li><li><b>Broad network access</b>: use it from anywhere over the network.</li><li><b>Resource pooling</b>: many customers share huge data centres safely.</li><li><b>Rapid elasticity</b>: scale up for busy times, down when quiet.</li><li><b>Measured service</b>: pay per hour, per gigabyte, per user.</li></ol>
<h3>Why businesses move</h3>
<table class="stack"><thead><tr><th>Benefit</th><th>What it means to a customer</th></tr></thead><tbody>
<tr><td>No hardware refresh</td><td>No more $200k server purchase every five years</td></tr>
<tr><td>Speed</td><td>New projects start in days, not months</td></tr>
<tr><td>Resilience</td><td>Built-in options to survive a data centre failure</td></tr>
<tr><td>Security tools</td><td>Access to enterprise-grade security they couldn't build</td></tr>
<tr><td>Scale</td><td>Handle growth or seasonal peaks</td></tr>
</tbody></table>
<h3>Why some don't (or regret it)</h3>
<ul><li><b>Cost surprises</b>: badly managed cloud can cost more than on-premises.</li><li><b>Skills gap</b>: their team knows servers, not cloud.</li><li><b>Data sovereignty</b>: some must keep data in Australia (all three big providers have Australian regions).</li><li><b>Legacy apps</b> that don't move easily.</li></ul>
<p>Every one of these concerns is an opportunity for a partner: cost optimisation, training and managed services, compliant architecture and modernisation.</p>
<div class="key"><b>Remember</b><ul><li>Cloud = on-demand, elastic, pay-as-you-go computing.</li><li>The objections to cloud are themselves services SnowShine can offer.</li></ul></div>
<div class="try"><b>Try it</b><p>Open the <a href="https://calculator.aws/" target="_blank" rel="noopener">AWS Pricing Calculator</a>. Price one small Windows server in the Sydney region running 24/7. Compare that with buying a $10,000 server lasting 5 years.</p></div>`,
vids:[['AWS Certified Cloud Practitioner, full course (freeCodeCamp)','https://www.youtube.com/watch?v=3hLmDS179YE'],['What is cloud computing? (IBM Technology)',yt('IBM Technology what is cloud computing')]],
quiz:[['Which is a NIST cloud characteristic?',['Annual licensing','Rapid elasticity','Fixed capacity'],1,'Elasticity means scaling up and down quickly.'],['A customer worried about cost overruns may need…',['Cloud cost optimisation','More servers','A new firewall'],0,'Optimisation and FinOps address overspend.']]},

{m:2,id:'service-deployment-models',t:'Service and deployment models',min:14,body:`
<h3>Service models: who manages what</h3>
<div class="layer">
<div class="lh">Layer</div><div class="lh">On-prem</div><div class="lh">IaaS</div><div class="lh">PaaS</div><div class="lh">SaaS</div>
<div class="lh">Data &amp; users</div><div class="you">You</div><div class="you">You</div><div class="you">You</div><div class="you">You</div>
<div class="lh">Application</div><div class="you">You</div><div class="you">You</div><div class="you">You</div><div class="them">Provider</div>
<div class="lh">OS &amp; runtime</div><div class="you">You</div><div class="you">You</div><div class="them">Provider</div><div class="them">Provider</div>
<div class="lh">Virtualisation</div><div class="you">You</div><div class="them">Provider</div><div class="them">Provider</div><div class="them">Provider</div>
<div class="lh">Hardware</div><div class="you">You</div><div class="them">Provider</div><div class="them">Provider</div><div class="them">Provider</div>
</div>
<ul><li><b>IaaS</b>, infrastructure as a service: rent VMs, disks, networks (Amazon EC2, Azure VMs). Most like on-premises; easiest first step.</li><li><b>PaaS</b>, platform as a service: the provider runs the OS and runtime; you deploy code or data (Azure App Service, Amazon RDS, Azure SQL).</li><li><b>SaaS</b>, software as a service: you just use the software (Microsoft 365, Salesforce, Xero).</li></ul>
<h3>The shared responsibility model</h3>
<p>The provider is responsible for security <i>of</i> the cloud: buildings, hardware, global network, the hypervisor. The customer is responsible for security <i>in</i> the cloud: who has access, settings, data, patching their VMs. A huge share of cloud incidents are customer misconfigurations, such as a storage bucket left public or an admin account without MFA.</p>
<h3>Deployment models</h3>
<ul><li><b>Public cloud</b>: shared infrastructure from AWS, Azure, Google.</li><li><b>Private cloud</b>: dedicated to one organisation, on-premises or hosted.</li><li><b>Hybrid cloud</b>: public plus private or on-premises, connected.</li><li><b>Multi-cloud</b>: more than one public provider, for example Microsoft 365 plus AWS.</li></ul>
<div class="key"><b>Remember</b><ul><li>Data and identity are always the customer's responsibility.</li><li>That's why cloud customers still need security services.</li></ul></div>
<div class="try"><b>Try it</b><p>Classify these: Gmail, Amazon EC2, Azure SQL Database, Zoom, Heroku. (SaaS, IaaS, PaaS, SaaS, PaaS.)</p></div>`,
vids:[['IaaS vs PaaS vs SaaS',yt('IaaS PaaS SaaS explained')],['Shared responsibility model',yt('AWS shared responsibility model explained')]],
quiz:[['Microsoft 365 is…',['IaaS','PaaS','SaaS'],2,'You only use the software.'],['Under shared responsibility, who secures user accounts in AWS?',['AWS','The customer','Nobody'],1,'Identity and access are always the customer’s job.']]},

{m:2,id:'aws-core',t:'AWS core services',min:18,body:`
<p>Amazon Web Services is the largest public cloud. It has hundreds of services, but about fifteen cover most conversations.</p>
<h3>How AWS is organised</h3>
<p><b>Regions</b> are geographic areas (Australia has Sydney, ap-southeast-2, and Melbourne, ap-southeast-4). Each region has several <b>Availability Zones</b>: separate data centres so one can fail without taking down the others.</p>
<table class="stack"><thead><tr><th>Category</th><th>Service</th><th>Plain English</th></tr></thead><tbody>
<tr><td>Compute</td><td>EC2</td><td>Virtual servers</td></tr>
<tr><td>Compute</td><td>Lambda</td><td>Run code without servers, pay per run</td></tr>
<tr><td>Containers</td><td>ECS, EKS</td><td>Run containerised apps, EKS = Kubernetes</td></tr>
<tr><td>Storage</td><td>S3</td><td>Object storage for files, backups, websites</td></tr>
<tr><td>Storage</td><td>EBS, EFS, FSx</td><td>Disks, shared file systems</td></tr>
<tr><td>Database</td><td>RDS, Aurora, DynamoDB</td><td>Managed SQL databases, NoSQL</td></tr>
<tr><td>Network</td><td>VPC</td><td>Your private network inside AWS</td></tr>
<tr><td>Network</td><td>Direct Connect, Site-to-Site VPN</td><td>Connect the office to AWS</td></tr>
<tr><td>Identity</td><td>IAM, IAM Identity Center</td><td>Users, roles, permissions, single sign-on</td></tr>
<tr><td>Security</td><td>GuardDuty, Security Hub, KMS, WAF</td><td>Threat detection, posture, encryption keys, web firewall</td></tr>
<tr><td>Operations</td><td>CloudWatch, CloudTrail</td><td>Monitoring, audit log of every action</td></tr>
<tr><td>Backup</td><td>AWS Backup</td><td>Central backup policies</td></tr>
<tr><td>Migration</td><td>Application Migration Service, DMS</td><td>Move servers, move databases</td></tr>
</tbody></table>
<h3>The Well-Architected Framework</h3>
<p>AWS judges good design on six pillars: operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability. Partners often offer a "Well-Architected Review" as a low-risk first engagement. It's a great thing to offer when a prospect already uses AWS.</p>
<h3>Commercial terms you'll hear</h3>
<ul><li><b>On-demand</b> vs <b>Savings Plans / Reserved Instances</b>: commit for 1 or 3 years for big discounts.</li><li><b>Free tier</b>: limited free usage for learning.</li><li><b>Migration Acceleration Program (MAP)</b>: AWS funding to help customers migrate through partners.</li></ul>
<div class="key"><b>Remember</b><ul><li>Region and Availability Zone, EC2, S3, VPC, IAM, RDS.</li><li>A Well-Architected Review is a soft first offer.</li></ul></div>
<div class="try"><b>Try it</b><p>Create an AWS Free Tier account (use a card with spending alerts on, and set a $1 budget alarm first). Launch and then terminate one t2.micro or t3.micro instance. Doing it once makes the words real.</p></div>`,
vids:[['AWS Cloud Practitioner full course (freeCodeCamp)','https://www.youtube.com/watch?v=3hLmDS179YE'],['AWS Well-Architected Framework explained',yt('AWS Well-Architected Framework six pillars explained')],['AWS Skill Builder (free official training)','https://skillbuilder.aws/']],
quiz:[['What is an Availability Zone?',['A pricing tier','A separate data centre within a region','A security group'],1,'Several AZs make a region resilient.'],['Which AWS service records every API action for audit?',['CloudTrail','S3','Lambda'],0,'CloudTrail is the audit log.'],['A gentle first engagement for an existing AWS customer is…',['A full rebuild','A Well-Architected Review','Selling more EC2'],1,'It finds risks and savings with low commitment.']]},

{m:2,id:'azure-m365',t:'Microsoft Azure and Microsoft 365',min:18,body:`
<p>Most Australian organisations already pay Microsoft for Windows and <b>Microsoft 365</b> (email, Teams, SharePoint, OneDrive). That makes Azure a natural next step for them, and makes Microsoft security a big partner market.</p>
<h3>How Azure is organised</h3>
<p><b>Tenant</b> (your Entra ID directory) → <b>management groups</b> → <b>subscriptions</b> (billing units) → <b>resource groups</b> → <b>resources</b>. Australian regions include Australia East (Sydney), Australia Southeast (Melbourne) and Australia Central (Canberra, aimed at government).</p>
<table class="stack"><thead><tr><th>Category</th><th>Service</th><th>Plain English</th></tr></thead><tbody>
<tr><td>Compute</td><td>Virtual Machines, Azure Virtual Desktop</td><td>Servers; Windows desktops delivered from the cloud</td></tr>
<tr><td>Apps</td><td>App Service, Functions, AKS</td><td>Host web apps, serverless code, Kubernetes</td></tr>
<tr><td>Storage</td><td>Blob, Files, Managed Disks</td><td>Object, file shares, VM disks</td></tr>
<tr><td>Database</td><td>Azure SQL, Cosmos DB</td><td>Managed SQL, NoSQL</td></tr>
<tr><td>Network</td><td>VNet, VPN Gateway, ExpressRoute, Azure Firewall</td><td>Private network, links to office, firewall</td></tr>
<tr><td>Identity</td><td>Microsoft Entra ID</td><td>Sign-in, MFA, conditional access</td></tr>
<tr><td>Security</td><td>Defender for Cloud, Microsoft Sentinel</td><td>Cloud posture and threat protection; SIEM</td></tr>
<tr><td>Devices</td><td>Intune, Defender for Endpoint</td><td>Manage and protect laptops and phones</td></tr>
<tr><td>Data</td><td>Microsoft Purview</td><td>Classify and protect sensitive data</td></tr>
<tr><td>Backup &amp; DR</td><td>Azure Backup, Site Recovery</td><td>Backups; fail over servers to Azure</td></tr>
<tr><td>Migration</td><td>Azure Migrate</td><td>Discover and move servers</td></tr>
</tbody></table>
<h3>Microsoft 365 licences matter</h3>
<p>Licence level decides which security features a customer already owns. <b>Business Premium</b> (up to 300 users) and <b>E5</b> include strong tools like Intune, Defender and conditional access. Many companies pay for these and never switch them on. Asking "Which Microsoft 365 licence are you on?" can uncover quick wins: configuring what they already own.</p>
<h3>Landing zones</h3>
<p>A <b>landing zone</b> is a well-designed starting setup (accounts, networks, identity, policies, logging) before workloads move in. Both AWS and Azure publish reference designs. Partners commonly sell "landing zone build" as phase one of migration.</p>
<div class="key"><b>Remember</b><ul><li>Microsoft-heavy customers lean to Azure.</li><li>Business Premium or E5 security features are often unused, which makes an easy conversation.</li><li>Landing zone = foundation before migration.</li></ul></div>
<div class="try"><b>Try it</b><p>Complete the first Microsoft Learn module for AZ-900 ("Describe cloud computing") at <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" target="_blank" rel="noopener">learn.microsoft.com</a>.</p></div>`,
vids:[['Azure Fundamentals AZ-900 full course (freeCodeCamp)','https://www.youtube.com/watch?v=5abffC-K40c'],['John Savill AZ-900 study cram',yt('John Savill AZ-900 study cram')],['Microsoft 365 Business Premium security features',yt('Microsoft 365 Business Premium security features explained')]],
quiz:[['What sits directly above resource groups in Azure?',['Subscriptions','Regions','Blobs'],0,'Resource groups live inside subscriptions.'],['Which tool manages laptops and phones?',['Intune','Sentinel','Cosmos DB'],0,'Intune is device management.'],['Why ask about a prospect’s Microsoft 365 licence?',['To sell them a cheaper one','They may already own security tools they haven’t configured','It’s required by law'],1,'Unused licensed features are quick wins.']]},

{m:2,id:'migration',t:'Cloud migration and modernisation',min:16,body:`
<h3>The migration journey</h3>
<ol class="steps"><li><b>Assess</b>: discover all servers and apps, map dependencies, estimate cost (tools: Azure Migrate, AWS Migration Evaluator).</li><li><b>Plan</b>: pick a strategy per app and group them into waves.</li><li><b>Build the landing zone</b>: identity, network, security, logging.</li><li><b>Migrate</b>: move in waves, test, cut over.</li><li><b>Optimise and operate</b>: right-size, reserve, monitor, secure. Often an ongoing managed service.</li></ol>
<h3>The 7 Rs</h3>
<table class="stack"><thead><tr><th>Strategy</th><th>What happens</th><th>Effort</th></tr></thead><tbody>
<tr><td>Retire</td><td>Switch off what nobody uses</td><td>Lowest</td></tr>
<tr><td>Retain</td><td>Keep on-premises for now</td><td>None now</td></tr>
<tr><td>Rehost</td><td>Lift and shift VMs unchanged</td><td>Low</td></tr>
<tr><td>Relocate</td><td>Move a VMware estate as a whole (e.g. VMware on Azure or AWS)</td><td>Low</td></tr>
<tr><td>Replatform</td><td>Small changes, e.g. move a database to a managed service</td><td>Medium</td></tr>
<tr><td>Repurchase</td><td>Replace with SaaS, e.g. on-prem Exchange to Microsoft 365</td><td>Medium</td></tr>
<tr><td>Refactor</td><td>Re-architect cloud-native</td><td>Highest</td></tr>
</tbody></table>
<h3>Modernisation beyond migration</h3>
<ul><li>Replace old file servers with SharePoint or Azure Files.</li><li>Move desktops to Azure Virtual Desktop or Windows 365.</li><li>Replace old VPNs with Zero Trust access.</li><li>Upgrade networks with SD-WAN.</li></ul>
<h3>Cost management (FinOps)</h3>
<p>FinOps is the practice of managing cloud spend: tagging resources by owner, turning off idle servers, right-sizing, buying Savings Plans or Reservations. Cloud bills that grow faster than planned are one of the most common complaints. "Who owns your cloud bill?" is a powerful question.</p>
<div class="key"><b>Remember</b><ul><li>Assess, plan, land, migrate, optimise.</li><li>Most first moves are rehost or repurchase.</li><li>Cost optimisation is a door-opener with existing cloud users.</li></ul></div>
<div class="try"><b>Try it</b><p>For a fictional company with an Exchange server, a SQL database, a file server and a 15-year-old finance app, choose an R for each and write one sentence why.</p></div>`,
vids:[['7 Rs of cloud migration',yt('7 Rs cloud migration strategy explained')],['Azure Migrate demo',yt('Azure Migrate assessment demo')],['What is FinOps?',yt('what is FinOps cloud cost management explained')]],
quiz:[['Moving on-prem Exchange to Microsoft 365 is…',['Rehost','Repurchase','Retain'],1,'Replacing with SaaS is repurchase.'],['What comes before migrating workloads?',['Landing zone','Decommissioning','Billing'],0,'Build the secure foundation first.']]}
);
