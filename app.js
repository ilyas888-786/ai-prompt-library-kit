const BUILTIN=[
["Marketing","Product launch post","Write a launch post for [product] aimed at [audience]. Hook in line 1, 3 benefits, one clear call to action. Tone: confident, friendly."],
["Marketing","Ad angles","Give me 10 ad angles for [product] that solve [pain point]. For each: headline, first line, and the emotion it targets."],
["Marketing","Email sequence","Write a 3-email welcome sequence for [business]. Email 1: story. Email 2: value. Email 3: soft offer. Keep each under 150 words."],
["Marketing","SEO outline","Create an SEO article outline for the keyword [keyword]. Include search intent, H2/H3 headings and FAQs people actually ask."],
["Business","Business plan one-pager","Turn this idea into a one-page business plan: [idea]. Problem, customer, offer, pricing, first 30 days of action."],
["Business","Meeting summary","Summarize these meeting notes into decisions, owners and deadlines: [paste notes]"],
["Business","Negotiation prep","Help me prepare to negotiate [deal]. My goal is [goal], my walk-away is [limit]. Give me opening lines and responses to pushback."],
["Business","Pricing advice","I sell [service] to [customer]. Suggest 3 pricing tiers with what each includes and why the middle one wins."],
["Writing","Story starter","Write the opening 200 words of a story about [character] who discovers [secret]. End on a cliffhanger."],
["Writing","Rewrite simply","Rewrite this text so a 12-year-old understands it, without losing meaning: [paste text]"],
["Writing","Headline bank","Give me 20 headlines about [topic]: 5 curiosity, 5 numbers, 5 questions, 5 bold claims."],
["Writing","Poem in a style","Write a short poem about [theme] in the style of [poet/style], 12 lines, vivid imagery."],
["Coding","Explain code","Explain this code step by step for a beginner, then point out bugs and improvements: [paste code]"],
["Coding","Debug helper","This code throws [error]. Here is the code: [paste]. Find the cause and give the smallest fix with explanation."],
["Coding","Build a tool","Write a single-file HTML tool that [does task]. Plain CSS/JS, mobile friendly, no libraries."],
["Coding","SQL query","Write a SQL query for tables [describe tables] that returns [result]. Explain each clause briefly."],
["Learning","Teach me simply","Teach me [topic] like I am smart but new. Use one real-life analogy, then a 5-question quiz."],
["Learning","Study plan","Make a 14-day study plan to learn [skill] in 45 minutes a day. Day-by-day tasks and resources types."],
["Learning","Socratic tutor","Quiz me on [topic] one question at a time. Wait for my answer, then explain and ask the next. Start now."],
["Learning","Summarize book","Summarize the key ideas of [book] in 10 bullet points, plus 3 actions I can apply this week."],
["Life","Weekly planner","Plan my week. Fixed commitments: [list]. Goals: [list]. Give a realistic day-by-day schedule with rest built in."],
["Life","Healthy meals","Give me 7 simple healthy dinner ideas using [ingredients I have]. 30 minutes max, with shopping list."],
["Life","Travel itinerary","Plan a [days]-day trip to [city] on a [budget] budget. Neighborhoods, food, hidden gems, daily route."],
["Life","Difficult message","Help me write a kind but firm message about [situation] to [person]. Three versions: soft, direct, formal."]];
let custom=JSON.parse(localStorage.getItem('apl-custom')||'[]');
let favs=JSON.parse(localStorage.getItem('apl-favs')||'[]');
const all=()=>BUILTIN.concat(custom);
function cats(){const s=new Set(all().map(p=>p[0]));document.getElementById('cat').innerHTML='<option value="">All categories</option>'+[...s].map(c=>`<option>${c}</option>`).join('');}
function render(){const q=document.getElementById('q').value.toLowerCase(),c=document.getElementById('cat').value,f=document.getElementById('favOnly').checked;
 const rows=all().filter(p=>(!c||p[0]===c)&&(!f||favs.includes(p[1]))&&(p.join(' ').toLowerCase().includes(q)));
 document.getElementById('list').innerHTML=rows.length?rows.map(p=>`<div class="item"><span class="tag">${p[0]}</span><b>${p[1]}</b><p>${p[2]}</p><button onclick="copyP(this)" data-p="${encodeURIComponent(p[2])}">Copy</button><button class="ghost" onclick="toggleFav('${p[1].replace(/'/g,"")}')">${favs.includes(p[1])?'★ Favorited':'☆ Favorite'}</button></div>`).join(''):'<p>No prompts match. Try another search.</p>';}
function copyP(b){navigator.clipboard.writeText(decodeURIComponent(b.dataset.p));b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy',1200);}
function toggleFav(t){favs=favs.includes(t)?favs.filter(x=>x!==t):favs.concat(t);localStorage.setItem('apl-favs',JSON.stringify(favs));render();}
function addPrompt(){const t=document.getElementById('nt').value.trim(),c=document.getElementById('nc').value.trim()||'Mine',p=document.getElementById('np').value.trim();if(!t||!p)return alert('Title and prompt are required.');custom.push([c,t,p]);localStorage.setItem('apl-custom',JSON.stringify(custom));cats();render();}
['q','cat','favOnly'].forEach(id=>document.getElementById(id).addEventListener('input',render));cats();render();
/* v0.2.0 Prompt variable filler */
(function(){var m=document.querySelector('main');if(!m)return;var c=document.createElement('div');c.className='card';
c.innerHTML='<h3>Prompt variable filler</h3><p>Paste any prompt that contains [placeholders] — fields appear automatically.</p><label>Your prompt template</label><textarea id="v2tpl" rows="4" placeholder="Write a [tone] email about [topic] for [audience]"></textarea><div id="v2fields"></div><button id="v2fill">Build finished prompt</button><button class="ghost" id="v2copy">Copy result</button><div class="item" id="v2out">Your finished prompt will appear here.</div>';
m.appendChild(c);var tpl=c.querySelector('#v2tpl'),fields=c.querySelector('#v2fields'),out=c.querySelector('#v2out');
function vars(){var seen=[],re=/\[([^\]]+)\]/g,x;while((x=re.exec(tpl.value))){if(seen.indexOf(x[1])<0)seen.push(x[1]);}return seen;}
tpl.addEventListener('input',function(){fields.innerHTML=vars().map(function(v){return '<label>'+v.replace(/</g,'&lt;')+'</label><input data-var="'+v.replace(/"/g,'&quot;')+'" placeholder="Value for '+v.replace(/"/g,'&quot;')+'">';}).join('');});
c.querySelector('#v2fill').onclick=function(){var vals={};fields.querySelectorAll('input').forEach(function(i){vals[i.getAttribute('data-var')]=i.value;});
out.textContent=tpl.value.replace(/\[([^\]]+)\]/g,function(s,v){return vals[v]||s;})||'Paste a template first.';};
c.querySelector('#v2copy').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(out.textContent);};})();
