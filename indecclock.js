'use strict';
function formatDuration(seconds){const n=Math.max(0,Math.ceil(seconds));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function remainingSeconds(deadline,now=Date.now()){return Math.max(0,Math.ceil((deadline-now)/1000))}
function completion(tasks){return tasks.filter(task=>task.done).length}
if(typeof module!=='undefined')module.exports={formatDuration,remainingSeconds,completion};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id), read=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}},write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const zones=[['New York','America/New_York'],['London','Europe/London'],['India','Asia/Kolkata']];
let use24=read('focusdesk.format',false), tasks=read('focusdesk.tasks',[]), sessions=read('focusdesk.sessions',0), total=1500,left=total,deadline=null;
if(!Array.isArray(tasks))tasks=[];
function time(){const now=new Date(),opts={hour:'2-digit',minute:'2-digit',hour12:!use24};$('clock').textContent=new Intl.DateTimeFormat(undefined,{...opts,second:'2-digit'}).format(now);$('date').textContent=new Intl.DateTimeFormat(undefined,{dateStyle:'full'}).format(now);$('format').textContent=use24?'12-hour':'24-hour';$('world').replaceChildren(...zones.map(([name,timeZone])=>{const card=document.createElement('div'),label=document.createElement('span'),value=document.createElement('strong');card.className='zone';label.textContent=name;value.textContent=new Intl.DateTimeFormat(undefined,{...opts,timeZone}).format(now);card.append(label,value);return card}))}
function paintTimer(){$('remaining').textContent=formatDuration(left);$('progress').max=total;$('progress').value=total-left;$('start').textContent=deadline?'Pause':left===0?'Restart':left===total?'Start':'Resume';$('finished').textContent=sessions}
function tick(){if(deadline!==null){left=remainingSeconds(deadline);if(left===0){deadline=null;sessions++;write('focusdesk.sessions',sessions);$('timerStatus').textContent='Session complete. Take a moment to reset.'}paintTimer()}time()}
$('format').onclick=()=>{use24=!use24;write('focusdesk.format',use24);time()};
$('start').onclick=()=>{if(deadline!==null){left=remainingSeconds(deadline);deadline=null;$('timerStatus').textContent='Paused.'}else{if(left===0)left=total;deadline=Date.now()+left*1000;$('timerStatus').textContent='Focus session running.'}paintTimer()};
function reset(){deadline=null;total=Number($('minutes').value)*60;left=total;$('timerStatus').textContent='Ready when you are.';paintTimer()}
$('minutes').onchange=reset;$('reset').onclick=reset;
function render(){const finished=completion(tasks);$('done').textContent=finished;$('taskProgress').textContent=tasks.length?finished+' of '+tasks.length+' tasks complete':'Add a priority to get started.';$('tasks').replaceChildren(...tasks.map((task,index)=>{const item=document.createElement('li'),check=document.createElement('input'),label=document.createElement('span'),remove=document.createElement('button');check.type='checkbox';check.checked=task.done;check.setAttribute('aria-label','Mark '+task.title+' complete');label.textContent=task.title;label.className=task.done?'complete':'';remove.textContent='Remove';remove.className='outline';check.onchange=()=>{task.done=check.checked;write('focusdesk.tasks',tasks);render()};remove.onclick=()=>{tasks.splice(index,1);write('focusdesk.tasks',tasks);render()};item.append(check,label,remove);return item}))}
$('taskForm').onsubmit=e=>{e.preventDefault();const title=$('taskInput').value.trim();if(!title)return;tasks.push({title,done:false});$('taskInput').value='';write('focusdesk.tasks',tasks);render()};
time();paintTimer();render();setInterval(tick,250);
}