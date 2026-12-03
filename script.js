const songs = [
  { title: "Hold On Loosely", artist: "38 Special", year: 1981, vibe: "orange"},
  { title: "Dancing Queen", artist: "ABBA", year: 1976, vibe: "yellow"},
  { title: "Does Your Mother Know", artist: "ABBA", year: 1979, vibe: "yellow"},
  { title: "Baby, Please Don't Go", artist: "AC/DC", year: 1975, vibe: "orange"},
  { title: "Dirty Deeds Done Dirt Cheap", artist: "AC/DC", year: 1976, vibe: "orange"},
  { title: "Dog Eat Dog", artist: "AC/DC", year: 1977, vibe: "orange"},
  { title: "Hell Ain't a Bad Place to Be", artist: "AC/DC", year: 1977, vibe: "orange"},
  { title: "High Voltage", artist: "AC/DC", year: 1975, vibe: "orange"},
  { title: "Let There Be Rock", artist: "AC/DC", year: 1977, vibe: "orange"},
  { title: "Rock and Roll Ain't Noise Pollution", artist: "AC/DC", year: 1980, vibe: "orange"},
  { title: "Shot Down in Flames", artist: "AC/DC", year: 1979, vibe: "orange"},
  { title: "Sin City", artist: "AC/DC", year: 1978, vibe: "orange"},
  { title: "There's Gonna Be Some Rockin'", artist: "AC/DC", year: 1977, vibe: "orange"},
  { title: "Whole Lotta Rosie", artist: "AC/DC", year: 1977, vibe: "orange"},
  { title: "New York Groove", artist: "Ace Frehley", year: 1978, vibe: "orange"},
  { title: "I Don't Want to Miss a Thing", artist: "Aerosmith", year: 1998, vibe: "orange"},
  { title: "Sweet Emotion", artist: "Aerosmith", year: 1975, vibe: "orange"},
  { title: "I Ran (So Far Away)", artist: "A Flock of Seagulls", year: 1982, vibe: "yellow"},
  { title: "Take on Me", artist: "a-ha", year: 1985, vibe: "yellow"},
  { title: "Sister Golden Hair", artist: "America", year: 1975, vibe: "blue"},
  { title: "Enough Is Enough", artist: "April Wine", year: 1982, vibe: "orange"},
  { title: "You Could Have Been a Lady", artist: "April Wine", year: 1972, vibe: "orange"},
  { title: "Feel Like Makin' Love", artist: "Bad Company", year: 1975, vibe: "orange"},
  { title: "Hey Jude", artist: "The Beatles", year: 1968, vibe: "blue"},
  { title: "I Saw Her Standing There", artist: "The Beatles", year: 1963, vibe: "red"},
  { title: "Mony Mony", artist: "Billy Idol", year: 1981, vibe: "yellow"},
  { title: "You May Be Right", artist: "Billy Joel", year: 1980, vibe: "yellow"},
  { title: "Lost Together", artist: "Blue Rodeo", year: 1992, vibe: "purple"},
  { title: "Still the Same", artist: "Bob Seger", year: 1978, vibe: "green"},
  { title: "Turn the Page", artist: "Bob Seger", year: 1973, vibe: "green"},
  { title: "Bed of Roses", artist: "Bon Jovi", year: 1992, vibe: "purple"},
  { title: "Wanted Dead or Alive", artist: "Bon Jovi", year: 1986, vibe: "red"},
  { title: "Diana", artist: "Bryan Adams", year: 1985, vibe: "red"},
  { title: "Everything I Do (I Do It for You)", artist: "Bryan Adams", year: 1991, vibe: "purple"},
  { title: "Heaven", artist: "Bryan Adams", year: 1984, vibe: "purple"},
  { title: "One Night Love Affair", artist: "Bryan Adams", year: 1984, vibe: "purple"},
  { title: "Run to You", artist: "Bryan Adams", year: 1984, vibe: "red"},
  { title: "Somebody", artist: "Bryan Adams", year: 1984, vibe: "red"},
  { title: "Summer of '69", artist: "Bryan Adams", year: 1984, vibe: "yellow"},
  { title: "Sorry", artist: "Buckcherry", year: 2005, vibe: "orange"},
  { title: "Drive", artist: "The Cars", year: 1984, vibe: "purple"},
  { title: "I Want You to Want Me", artist: "Cheap Trick", year: 1977, vibe: "orange"},
  { title: "Surrender", artist: "Cheap Trick", year: 1978, vibe: "orange"},
  { title: "Fly at Night", artist: "Chilliwack", year: 1977, vibe: "red"},
  { title: "Should I Stay or Should I Go", artist: "The Clash", year: 1982, vibe: "red"},
  { title: "Linger", artist: "The Cranberries", year: 1993, vibe: "purple"},
  { title: "Zombie", artist: "The Cranberries", year: 1994, vibe: "blue"},
  { title: "Have You Ever Seen the Rain?", artist: "Creedence Clearwater Revival", year: 1971, vibe: "green"},
  { title: "Up Around the Bend", artist: "Creedence Clearwater Revival", year: 1970, vibe: "green"},
  { title: "I Just Died in Your Arms Tonight", artist: "Cutting Crew", year: 1986, vibe: "blue"},
  { title: "I Believe in a Thing Called Love", artist: "The Darkness", year: 2003, vibe: "orange"},
  { title: "Smoke on the Water", artist: "Deep Purple", year: 1972, vibe: "orange"},
  { title: "Hysteria", artist: "Def Leppard", year: 1987, vibe: "orange"},
  { title: "Photograph", artist: "Def Leppard", year: 1983, vibe: "orange"},
  { title: "Two Steps Behind", artist: "Def Leppard", year: 1993, vibe: "orange"},
  { title: "The Boys of Summer", artist: "Don Henley", year: 1984, vibe: "blue"},
  { title: "Making It Work", artist: "Doug and the Slugs", year: 1982, vibe: "red"},
  { title: "Peaceful Easy Feeling", artist: "Eagles", year: 1972, vibe: "green"},
  { title: "Take It Easy", artist: "Eagles", year: 1972, vibe: "green"},
  { title: "Two Tickets to Paradise", artist: "Eddie Money", year: 1977, vibe: "red"},
  { title: "Choosin' Texas", artist: "Ella Langley", year: 2025, vibe: "green"},
  { title: "Cocaine", artist: "Eric Clapton", year: 1977, vibe: "blue"},
  { title: "Wonderful Tonight", artist: "Eric Clapton", year: 1977, vibe: "purple"},
  { title: "Don't Treat Me Bad", artist: "Firehouse", year: 1991, vibe: "orange"},
  { title: "Slow Ride", artist: "Foghat", year: 1975, vibe: "orange"},
  { title: "I Want to Know What Love Is", artist: "Foreigner", year: 1984, vibe: "purple"},
  { title: "Jukebox Hero", artist: "Foreigner", year: 1981, vibe: "orange"},
  { title: "December, 1963 (Oh, What a Night)", artist: "Frankie Valli", year: 1975, vibe: "yellow"},
  { title: "My Sweet Lord", artist: "George Harrison", year: 1970, vibe: "blue"},
  { title: "Keep Your Hands to Yourself", artist: "Georgia Satellites", year: 1986, vibe: "orange"},
  { title: "Mama", artist: "The Glorious Sons", year: 2013, vibe: "red"},
  { title: "Sawed Off Shotgun", artist: "The Glorious Sons", year: 2017, vibe: "orange"},
  { title: "Iris", artist: "Goo Goo Dolls", year: 1998, vibe: "purple"},
  { title: "Mighty Quinn", artist: "Gotthard", year: 1996, vibe: "orange"},
  { title: "Patience", artist: "Guns N' Roses", year: 1988, vibe: "orange"},
  { title: "Thinking of You", artist: "Harlequin", year: 1978, vibe: "red"},
  { title: "Lips of an Angel", artist: "Hinder", year: 2005, vibe: "orange"},
  { title: "The Air That I Breathe", artist: "The Hollies", year: 1974, vibe: "blue"},
  { title: "New Girl Now", artist: "Honeymoon Suite", year: 1984, vibe: "red"},
  { title: "Heart and Soul", artist: "Huey Lewis and the News", year: 1983, vibe: "red"},
  { title: "Wasted Years", artist: "Iron Maiden", year: 1986, vibe: "orange"},
  { title: "Angel Eyes", artist: "Jeff Healey", year: 1988, vibe: "orange"},
  { title: "Centerfold", artist: "The J. Geils Band", year: 1981, vibe: "yellow"},
  { title: "Authority Song", artist: "John Cougar", year: 1984, vibe: "red"},
  { title: "Hurts So Good", artist: "John Cougar", year: 1982, vibe: "red"},
  { title: "Jack & Diane", artist: "John Cougar", year: 1982, vibe: "green"},
  { title: "Take Me Home, Country Roads", artist: "John Denver", year: 1971, vibe: "green"},
  { title: "Rock and Roll Girls", artist: "John Fogerty", year: 1985, vibe: "green"},
  { title: "Footloose", artist: "Kenny Loggins", year: 1984, vibe: "yellow"},
  { title: "Sex on Fire", artist: "Kings of Leon", year: 2008, vibe: "orange"},
  { title: "I Was Made for Lovin' You", artist: "KISS", year: 1979, vibe: "orange"},
  { title: "Lick It Up", artist: "KISS", year: 1983, vibe: "orange"},
  { title: "Shout It Out Loud", artist: "KISS", year: 1976, vibe: "orange"},
  { title: "Strutter", artist: "KISS", year: 1974, vibe: "orange"},
  { title: "There She Goes", artist: "The La's", year: 1988, vibe: "blue"},
  { title: "Going to California", artist: "Led Zeppelin", year: 1971, vibe: "orange"},
  { title: "My Own Worst Enemy", artist: "Lit", year: 1999, vibe: "red"},
  { title: "Call Me the Breeze", artist: "Lynyrd Skynyrd", year: 1974, vibe: "green"},
  { title: "Free Bird", artist: "Lynyrd Skynyrd", year: 1973, vibe: "green"},
  { title: "Simple Man", artist: "Lynyrd Skynyrd", year: 1973, vibe: "green"},
  { title: "Sweet Home Alabama", artist: "Lynyrd Skynyrd", year: 1974, vibe: "green"},
  { title: "Tuesday's Gone", artist: "Lynyrd Skynyrd", year: 1973, vibe: "green"},
  { title: "Sex and Candy", artist: "Marcy Playground", year: 1997, vibe: "red"},
  { title: "Enter Sandman", artist: "Metallica", year: 1991, vibe: "orange"},
  { title: "Whiskey in the Jar", artist: "Metallica", year: 1998, vibe: "orange"},
  { title: "Lovin' You Ain't Easy", artist: "Michel Pagliaro", year: 1971, vibe: "red"},
  { title: "Some Sing, Some Dance", artist: "Michel Pagliaro", year: 1972, vibe: "yellow"},
  { title: "What the Hell I've Got", artist: "Michel Pagliaro", year: 1975, vibe: "red"},
  { title: "To Be with You", artist: "Mr. Big", year: 1991, vibe: "purple"},
  { title: "Wild World", artist: "Mr. Big", year: 1993, vibe: "purple"},
  { title: "Don't Go Away Mad (Just Go Away)", artist: "Mötley Crüe", year: 1989, vibe: "orange"},
  { title: "Home Sweet Home", artist: "Mötley Crüe", year: 1985, vibe: "orange"},
  { title: "Hair of the Dog", artist: "Nazareth", year: 1975, vibe: "orange"},
  { title: "This Flight Tonight", artist: "Nazareth", year: 1973, vibe: "orange"},
  { title: "Sweet Caroline", artist: "Neil Diamond", year: 1969, vibe: "yellow"},
  { title: "Harvest Moon", artist: "Neil Young", year: 1992, vibe: "green"},
  { title: "Sister Christian", artist: "Night Ranger", year: 1983, vibe: "orange"},
  { title: "Smells Like Teen Spirit", artist: "Nirvana", year: 1991, vibe: "orange"},
  { title: "Girl with a Problem", artist: "The Northern Pikes", year: 1990, vibe: "red"},
  { title: "She Ain't Pretty", artist: "The Northern Pikes", year: 1990, vibe: "red"},
  { title: "Champagne Supernova", artist: "Oasis", year: 1995, vibe: "yellow"},
  { title: "Don't Look Back in Anger", artist: "Oasis", year: 1996, vibe: "yellow"},
  { title: "She's Electric", artist: "Oasis", year: 1995, vibe: "yellow"},
  { title: "Some Might Say", artist: "Oasis", year: 1995, vibe: "yellow"},
  { title: "Wonderwall", artist: "Oasis", year: 1995, vibe: "yellow"},
  { title: "Goodbye to Romance", artist: "Ozzy Osbourne", year: 1980, vibe: "orange"},
  { title: "Better Man", artist: "Pearl Jam", year: 1994, vibe: "purple"},
  { title: "Last Kiss", artist: "Pearl Jam", year: 1999, vibe: "purple"},
  { title: "Wish You Were Here", artist: "Pink Floyd", year: 1975, vibe: "purple"},
  { title: "Every Rose Has Its Thorn", artist: "Poison", year: 1988, vibe: "orange"},
  { title: "I Won't Forget You", artist: "Poison", year: 1986, vibe: "orange"},
  { title: "Talk Dirty to Me", artist: "Poison", year: 1987, vibe: "orange"},
  { title: "Crazy Little Thing Called Love", artist: "Queen", year: 1979, vibe: "yellow"},
  { title: "Fat Bottomed Girls", artist: "Queen", year: 1978, vibe: "yellow"},
  { title: "Radio Ga Ga", artist: "Queen", year: 1984, vibe: "yellow"},
  { title: "Keep On Loving You", artist: "REO Speedwagon", year: 1980, vibe: "yellow"},
  { title: "Take It on the Run", artist: "REO Speedwagon", year: 1980, vibe: "yellow"},
  { title: "I Will", artist: "Rock & Hyde", year: 1987, vibe: "red"},
  { title: "What I Like About You", artist: "The Romantics", year: 1980, vibe: "yellow"},
  { title: "Joyride", artist: "Roxette", year: 1991, vibe: "yellow"},
  { title: "Oh, Pretty Woman", artist: "Roy Orbison", year: 1964, vibe: "blue"},
  { title: "Black Magic Woman", artist: "Santana", year: 1970, vibe: "blue"},
  { title: "Closing Time", artist: "Semisonic", year: 1998, vibe: "purple"},
  { title: "No One Needs to Know", artist: "Shania Twain", year: 1996, vibe: "green"},
  { title: "You're Still the One", artist: "Shania Twain", year: 1997, vibe: "green"},
  { title: "When I'm with You", artist: "Sheriff", year: 1983, vibe: "purple"},
  { title: "Devil You", artist: "The Stampeders", year: 1971, vibe: "green"},
  { title: "Ramona", artist: "The Stampeders", year: 1974, vibe: "green"},
  { title: "The Joker", artist: "Steve Miller Band", year: 1973, vibe: "blue"},
  { title: "Interstate Love Song", artist: "Stone Temple Pilots", year: 1994, vibe: "red"},
  { title: "Plush", artist: "Stone Temple Pilots", year: 1992, vibe: "red"},
  { title: "Roxy Roller", artist: "Sweeney Todd", year: 1976, vibe: "orange"},
  { title: "Ballroom Blitz", artist: "Sweet", year: 1973, vibe: "orange"},
  { title: "She's So High", artist: "Tal Bachman", year: 1999, vibe: "red"},
  { title: "Signs", artist: "Tesla", year: 1990, vibe: "orange"},
  { title: "Hold Me Now", artist: "Thompson Twins", year: 1983, vibe: "blue"},
  { title: "Free Fallin'", artist: "Tom Petty", year: 1989, vibe: "blue"},
  { title: "Courage", artist: "The Tragically Hip", year: 1992, vibe: "green"},
  { title: "We're Here for a Good Time", artist: "Trooper", year: 1971, vibe: "green"},
  { title: "Brown Eyed Girl", artist: "Van Morrison", year: 1967, vibe: "green"},
  { title: "Here I Go Again", artist: "Whitesnake", year: 1982, vibe: "orange"},
  { title: "Baba O'Riley", artist: "The Who", year: 1971, vibe: "blue"},
  { title: "Tush", artist: "ZZ Top", year: 1975, vibe: "orange"}
];

// Site settings - replace these placeholders when you're ready.
const config = {
  bookingUrl: "mailto:griffenarsenaultmusic@hotmail.com",
  previewSeconds: 15
};
const $ = selector => document.querySelector(selector);
const listEl = $("#song-list"), searchEl = $("#search"), vibeEl = $("#vibe-filter");
const artistEl = $("#artist-filter"), countEl = $("#track-count"), emptyEl = $("#empty-state");
const vibeLabels = {red:"Big Hits & Crowd Favourites",blue:"Easy Listening",purple:"Ballads & Love Songs",orange:"Hard Rock & Guitar Anthems",green:"Country, Southern & Roots Rock",yellow:"Party, Dance & Upbeat"};

let selectedVibe = "All", activeAudio = null, activeButton = null, stopTimer = null;
const countryArtists = ["John Denver", "Steve Earle", "Garth Brooks", "Johnny Cash", "Old Crow Medicine Show", "Chris Stapleton", "The Eagles", "Eagles", "The Band", "Neil Young", "Lynyrd Skynyrd", "Creedence Clearwater Revival", "Bob Seger", "Tom Petty", "Tom Petty and the Heartbreakers", "The Marshall Tucker Band", "The Allman Brothers Band", "The Rolling Stones", "The Tragically Hip", "Trooper", "The Guess Who", "The Doobie Brothers", "The Northern Pikes", "Georgia Satellites", "Steve Miller Band", "The Glorious Sons", "Michael Pagliaro", "April Wine", "Sweeney Todd", "The Romantics", "The Outfield"];
function genreFor(song) {
  if (song.genre && song.genre.trim()) return song.genre;
  const a = song.artist || "";
  return countryArtists.includes(a) ? "Classic Country" : "Classic Rock";
}
function safe(value, fallback="Not added") { return value && String(value).trim() ? String(value) : fallback; }
function artistCompare(a,b) {
  const aa=(a.artist||"").trim(), bb=(b.artist||"").trim();
  const as=/^[^A-Za-z]/.test(aa), bs=/^[^A-Za-z]/.test(bb);
  if(as!==bs) return as ? 1 : -1;
  return aa.localeCompare(bb, undefined, {sensitivity:"base"}) || a.title.localeCompare(b.title,undefined,{sensitivity:"base"});
}
function renderArtists() {
  const current=artistEl.value||"All";
  const artists=[...new Set(songs.map(s=>s.artist).filter(Boolean))].sort((a,b)=>{
    const an=/^[^A-Za-z]/.test(a),bn=/^[^A-Za-z]/.test(b); if(an!==bn)return an?1:-1;
    return a.localeCompare(b,undefined,{sensitivity:"base"});
  });
  artistEl.replaceChildren(new Option("All artists","All")); artists.forEach(a=>artistEl.add(new Option(a,a)));
  artistEl.value=artists.includes(current)?current:"All";
}

function normalizeSearchText(value){return String(value||"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"");}
function filteredSongs(){const q=normalizeSearchText(searchEl.value);return songs.map((s,i)=>({...s,index:i,displayGenre:genreFor(s)}))
 .filter(s=>selectedVibe==="All"||s.vibe===selectedVibe)
 .filter(s=>artistEl.value==="All"||s.artist===artistEl.value)
 .filter(s=>!q||normalizeSearchText(`${s.title} ${s.artist} ${s.displayGenre} ${s.decade} ${s.year||""}`).includes(q))
 .sort(artistCompare);}
function renderSongs(){const visible=filteredSongs();countEl.textContent=`${songs.length} SONGS`;listEl.replaceChildren();emptyEl.hidden=visible.length>0;
 visible.forEach(song=>{const row=document.createElement("button");row.type="button";row.className="song-row vibe-"+song.vibe;
  const title=document.createElement("span");title.className="song-title";title.textContent=song.title;
  const artist=document.createElement("span");artist.className="song-artist";artist.textContent=song.artist;
  const year=document.createElement("span");year.className="song-year";year.textContent=String(song.year);
  const vibe=document.createElement("span");vibe.className="song-vibe vibe-dot-"+song.vibe;vibe.textContent=vibeLabels[song.vibe]||"Big Hits & Crowd Favourites";vibe.setAttribute("aria-label","Vibe: "+vibe.textContent);
  row.append(title,artist,year,vibe);row.setAttribute("aria-label",`Select ${song.title} by ${song.artist} for a request`);row.addEventListener("click",()=>{playSfx("notes-ripple-sfx");selectSongForRequest(song);const remembered=localStorage.getItem("grifflistRememberName.v1")==="yes";const nameInput=$("#requester-name");if(remembered&&nameInput?.value.trim()&&!$("#request-message")?.value.trim()){window.setTimeout(()=>requestForm.requestSubmit(),120);}});listEl.appendChild(row);
 });}
function stopPreview(){if(stopTimer){clearTimeout(stopTimer);stopTimer=null;}if(activeAudio){activeAudio.pause();activeAudio.currentTime=0;activeAudio=null;}if(activeButton){activeButton.classList.remove("playing");activeButton.textContent="▶";activeButton=null;}}
function togglePreview(song,button){if(activeButton===button){stopPreview();return;}stopPreview();const audio=new Audio(song.audio);activeAudio=audio;activeButton=button;button.classList.add("playing");button.textContent="Ⅱ";audio.addEventListener("ended",stopPreview,{once:true});audio.addEventListener("error",()=>{stopPreview();alert("This preview couldn't be loaded. Check its path in script.js.");},{once:true});audio.play().then(()=>{stopTimer=setTimeout(stopPreview,Math.max(1,Number(config.previewSeconds)||15)*1000);}).catch(()=>{stopPreview();alert("Your browser couldn't play this preview.");});}
function brieflyHighlightSection(target){
 if(!target)return;
 document.querySelectorAll(".section.section-highlight").forEach(el=>el.classList.remove("section-highlight"));
 target.classList.remove("section-highlight");void target.offsetWidth;target.classList.add("section-highlight");
 window.setTimeout(()=>target.classList.remove("section-highlight"),1700);
}
function selectSongForRequest(song){
 const songInput=$("#request-song"), artistInput=$("#request-artist"), hint=$("#request-hint"), section=$("#request");
 songInput.value=song.title; artistInput.value=song.artist||"";
 hint.hidden=false; hint.classList.remove("hint-pulse");
 const reveal=document.querySelector("#song-reveal");if(reveal)reveal.open=false;const closeList=document.querySelector("#close-song-list");if(closeList)closeList.hidden=true;section.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 brieflyHighlightSection(section);
 // Deliberately do not focus the name field: mobile keyboards must remain closed.
}
searchEl.addEventListener("input",()=>{const reveal=document.querySelector("#song-reveal");if(reveal&&searchEl.value.trim())reveal.open=true;renderSongs();});searchEl.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();searchEl.blur();const reveal=document.querySelector("#song-reveal");if(reveal)reveal.open=true;renderSongs();document.querySelector("#song-list")?.scrollIntoView({behavior:"smooth",block:"start"});}});artistEl.addEventListener("change",()=>{const reveal=document.querySelector("#song-reveal");if(reveal&&artistEl.value!=="All")reveal.open=true;renderSongs();});
vibeEl?.addEventListener("change",()=>{selectedVibe=vibeEl.value||"All";const reveal=document.querySelector("#song-reveal");if(reveal&&selectedVibe!=="All")reveal.open=true;renderSongs();});document.addEventListener("keydown",e=>{if(e.key==="/"&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();searchEl.focus();}});window.addEventListener("pagehide",stopPreview);
// Public visitors can submit requests; the database only permits public INSERTs.
const requestForm=$("#request-form");
const requesterNameInput=$("#requester-name");
try{const savedName=localStorage.getItem("grifflistRememberedName.v2");if(savedName&&requesterNameInput)requesterNameInput.value=savedName;}catch(e){}
requesterNameInput?.addEventListener("change",()=>{try{const value=requesterNameInput.value.trim();if(value)localStorage.setItem("grifflistRememberedName.v2",value);}catch(e){}});
requesterNameInput?.addEventListener("blur",()=>{try{const value=requesterNameInput.value.trim();if(value)localStorage.setItem("grifflistRememberedName.v2",value);}catch(e){}});
const requestStatusButton=$("#check-last-request"), requestStatusResult=$("#request-status-result");
requestStatusButton?.addEventListener("click",async()=>{const token=localStorage.getItem("grifflistLastRequestToken.v1");if(!token){requestStatusResult.textContent="No recent request is saved on this device yet.";return;}if(!window.supabaseClient){requestStatusResult.textContent="Request status is temporarily unavailable.";return;}requestStatusButton.disabled=true;requestStatusResult.textContent="Checking…";try{const {data,error}=await window.supabaseClient.rpc("get_my_request_status",{p_tracking_token:token});if(error)throw error;const row=Array.isArray(data)?data[0]:data;if(!row){requestStatusResult.textContent="We couldn't find that request. It may have been archived or the status link expired.";}else{requestStatusResult.textContent=`${row.song_title}${row.artist_name?" - "+row.artist_name:""}: ${row.status||"Received"}.`;}}catch(e){requestStatusResult.textContent="Status lookup needs the included Supabase migration. Please try again later.";}finally{requestStatusButton.disabled=false;}});
requestForm.addEventListener("submit",async e=>{
 e.preventDefault();const name=$("#requester-name").value.trim(),song=$("#request-song").value.trim(),artist=$("#request-artist").value.trim(),message=$("#request-message").value.trim(),status=$("#form-status"),submit=requestForm.querySelector('button[type="submit"]');
 status.textContent="";if(!name||!song){status.textContent="Please enter your name and song.";return;}
 const client=window.supabaseClient;if(!client){status.textContent="Online requests are temporarily unavailable. Please try again later.";return;}
 const fingerprint=[name,song,artist,message].map(v=>v.trim().toLowerCase()).join("|");let previous=null;try{previous=JSON.parse(sessionStorage.getItem("grifflistLastRequest")||"null");}catch(e){}
 if(previous&&previous.fingerprint===fingerprint&&Date.now()-previous.time<5*60*1000){status.textContent="That same request was just sent. Please wait five minutes before sending it again.";return;}
 if(submit.disabled)return;submit.disabled=true;submit.textContent="SENDING…";
 try{const trackingToken=crypto.randomUUID?crypto.randomUUID():String(Date.now())+"-"+Math.random().toString(36).slice(2);const {error}=await client.from("song_requests").insert({requester_name:name,song_title:song,artist_name:artist||null,note:message||null,tracking_token:trackingToken});if(error)throw error;
 try{localStorage.setItem("grifflistLastRequestToken.v1",trackingToken);sessionStorage.setItem("grifflistLastRequest",JSON.stringify({fingerprint,time:Date.now()}));}catch(e){}
 if(requestStatusResult)requestStatusResult.textContent="Your latest request is saved on this device. Use Check My Last Request to see its status.";
 status.textContent="Request sent! Thanks for helping choose the music.";playSfx("you-rock-sfx");requestForm.reset();if(requesterNameInput)requesterNameInput.value=name;$("#request-hint").hidden=true;
 }catch(err){console.error("Request submission failed",err);status.textContent="Request could not be saved. Check your connection and the Supabase song_requests table/policies, then try again.";}
 finally{submit.disabled=false;submit.textContent="SEND SONG REQUEST ↗";}
});
const offListForm=$("#off-list-request-form");
offListForm?.addEventListener("submit",async e=>{
 e.preventDefault();const status=$("#off-list-status"),button=offListForm.querySelector('button[type="submit"]'),client=window.supabaseClient;
 const name=$("#off-list-name").value.trim(),song=$("#off-list-song").value.trim(),artist=$("#off-list-artist").value.trim(),note=$("#off-list-note").value.trim();
 if(!name||!song){status.textContent="Please enter your name and the song.";return;}
 if(!client){status.textContent="Off-list requests are temporarily unavailable. Please try again later.";return;}
 button.disabled=true;button.textContent="SENDING…";status.textContent="";
 try{const trackingToken=crypto.randomUUID?crypto.randomUUID():String(Date.now())+"-"+Math.random().toString(36).slice(2);const {error}=await client.from("song_requests").insert({requester_name:name,song_title:song,artist_name:artist||null,note:["[OFF-LIST REQUEST]",note].filter(Boolean).join("\n\n"),tracking_token:trackingToken});if(error)throw error;
 status.textContent="Off-list request sent! I’ll check whether I know it.";offListForm.reset();playSfx("you-rock-sfx");
 }catch(err){console.error("Off-list request failed",err);status.textContent="Could not send that request. Please try again later.";}
 finally{button.disabled=false;button.textContent="SEND OFF-LIST REQUEST ↗";}
});
const bookingCopy=$("#booking-copy"), bookingStatus=$("#booking-status");
bookingCopy.addEventListener("click", async()=>{playSfx("highway-riser-sfx");try{await navigator.clipboard.writeText("griffenarsenaultmusic@hotmail.com");bookingStatus.textContent="Booking email copied.";}catch(e){bookingStatus.textContent="Email: griffenarsenaultmusic@hotmail.com - select and copy it.";}});
// Audio behavior: never autoplay the title sound on page load. The first title-screen gesture starts it once; menu music crossfades in near the end.
const splash=$("#splash");
const titleAudio=$("#title-screen-audio"), menuAudio=$("#menu-screen-audio");
const audioVolumes={
  "title-screen-audio":0.78,
  "menu-screen-audio":0.48,
  "cash-sfx":0.78,
  "highway-riser-sfx":0.78,
  "notes-ripple-sfx":0.78,
  "scroll-sfx":0.78,
  "you-rock-sfx":0.78,
  "ui-sound-01r":0.78,
  "ui-sound-05r":0.78,
  "ui-sound-06r":0.78,
  "select-sfx":0.78,
  "ui-sound-10r":0.78,
  "ui-sound-09r":0.78
};
Object.entries(audioVolumes).forEach(([id,volume])=>{const audio=$("#"+id);if(audio){audio.volume=volume;audio.preload="none";}});
const sfxIds=["cash-sfx","highway-riser-sfx","notes-ripple-sfx","scroll-sfx","you-rock-sfx","ui-sound-01r","ui-sound-05r","ui-sound-06r","select-sfx","ui-sound-10r","ui-sound-09r"];
const sfxPool=new Map(sfxIds.map(id=>[id,$("#"+id)]).filter(([id,a])=>a));
function playSfx(id){const audio=sfxPool.get(id);if(!audio)return;try{audio.pause();audio.currentTime=0;const p=audio.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
let titleStarted=false, siteEntered=false, crossfadeStarted=false, menuFadeTimer=null;
const CROSSFADE_MS=1600;
function attemptTitleAudio(){
 if(!titleAudio||titleStarted)return false;
 try{titleAudio.volume=audioVolumes["title-screen-audio"];const p=titleAudio.play();if(p&&p.then){p.then(()=>{titleStarted=true;}).catch(()=>{});return true;}}catch(e){}
 return false;
}
function startMenuMusic(){
 if(!menuAudio||crossfadeStarted)return;
 crossfadeStarted=true;
 try{
   menuAudio.volume=0;
   const p=menuAudio.play();if(p&&p.catch)p.catch(()=>{});
   if(menuFadeTimer)window.clearInterval(menuFadeTimer);
   const steps=32, stepMs=CROSSFADE_MS/steps;let step=0;
   menuFadeTimer=window.setInterval(()=>{
     step++;const t=Math.min(1,step/steps);
     menuAudio.volume=audioVolumes["menu-screen-audio"]*t;
     if(titleAudio&&!titleAudio.paused)titleAudio.volume=audioVolumes["title-screen-audio"]*(1-t);
     if(t>=1){window.clearInterval(menuFadeTimer);menuFadeTimer=null;if(titleAudio){titleAudio.pause();try{titleAudio.currentTime=0;}catch(e){}titleAudio.volume=audioVolumes["title-screen-audio"];}}
   },stepMs);
 }catch(e){}
}
function maybeCrossfadeTitle(){
 if(!siteEntered||crossfadeStarted||!titleAudio)return;
 const duration=titleAudio.duration;
 if(Number.isFinite(duration)&&duration>0&&titleAudio.currentTime>=Math.max(0,duration-(CROSSFADE_MS/1000)))startMenuMusic();
}
if(titleAudio){
 titleAudio.addEventListener("timeupdate",maybeCrossfadeTitle);
 titleAudio.addEventListener("ended",()=>{if(siteEntered&&!crossfadeStarted)startMenuMusic();});
}
// Cross-page toolbar links with a hash should land on the requested section, not the title screen.
if(location.hash && location.hash !== "#top"){
 siteEntered=true;
 try{sessionStorage.setItem("grifflistEntered.v1","yes");}catch(e){}
 splash?.classList.add("dismissed");
 document.body.classList.remove("splash-open");
 startMenuMusic();
 
}
function enterSite(){
 if(splash.classList.contains("dismissed"))return;
 siteEntered=true;
 splash.classList.add("dismissed");document.body.classList.remove("splash-open");
 window.dispatchEvent(new Event("grifflist:entered"));
 if(titleAudio){
   try{titleAudio.pause();titleAudio.currentTime=0;titleAudio.volume=audioVolumes["title-screen-audio"];const p=titleAudio.play();if(p&&p.then){p.then(()=>{titleStarted=true;}).catch(()=>{startMenuMusic();});}else titleStarted=true;}
   catch(e){startMenuMusic();}
 }else startMenuMusic();
}
let restoredMenu=false;
try{restoredMenu=sessionStorage.getItem("grifflistEntered.v1")==="yes";}catch(e){}
if(restoredMenu){siteEntered=true;splash?.classList.add("dismissed");document.body.classList.remove("splash-open");startMenuMusic();}
else document.body.classList.add("splash-open");
splash?.addEventListener("click",enterSite);
splash?.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();enterSite();}});
document.addEventListener("keydown",e=>{if(!splash.classList.contains("dismissed")&&(e.key==="Enter"||e.key===" "))enterSite();});
// Pause background music when the tab/app is hidden; resume only after the visitor has entered the site.
document.addEventListener("visibilitychange",()=>{
 if(!menuAudio)return;
 // Never restart homepage music while the Secret Menu is active or booting.
 if(document.body.classList.contains("secret-stage-open")){
   menuAudio.pause();return;
 }
 if(document.hidden){menuAudio.pause();}
 else if(siteEntered){const p=menuAudio.play();if(p&&p.catch)p.catch(()=>{});}
});
window.addEventListener("pagehide",()=>{if(menuAudio)menuAudio.pause();});
// Suitable UI sounds: money/support actions, navigation scroll, song selection, and achievements.
document.addEventListener("click",event=>{
 const control=event.target.closest("button,a,[role=button]");if(!control)return;
 if(control.id==="splash")return;
 if(control.matches(".top-nav a")){
   const toolbarSounds=["ui-sound-01r","ui-sound-05r","ui-sound-06r"];
   const chosen=toolbarSounds[Math.floor(Math.random()*toolbarSounds.length)];
   playSfx(chosen);
   const href=control.getAttribute("href")||"";
   const isExternalPage=/^(https?:)?\/\//i.test(href)||(!href.startsWith("#")&&!href.startsWith("javascript:"));
   if(isExternalPage){
     event.preventDefault();
     window.setTimeout(()=>{window.location.href=href;},420);
   }else if(href.startsWith("#")){
     const target=document.querySelector(href);
     if(target){event.preventDefault();target.scrollIntoView({behavior:"smooth",block:"center"});target.classList.remove("section-highlight");void target.offsetWidth;target.classList.add("section-highlight");window.setTimeout(()=>target.classList.remove("section-highlight"),2600);}
   }
 } else if(control.matches("a[href^='#']"))playSfx("scroll-sfx");
 if(control.closest(".support-grid")||control.id==="show-kofi-qr")playSfx("cash-sfx");
 if(control.matches("button,a")){control.classList.remove("button-pressed");void control.offsetWidth;control.classList.add("button-pressed");window.setTimeout(()=>control.classList.remove("button-pressed"),220);}
},true);
// Audio cues after successful actions.
const requestFormForAchievement=$("#request-form");
requestFormForAchievement.addEventListener("submit",()=>{ /* Success cue is triggered after Supabase confirms below. */ });
function focusPaymentMethod(method){
 const targets={etransfer:document.querySelector(".payment-etransfer"),paypal:document.querySelector(".payment-paypal"),kofi:document.querySelector(".payment-kofi-wallet")};
 const target=targets[method];const status=document.querySelector("#payment-flow-status");
 if(!target)return;
 if(status){status.hidden=false;status.textContent=method==="etransfer"?"Your request is saved. Copy the e-transfer email below, then send your $5 CAD tip in your banking app.":method==="paypal"?"Your request is saved. Complete your $5 CAD tip through PayPal below.":"Your request is saved. Complete your $5 CAD tip through Ko-fi below.";}
 document.querySelectorAll(".payment-method-banner.payment-highlight").forEach(el=>el.classList.remove("payment-highlight"));
 target.classList.add("payment-highlight");target.scrollIntoView({behavior:"smooth",block:"center"});
 window.setTimeout(()=>target.classList.remove("payment-highlight"),1700);
}
const songReveal=document.querySelector("#song-reveal");
const closeSongList=document.querySelector("#close-song-list");
const songRequestTip=document.querySelector("#song-request-tip");
const songRevealLabel=songReveal?.querySelector(".song-reveal-label");
if(songReveal&&songRevealLabel){const syncSongRevealLabel=()=>{songRevealLabel.textContent=songReveal.open?"SONGS REVEALED":"REVEAL THE SONGS";};songReveal.addEventListener("toggle",()=>{syncSongRevealLabel();if(songReveal.open){playSfx("notes-ripple-sfx");}else{playSfx(Math.random()<0.5?"ui-sound-10r":"ui-sound-09r");}});syncSongRevealLabel();}
if(songReveal&&closeSongList){
 let closeHideTimer;
 const catalogSection=document.querySelector("#catalog");
 const catalogIsInView=()=>{
  if(!catalogSection)return false;
  const r=catalogSection.getBoundingClientRect();
  return r.bottom>0&&r.top<window.innerHeight;
 };
 const syncCloseButton=()=>{
  window.clearTimeout(closeHideTimer);
  const shouldShow=Boolean(songReveal.open&&catalogIsInView());
  document.body.classList.toggle("catalog-tools-active",shouldShow);
  if(shouldShow){
   closeSongList.hidden=false;
   if(songRequestTip)songRequestTip.hidden=false;
   window.requestAnimationFrame(()=>{closeSongList.classList.add("is-visible");songRequestTip?.classList.add("is-visible");});
  }else{
   closeSongList.classList.remove("is-visible");
   songRequestTip?.classList.remove("is-visible");
   closeHideTimer=window.setTimeout(()=>{closeSongList.hidden=true;if(songRequestTip)songRequestTip.hidden=true;},260);
  }
 };
 songReveal.addEventListener("toggle",syncCloseButton);
 window.addEventListener("scroll",syncCloseButton,{passive:true});
 window.addEventListener("resize",syncCloseButton,{passive:true});
 closeSongList.addEventListener("click",()=>{songReveal.open=false;songReveal.querySelector("summary").scrollIntoView({behavior:"smooth",block:"center"});});
 syncCloseButton();
}
renderArtists();renderSongs();

/* Smart toolbar behavior: hide on downward scroll, reveal on upward scroll, always visible at page top. */
(()=>{
 const header=document.querySelector('.site-header');
 if(!header) return;
 let lastY=window.scrollY||0;
 let ticking=false;
 const update=()=>{
   const y=Math.max(0,window.scrollY||0);
   const delta=y-lastY;
   if(y<90){header.classList.remove('toolbar-hidden');header.classList.remove('toolbar-compact');}
   else {header.classList.add('toolbar-compact');if(delta>7){header.classList.add('toolbar-hidden');}else if(delta<-7){header.classList.remove('toolbar-hidden');}}
   lastY=y; ticking=false;
 };
 window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(update);ticking=true;}},{passive:true});
 window.addEventListener('pageshow',()=>{lastY=window.scrollY||0;header.classList.remove('toolbar-hidden');});
 header.addEventListener('focusin',()=>header.classList.remove('toolbar-hidden'));
})();

/* Consistent brief section highlight for internal navigation and relevant section links. */
document.querySelectorAll('a[href^="#"]').forEach(link=>{
 const href=link.getAttribute("href");if(!href||href==="#"||href==="#top")return;
 link.addEventListener("click",()=>{const target=document.querySelector(href);if(target?.classList.contains("section")){brieflyHighlightSection(target);}});
});

/* Back-to-top and logo links should return to the absolute top of the document. */
document.querySelectorAll('a[href="#top"]').forEach(link=>link.addEventListener("click",event=>{event.preventDefault();window.scrollTo({top:0,behavior:"smooth"});history.replaceState(null,"",location.pathname+location.search);if(typeof playSfx==="function")playSfx("scroll-sfx");}));
