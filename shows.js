(()=>{
const client=window.supabaseClient,$=id=>document.getElementById(id),list=$('shows-list'),feature=$('show-feature'),status=$('shows-status');
const params=new URLSearchParams(location.search),id=params.get('id');
const timeText=time=>{if(!time)return '';const [h,m]=time.slice(0,5).split(':').map(Number);return ' · '+(h%12||12)+':'+String(m).padStart(2,'0')+(h<12?'am':'pm');};
const dateText=(date,time)=>{const d=new Date(date+'T12:00:00');return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+timeText(time);};
const compactDate=(date,time)=>{const d=new Date(date+'T12:00:00');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).toUpperCase()+timeText(time);};
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function ordinal(n){const v=n%100;return n+(v>=11&&v<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));}
function ordinal(n){const v=n%100;return n+(v>=11&&v<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));}
function card(s,single=false){
 const article=el('article',single?'show-card':'show-card show-card-compact');
 const isHunters=(s.venue_name||'').toLowerCase().includes('hunter');
 const venueAddress=isHunters?'185 Kent St.':'';
 if(!single){
  const d=new Date(s.event_date+'T12:00:00');
  const dateLabel=d.toLocaleDateString('en-GB',{weekday:'short'}).toUpperCase()+', '+ordinal(d.getDate())+' '+d.toLocaleDateString('en-GB',{month:'short'}).toUpperCase()+' • '+(s.start_time?(()=>{const [h,m]=s.start_time.slice(0,5).split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+(h<12?'AM':'PM')})():'');
  const top=el('div','show-card-top');
  if(isHunters){const logo=el('img','show-venue-logo');logo.src='assets/venues/hunters-ale-house.png';logo.alt="Hunter's Ale House logo";logo.loading='lazy';top.append(logo);}
  const info=el('div','show-top-info');
  const dateRow=el('div','show-info-row');
  dateRow.append(el('span','show-info-label','DATE & TIME'),el('span','show-date',dateLabel));
  const locationRow=el('div','show-location-row');
  const locationText=el('span','show-top-location',s.venue_name+(venueAddress?' · '+venueAddress:''));
  locationText.title=s.venue_name+(venueAddress?' · '+venueAddress:'');
  locationText.textContent='📍 '+locationText.textContent;
  locationRow.append(locationText);
  info.append(dateRow);
  top.append(info,locationRow);
  const bottom=el('div','show-card-bottom');
  const actions=el('div','show-actions');
  const share=el('button','button button-hot','SHARE SHOW');share.type='button';
  share.addEventListener('click',async()=>{const url=location.origin+location.pathname+'?id='+encodeURIComponent(s.id);const text='🎸 Live music with Griffen Arsenault at '+s.venue_name+' on '+dateText(s.event_date,s.start_time)+'. '+url;if(navigator.share){try{await navigator.share({title:'LIVE MUSIC WITH GRIFFEN',text,url});}catch(e){}}else{try{await navigator.clipboard.writeText(text);share.textContent='COPIED';}catch(e){share.textContent='COPY FAILED';}}});
  const more=el('a','button button-quiet','VIEW DETAILS');more.href='shows.html?id='+encodeURIComponent(s.id);actions.append(share,more);
  bottom.append(actions);article.append(top,bottom);return article;
 }
 if(isHunters){const logo=el('img','show-venue-logo');logo.src='assets/venues/hunters-ale-house.png';logo.alt="Hunter's Ale House logo";logo.loading='lazy';article.append(logo);}
 article.append(el('p','show-date','📅 '+dateText(s.event_date,s.start_time)),el('h2','','LIVE MUSIC WITH GRIFFEN'),el('p','show-venue','📍 '+s.venue_name),el('p','show-detail',(venueAddress?venueAddress+' · ':'')+(s.city||'Charlottetown, PEI')));
 if(s.admission)article.append(el('p','show-detail','🎟️ '+s.admission));if(s.details)article.append(el('p','show-detail',s.details));
 const actions=el('div','show-actions');const share=el('button','button button-hot','SHARE THIS SHOW ↗');share.type='button';
 share.addEventListener('click',async()=>{const url=location.origin+location.pathname+'?id='+encodeURIComponent(s.id);const text='🎸 Live music with Griffen Arsenault at '+s.venue_name+' on '+dateText(s.event_date,s.start_time)+'. '+url;if(navigator.share){try{await navigator.share({title:'LIVE MUSIC WITH GRIFFEN',text,url});}catch(e){}}else{try{await navigator.clipboard.writeText(text);share.textContent='LINK COPIED';}catch(e){share.textContent='COPY UNAVAILABLE';}}});
 actions.append(share);article.append(actions);return article;
}
async function load(){if(!status||!list||!feature){return;}status.hidden=false;status.textContent='Loading upcoming shows…';if(!client){status.textContent='Show listings are temporarily unavailable. Please refresh or try again.';addRetry();return;}try{const query=(q)=>Promise.race([q,new Promise((_,reject)=>setTimeout(()=>reject(new Error('The show service took too long to respond.')),10000))]);if(id){const {data,error}=await query(client.from('grifflist_shows').select('id,venue_name,event_date,start_time,city,event_title,details,admission,status').eq('id',id).eq('status','published').maybeSingle());if(error)throw error;if(!data){status.textContent='This show could not be found or is no longer published.';return;}feature.hidden=false;feature.append(card(data,true));$('shows-list').hidden=true;status.hidden=true;document.title=data.event_title+' — The Griff List';return;}const {data,error}=await query(client.from('grifflist_shows').select('id,venue_name,event_date,start_time,city,event_title,details,admission').eq('status','published').gte('event_date',new Date().toISOString().slice(0,10)).order('event_date',{ascending:true}).limit(30));if(error)throw error;list.replaceChildren();if(!data?.length){status.textContent='No upcoming shows are posted just yet. Check back soon!';return;}status.hidden=true;data.forEach(s=>list.append(card(s)));}catch(e){status.textContent='Shows could not load: '+(e.message||'Connection error')+'.';console.error(e);addRetry();}}
function addRetry(){let b=document.getElementById('retry-shows');if(!b){b=document.createElement('button');b.id='retry-shows';b.className='button button-quiet';b.type='button';b.textContent='TRY AGAIN';b.addEventListener('click',()=>{b.remove();load();});status.append(document.createTextNode(' '),b);}}
load();
})();
