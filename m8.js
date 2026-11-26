/* Module 8: CRM, reporting, AI and your plan */
L.push(
{m:8,id:'crm',t:'CRM and pipeline management',min:14,body:`
<p>A <b>CRM</b> (customer relationship management system) is where every company, contact, activity and opportunity lives. Common ones: HubSpot, Salesforce, Zoho, Microsoft Dynamics, Pipedrive.</p>
<h3>Core objects</h3>
<ul><li><b>Company (account)</b>: the organisation.</li><li><b>Contact</b>: a person there.</li><li><b>Activity</b>: each email, call, meeting, with notes.</li><li><b>Deal (opportunity)</b>: a potential sale with stage and value.</li></ul>
<h3>Fields to keep clean</h3>
<table class="stack"><thead><tr><th>Field</th><th>Why</th></tr></thead><tbody>
<tr><td>ICP score and tier</td><td>Prioritise work</td></tr>
<tr><td>Trigger and date found</td><td>Personalise and time outreach</td></tr>
<tr><td>Lead source</td><td>Learn which channels work; privacy record</td></tr>
<tr><td>Stage</td><td>Pipeline reporting</td></tr>
<tr><td>Next step and date</td><td>Nothing falls through the cracks</td></tr>
<tr><td>Opt-out status</td><td>Compliance</td></tr>
<tr><td>Notes in customer's words</td><td>Better hand-offs</td></tr>
</tbody></table>
<h3>Habits</h3>
<ul><li>Log activities the same day, ideally immediately.</li><li>Every open lead has a next step with a date.</li><li>Clean duplicates weekly.</li><li>Never store sensitive personal information you don't need.</li></ul>
<p>Free practice: create a free HubSpot CRM account and enter 10 practice leads, a sequence and a deal.</p>
<div class="key"><b>Remember</b><ul><li>If it isn't in the CRM, it didn't happen.</li><li>Every lead needs a next step and a date.</li></ul></div>
<div class="try"><b>Try it</b><p>Complete HubSpot Academy's free Inbound Sales or Sales Software course and earn the certificate for your LinkedIn.</p></div>`,
vids:[['HubSpot CRM tutorial for beginners',yt('HubSpot CRM tutorial for beginners')],['HubSpot Academy (free certifications)','https://academy.hubspot.com/']],
quiz:[['Every open lead should have…',['A next step and date','An attachment','Three phone numbers'],0,'This keeps the pipeline moving.']]},

{m:8,id:'metrics-reports',t:'Metrics and activity reports',min:12,body:`
<h3>The metrics that matter</h3>
<div class="funnel">
<div class="bar"><div class="fill" style="width:100%">Companies researched</div><span class="n">200</span></div>
<div class="bar"><div class="fill" style="width:60%">Contacts found</div><span class="n">120</span></div>
<div class="bar"><div class="fill" style="width:40%">Contacted</div><span class="n">80</span></div>
<div class="bar"><div class="fill" style="width:14%">Replied</div><span class="n">16</span></div>
<div class="bar"><div class="fill hot" style="width:7%">Discovery</div><span class="n">6</span></div>
<div class="bar"><div class="fill hot" style="width:4%">Mtg</div><span class="n">2</span></div>
</div>
<p class="note">Example month to show the shape; agree real targets with your manager.</p>
<ul><li><b>Activity</b>: research, emails, calls, LinkedIn touches.</li><li><b>Conversion</b>: reply rate = replies ÷ contacted; meeting rate = meetings ÷ contacted.</li><li><b>Outcome</b>: qualified meetings held, pipeline value created, deals won from your meetings.</li></ul>
<h3>Weekly report template</h3>
<div class="copybox"><button class="copy">Copy</button><pre>WEEK ENDING:
ACTIVITY
- Companies researched / contacts added:
- Emails / calls / LinkedIn:
RESULTS
- Replies (positive / neutral / negative):
- Discovery calls:
- Specialist meetings booked / held:
PIPELINE
- [Company] – [stage] – [next step, date]
INSIGHTS
- What worked (sector, message, channel):
- What didn't:
NEXT WEEK
- Focus:
HELP NEEDED
-</pre></div>
<h3>Make reports useful</h3>
<p>Managers value insight more than raw numbers: "Health organisations replied twice as often when I mentioned Microsoft 365 backup." Show trends week to week.</p>
<div class="key"><b>Remember</b><ul><li>Activity → conversion → outcome.</li><li>Always add an insight and a request.</li></ul></div>
<div class="try"><b>Try it</b><p>Build a simple spreadsheet with weekly columns for each metric and a formula for reply rate.</p></div>`,
vids:[['SDR metrics and KPIs',yt('SDR metrics KPIs explained')]],
quiz:[['Reply rate is…',['Replies ÷ contacted','Calls ÷ days','Meetings × 2'],0,'A key conversion metric.']]},

{m:8,id:'ai-workflow',t:'AI-first business development',min:16,body:`
<p>The internship is AI-first. Used well, AI makes you faster at research, writing and practice. Used badly, it produces generic spam and wrong facts.</p>
<h3>Where AI helps</h3>
<table class="stack"><thead><tr><th>Task</th><th>How</th><th>You must still</th></tr></thead><tbody>
<tr><td>Account research</td><td>Summarise websites, news, job ads</td><td>Check every fact and source</td></tr>
<tr><td>Personalisation</td><td>Draft first lines from your research</td><td>Edit to sound like you</td></tr>
<tr><td>Learning</td><td>Explain technical terms simply</td><td>Confirm with official docs</td></tr>
<tr><td>Practice</td><td>Role-play prospects and objections</td><td>Practise aloud</td></tr>
<tr><td>Admin</td><td>Turn notes into CRM entries and reports</td><td>Check numbers</td></tr>
</tbody></table>
<h3>Prompt library</h3>
<div class="copybox"><button class="copy">Copy</button><pre>ACCOUNT RESEARCH
Research [company, website]. In 8 bullets: what they do, size, locations, likely IT stack, recent news, IT job ads, regulations that apply in Australia, and 2 likely cloud or security needs. Link each source.

FIRST LINE
From these facts [paste], write 3 options for a one-sentence opening line to [title]. Specific, factual, no flattery.

ROLE-PLAY
Act as a sceptical IT manager at a 200-person Australian accounting firm. I'm a BDR cold calling about Essential Eight. Push back realistically. After 6 exchanges, give me feedback.

EXPLAIN
Explain [term] in 5 sentences for a sales intern, then give one discovery question about it.

REPORT
Turn these raw notes into my weekly report template. Keep numbers exact. Add 2 insights.</pre></div>
<h3>Rules for responsible AI use</h3>
<ul><li>Never paste confidential client information into tools SnowShine hasn't approved.</li><li>Never send AI text without reading and editing it.</li><li>Verify facts, names and numbers; AI can be confidently wrong.</li><li>Don't use AI to mass-produce spam.</li></ul>
<div class="key"><b>Remember</b><ul><li>AI drafts; you decide and verify.</li><li>Protect client data.</li></ul></div>
<div class="try"><b>Try it</b><p>Use the role-play prompt for 10 minutes. Then improve your opener based on the feedback.</p></div>`,
vids:[['AI for sales prospecting',yt('AI for B2B sales prospecting workflow')],['Prompt engineering basics',yt('prompt engineering basics beginners')]],
quiz:[['Before sending AI-written outreach you must…',['Send it unchanged','Read, verify and edit it','Add more emojis'],1,'You own every word you send.']]},

{m:8,id:'certs-plan',t:'Your 12-week learning plan and certifications',min:10,body:`
<h3>Certifications that fit this role</h3>
<table class="stack"><thead><tr><th>Certification</th><th>Why</th><th>Free prep</th></tr></thead><tbody>
<tr><td>AWS Certified Cloud Practitioner (CLF-C02)</td><td>Speak AWS confidently</td><td>AWS Skill Builder, freeCodeCamp course</td></tr>
<tr><td>Microsoft Azure Fundamentals (AZ-900)</td><td>Speak Azure and Microsoft 365</td><td>Microsoft Learn, freeCodeCamp, John Savill</td></tr>
<tr><td>Microsoft SC-900</td><td>Security, compliance and identity basics</td><td>Microsoft Learn</td></tr>
<tr><td>HubSpot Inbound Sales</td><td>Sales process credential</td><td>HubSpot Academy</td></tr>
</tbody></table>
<p>Microsoft and AWS sometimes run free virtual training days that include exam vouchers; watch their event pages.</p>
<h3>12 weeks</h3>
<table class="stack"><thead><tr><th>Weeks</th><th>Learn</th><th>Do</th></tr></thead><tbody>
<tr><td>1–2</td><td>Modules 1 and 2</td><td>Fix LinkedIn; write your pitch; AWS free tier lab</td></tr>
<tr><td>3–4</td><td>Module 3</td><td>Learn the Essential Eight by heart; AZ-900 study</td></tr>
<tr><td>5</td><td>Module 4</td><td>Build ICP and first 50 accounts</td></tr>
<tr><td>6–7</td><td>Modules 5 and 6</td><td>Start sequences with 20 contacts a week</td></tr>
<tr><td>8–9</td><td>Module 7</td><td>Discovery calls; first hand-offs</td></tr>
<tr><td>10</td><td>Module 8</td><td>Weekly reports with insights</td></tr>
<tr><td>11–12</td><td>Review weak quizzes</td><td>Sit AZ-900 or Cloud Practitioner exam</td></tr>
</tbody></table>
<div class="key"><b>Remember</b><ul><li>Learn a little every day; apply it the same week.</li><li>Certifications build credibility with technical buyers.</li></ul></div>
<div class="try"><b>Try it</b><p>Book an exam date 8 to 12 weeks out. A date makes study real.</p></div>`,
vids:[['AWS Cloud Practitioner full course','https://www.youtube.com/watch?v=3hLmDS179YE'],['AZ-900 full course','https://www.youtube.com/watch?v=5abffC-K40c'],['SC-900 full course',yt('SC-900 full course')]],
quiz:[['Which certification covers Microsoft security, compliance and identity basics?',['SC-900','CLF-C02','AZ-104'],0,'SC-900 is the security fundamentals exam.']]}
);
