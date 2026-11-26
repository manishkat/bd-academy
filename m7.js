/* Module 7: Discovery and consulting */
L.push(
{m:7,id:'spin',t:'Discovery with SPIN questions',min:18,body:`
<p>Neil Rackham's research on thousands of large B2B sales calls found that successful sellers ask more questions, particularly about the <b>implications</b> of problems, and pitch less. His model is SPIN.</p>
<div class="spin"><div><b>S</b><i>Situation</i><span>Facts about their setup. Ask few; research the rest beforehand.</span></div><div><b>P</b><i>Problem</i><span>Difficulties and dissatisfaction.</span></div><div><b>I</b><i>Implication</i><span>Consequences of the problem: cost, risk, delay.</span></div><div class="top"><b>N</b><i>Need-payoff</i><span>Value of solving it, in their words.</span></div></div>
<h3>Example flow: backup</h3>
<table class="stack"><thead><tr><th>Type</th><th>Question</th></tr></thead><tbody>
<tr><td>Situation</td><td>"How are your servers and Microsoft 365 backed up today?"</td></tr>
<tr><td>Problem</td><td>"How confident are you a restore would work? When was the last full test?"</td></tr>
<tr><td>Implication</td><td>"If ransomware hit the file server on a Friday night, how long would the practice be unable to work? What would that cost per day?"</td></tr>
<tr><td>Need-payoff</td><td>"If you knew you could restore within 4 hours, what difference would that make for you and the partners?"</td></tr>
</tbody></table>
<h3>Listening skills</h3>
<ul><li><b>Talk 30%, listen 70%.</b></li><li>Pause 2 seconds after they finish; they often add the important part.</li><li>Paraphrase: "So what I'm hearing is…"</li><li>Write exact phrases they use; specialists love the customer's own words.</li></ul>
<h3>Run a 20-minute discovery call</h3>
<ol class="steps"><li>Agenda (1 min): purpose, time, outcome.</li><li>Their world (5 min): situation, priorities.</li><li>Problems and implications (8 min).</li><li>Summary (2 min): repeat back.</li><li>Next step (4 min): book the specialist meeting with the right people.</li></ol>
<div class="key"><b>Remember</b><ul><li>Implication questions create urgency.</li><li>Let the customer state the value.</li></ul></div>
<div class="try"><b>Try it</b><p>Write a full SPIN set (2 of each) for "cloud migration" and "endpoint security".</p></div>`,
vids:[['Neil Rackham: SPIN Selling',yt('Neil Rackham SPIN selling')],['SPIN selling explained with examples',yt('SPIN selling explained examples')],['Discovery call best practices',yt('sales discovery call best practices')]],
quiz:[['Which question type builds urgency most?',['Situation','Implication','Closing'],1,'Implications show the cost of doing nothing.'],['Why ask few Situation questions?',['They’re rude','You should research those facts beforehand','They’re illegal'],1,'Too many feels like an interrogation.']]},

{m:7,id:'requirements',t:'Understanding requirements by service',min:16,body:`
<p>The role asks you to "understand initial client requirements". Here's what to capture for each SnowShine service area so a specialist can prepare.</p>
<div class="reqs">
<div class="panel"><h4>Cloud migration</h4><ul><li>Number of servers, main apps, databases</li><li>Current hosting and contract or lease end dates</li><li>Preferred cloud (AWS or Azure) and why</li><li>Drivers: cost, end of life, growth, VMware</li><li>Data sovereignty requirements</li><li>Internal skills and who runs it after</li></ul></div>
<div class="panel"><h4>Infrastructure modernisation</h4><ul><li>Sites and users; network and Wi-Fi age</li><li>Remote working setup, VPN, desktops</li><li>Pain: slow links, outages, old hardware</li><li>Planned changes: new offices, mergers</li></ul></div>
<div class="panel"><h4>Cybersecurity</h4><ul><li>Essential Eight assessed? Maturity level?</li><li>Regulation: Privacy Act, APRA, SOCI</li><li>Recent incidents or near misses</li><li>Who watches alerts out of hours</li><li>Board or insurer requirements</li></ul></div>
<div class="panel"><h4>Endpoint security</h4><ul><li>Number and type of devices; BYOD?</li><li>Current antivirus or EDR, renewal date</li><li>Intune or other device management</li><li>Microsoft 365 licence level</li></ul></div>
<div class="panel"><h4>Data protection and backup</h4><ul><li>What's backed up, how, where</li><li>Microsoft 365 backed up?</li><li>Last restore test</li><li>Required RTO and RPO</li><li>Sensitive data types held</li></ul></div>
<div class="panel"><h4>Commercial context</h4><ul><li>Budget cycle and approval process</li><li>Who decides and who influences</li><li>Existing providers and contract terms</li><li>Timeline and drivers</li></ul></div>
</div>
<h3>What not to do</h3>
<p>Don't design solutions, quote prices or promise timelines. Say: "That's a great question for our specialist. I'll make sure they come prepared to answer it." This protects the customer and SnowShine.</p>
<div class="key"><b>Remember</b><ul><li>Capture facts, pain, impact, timing, people.</li><li>Leave design and pricing to specialists and management.</li></ul></div>
<div class="try"><b>Try it</b><p>Turn these lists into a one-page discovery form you can use on calls.</p></div>`,
vids:[['Requirements gathering basics',yt('requirements gathering techniques for beginners')],['Pre-sales discovery in IT services',yt('presales discovery IT services')]],
quiz:[['A prospect asks for a price on the first call. You…',['Guess a range','Explain the specialist will scope it, and book that meeting','Refuse to talk'],1,'Commercial commitments need management approval.']]},

{m:7,id:'objections',t:'Handling objections',min:14,body:`
<p>Objections are normal; they often mean "not yet convinced", not "no". Use a simple method: <b>acknowledge, ask, answer, advance</b>.</p>
<table class="stack"><thead><tr><th>Objection</th><th>Response</th></tr></thead><tbody>
<tr><td>"We already have an IT provider."</td><td>"That's common, and we often work alongside existing providers. Is there anything they don't cover, like security assessments or 24/7 monitoring?"</td></tr>
<tr><td>"No budget."</td><td>"Understood. When does planning for next financial year start? Many clients start with a small assessment to build the business case."</td></tr>
<tr><td>"Send me some information."</td><td>"Happy to. So I send something useful, is cloud or security the bigger priority?"</td></tr>
<tr><td>"We're too small to be a target."</td><td>"Many attacks are automated and hit whoever is vulnerable. How would the business cope with a week offline?"</td></tr>
<tr><td>"We handle security in-house."</td><td>"Great. How does the team cover nights and weekends, or holidays?"</td></tr>
<tr><td>"Bad timing."</td><td>"No problem. When would be better? I'll put a note in my calendar."</td></tr>
<tr><td>"Not interested."</td><td>"Thanks for being direct. Can I ask, is that because it's handled or because it's not a priority?" If still no, thank them and remove them.</td></tr>
</tbody></table>
<h3>Keep your tone</h3>
<p>Never argue or pressure. Curiosity and respect leave the door open for later, and in a market like Australia, people talk.</p>
<div class="key"><b>Remember</b><ul><li>Acknowledge, ask, answer, advance.</li><li>A respectful "no" today can be a "yes" next year.</li></ul></div>
<div class="try"><b>Try it</b><p>Ask an AI chatbot to role-play a sceptical IT manager and practise these responses aloud for 10 minutes.</p></div>`,
vids:[['Objection handling techniques',yt('sales objection handling techniques B2B')],['Handling "we already have a provider"',yt('objection we already have a provider')]],
quiz:[['First step when hearing an objection?',['Argue','Acknowledge it','Hang up'],1,'Acknowledging lowers defensiveness.']]},

{m:7,id:'handoff',t:'Booking and preparing specialist meetings',min:12,body:`
<h3>Book it properly</h3>
<ul><li>Agree date, time (with time zone), length (30 to 45 min) and attendees on both sides.</li><li>Send a calendar invite with a short agenda and the video link.</li><li>Confirm the day before.</li></ul>
<h3>Hand-off note</h3>
<div class="copybox"><button class="copy">Copy</button><pre>MEETING BRIEF
Company / sector / size / locations:
Attendees (name, title, role in decision):
How we connected and trigger:
Current environment:
Problems in their words:
Impact / implications:
Desired outcome:
Timeline and budget signals:
Decision process / others involved:
Competitors or current providers:
Questions they want answered:
Risks or sensitivities:
Agreed next step:</pre></div>
<h3>In the meeting</h3>
<p>Introduce everyone, recap what you heard (shows you listened), then hand over to the specialist. Take notes. Afterwards, send a thank-you and summary within 24 hours and update the CRM.</p>
<h3>After hand-off</h3>
<p>Stay in the loop. Ask the account manager what happened, what made the meeting good or weak, and use that to improve your qualification.</p>
<div class="key"><b>Remember</b><ul><li>A great brief makes the specialist look good and makes you trusted internally.</li><li>Summary within 24 hours.</li></ul></div>
<div class="try"><b>Try it</b><p>Fill the brief for an imaginary 150-person accounting firm with an ageing file server and no MFA.</p></div>`,
vids:[['SDR to AE handoff best practices',yt('SDR to AE handoff best practices')]],
quiz:[['When should the meeting summary go out?',['Within 24 hours','Next month','Never'],0,'Fast follow-up keeps momentum.']]}
);
