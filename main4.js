 // Select all the elements in the HTML page and assign them to a variable
let now_playing = document.querySelector(".now-playing");

let track_name = document.querySelector(".track-name");
let track_artist = document.querySelector(".track-artist");

let playpause_btn = document.querySelector(".playpause-track");


let seek_slider = document.querySelector(".seek_slider");
let volume_slider = document.querySelector(".volume_slider");
let curr_time = document.querySelector(".current-time");
let total_duration = document.querySelector(".total-duration");









// Specify globally used values
// GLOBAL AUDIO CHAIN STATE
let audioCtx = null;
let sourceNode = null;
let eqNodes = [];
let boostGain = null;
let loudnessGain = null;
let masterGain = null;

let track_index = 0;
let currentTrack = null;  
let updateTimer;
let lowVolumeTimer = 0;
let lowVolumeThreshold = 0.12;     // volume below this = suspicious
let lowVolumeMaxTime = 3000;       // 3 seconds under threshold triggers quickfade
let quickFadeTriggered = false;


// Create the audio element for the player
let curr_track = document.createElement('audio');



function initAudioChain() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    loudnessGain = audioCtx.createGain();
    boostGain = audioCtx.createGain();
    masterGain = audioCtx.createGain();

    loudnessGain.gain.value = 1;
    boostGain.gain.value = 1;
    masterGain.gain.value = 1;

    masterGain.connect(audioCtx.destination);
  }
}
function applyEQ(eq) {
  eqNodes.forEach(n => n.disconnect());
  eqNodes = [];

  if (!eq) return;

  const bass = audioCtx.createBiquadFilter();
  bass.type = "lowshelf";
  bass.frequency.value = 200;
  bass.gain.value = eq.bass || 0;

  const mid = audioCtx.createBiquadFilter();
  mid.type = "peaking";
  mid.frequency.value = 1000;
  mid.Q.value = 1;
  mid.gain.value = eq.mid || 0;

  const treble = audioCtx.createBiquadFilter();
  treble.type = "highshelf";
  treble.frequency.value = 3000;
  treble.gain.value = eq.treble || 0;

  eqNodes = [bass, mid, treble];
}



// 🔓 GLOBAL AUDIO UNLOCKER — CLEAN & MODERN
if (!window._unlockAttached) {
    window._unlockAttached = true;

    function unlock() {
        if (window.curr_track) {
            window.curr_track.play().catch(() => {});
        }
        window.removeEventListener("click", unlock);
    }

    window.addEventListener("click", unlock, { once: true });
}





// ── Shuffle Helper ──
function fisherYatesShuffle(array) {
  let m = array.length, i;
  while (m) {
    i = Math.floor(Math.random() * m--);
    [array[m], array[i]] = [array[i], array[m]];
  }
  return array;
}
// --- Helpers ---
const purifyTrack = (track) => ({
  ...track,
  timeCategory: track.timeCategory?.trim().toLowerCase(),
  mood: track.mood?.trim().toLowerCase(),
  artist: track.artist?.trim(),
  name: track.name?.trim()
});

function buildPlaylist(tracks) {
  const orderedCategories = [
"chillout",
"loungy",
"soulshow",
"ibiza"
];

  const ordered = tracks
    .filter(t => orderedCategories.includes(t.timeCategory.trim()))
    .filter(t => t.part !== undefined)
    .sort((a, b) => Number(a.part) - Number(b.part));

  const normal = tracks
    .filter(t => !orderedCategories.includes(t.timeCategory.trim()))
    .sort(() => Math.random() - 0.5);

  return [...ordered, ...normal];



}

// Define your track list with time categories
let trackList = [
  
















//soulshow



{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow",
part: 1
},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro.mp3",
    timeCategory: "soulshow",
part: 2
},




{
     name: " Which Ways Up",
    artist: "Stargard",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/Stargard Which Ways Up.mp3",
  timeCategory: "soulshow",
part: 3
},


{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/soulshow tune01.mp3",
    timeCategory: "soulshow"
},

{
     name: "Boogie s In My Soul ",
    artist: "Chaka Kahn",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/Chaka Kahn - Boogie s In My Soul (new).mp3",
 year: 2026,
 timeCategory: "soulshow",
part: 4
},

{
    name: "    Dance (Do What You Wanna Do) ",
    artist: " The Sun  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Sun - Dance (Do What You Wanna Do).mp3",
    timeCategory: "soulshow",
   isLoud: true,          
  loudnessValue: 0.52,    
     quickFade: true,
        playcount: 0,
part: 5
},



{
     name: "Night Fever",
    artist: "Beegees",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Beegees Night fever.mp3",
    timeCategory: "soulshow",
part: 6

},

{
     name: "Relight My Fire",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dan Hartman Relight My Fire.mp3",
    timeCategory: "soulshow",
part: 7
},
{
    name: "   Ugly Ego (classic)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Cameo - Ugly Ego.mp3",
   timeCategory: "soulshow",
 quickFade: true,
volumeBoost:0.10,
part: 8

},





{
    name: "  Fall In Love With Me (1982) ",
    artist: " Earth Wind & Fire ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/EARTH WIND & FIRE - Fall In Love With Me (1982).mp3",
    timeCategory: "soulshow",
    volumeBoost: 0.55,
    playcount: 0,
part: 9


},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow",
part: 10

},

{
    name: "Thats The Way",
    artist: "KC and The Sunshine Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/K C and The Sunshine Band - Thats The Way (1975).mp3",
       timeCategory: "soulshow",
part: 11
  
},

{
    name: "I Want Your Love",
    artist: "Chic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic - I Want Your Love ((strictly).mp3",
       timeCategory: "soulshow",
part: 12
  
},


{
    name: " Bounce Skate Roll (12inch) ",
    artist: "Vaughan  Mason & Crew",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Vaughan  Mason & Crew - Bounce skate roll.mp3",
  playcount: 0,
timeCategory: "soulshow",
  volumeBoost: 0.35,
part: 13

},



{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow",
part: 14
},




{
     name: "Fantasy (maxi)",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/EWF Fantasy.mp3",
    timeCategory: "soulshow",
part: 15

},


{
    name: " It's All The Way Live (1978)",
    artist: "Lakeside ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Lakeside - It's All The Way Live.mp3",
         timeCategory: "soulshow",
volumeBoost: 0.35,
part: 16
},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow",
part: 17

},

{
    name: " What You Waiting For  ",
    artist: "Stargard",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Stargard - What you waiting for.mp3",
timeCategory: "soulshow",
    eq: { bass: 2, mid: 2, treble: +1 } ,
volumeBoost: 0.75,
 playcount: 0,
part: 18
},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/soulshow tune01.mp3",
    timeCategory: "soulshow",
part: 19

},



{
    name: "Radiation Level (12inch)",
    artist: "The Sun ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Sun - Radiation Level.mp3",
         timeCategory: "soulshow",
 quickFade: true,
  volumeBoost: 0.45,
    playcount: 0,
part: 20

},


{
     name: "Movin'",
    artist: "Brass Construction ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Brass Construction - Movin'.mp3",
 
 timeCategory: "soulshow",
part: 21
},

{
     name: "Let's Start To Dance (12inch)",
    artist: "Hamilton Bohannon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Hamilton Bohannon - Let's Start To Dance 12 inch.mp3",
  eq: { bass: 2, mid: 3, treble: +1 } ,
volumeBoost: 2.55,
timeCategory: "soulshow",
part: 22
},

{
     name: "Rock Me Baby",
    artist: "George mcGray ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/George mcGray - Rock Me Baby.mp3",
    timeCategory: "soulshow",
part: 23
},









{
    name: "  Shaft In Africa (1973)",
    artist: "Johnny Pate ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Johnny Pate - Shaft In Africa.mp3",
  
 timeCategory: "soulshow",
volumeBoost: 0.20,
part: 24

},
{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow"
},




{
     name: "Jazz Carnaval",
    artist: "Azymuth",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Azymuth - Jazz carnaval.mp3",
   timeCategory: "soulshow",
    quickFade: true,
    volumeBoost: 0.40,
playcount: 0
},








{
    name: " I Want Your Love",
    artist: "Chic",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Chic - I Want Your Love (soulshow).mp3",
   timeCategory: "soulshow"

},

{
    name: "Tighten Up ",
    artist: "Archie Bell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Archie Bell - Tighten Up.mp3",
   timeCategory: "soulshow"

},



{
    name: "Right Place Wrong Time ",
    artist: "Dr John",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Dr John - Right Place Wrong Time.mp3",
   timeCategory: "soulshow"

},


{
    name: "Do It Again ",
    artist: "Staple Singers ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Staple Singers - Do It Again.mp3",
   timeCategory: "soulshow"

},

{
    name: "Too Hot (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
    playcount: 0,
timeCategory: "soulshow"


},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow"
},
{
    name: " All Night Long",
    artist: "Splendor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Splendor - All night long.mp3",
  volumeBoost:0.55,
  timeCategory: "soulshow"
},

{
    name: " She's Strange",
    artist: "Cameo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Cameo - She's Strange.mp3",
        timeCategory: "soulshow"

},


{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow"
},


{
    name: "Word Up ",
    artist: "Cameo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Word up cameo.mp3",
        timeCategory: "soulshow"

},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro.mp3",
    timeCategory: "soulshow"
},



{
    name: "Best Of My Love",
    artist: "T-Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/T-Connection - Best of my Love.mp3",
           timeCategory: "soulshow",
quickFade: true,
volumeBoost: 0.40
},


{
    name: "I Wanna Be Your Lover (12inch)",
    artist: "Prince",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Prince - I wanna be your lover.mp3",
  volumeBoost: 0.35,
  timeCategory: "soulshow"
},


{
    name: "    Mellow Mellow Right On  ",
    artist: "Lowrell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lowrell - Mellow Mellow Right On.mp3",
   timeCategory: "soulshow",
   quickfade:true
},


{
    name: "Let It All Blow",
    artist: "Dazz Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Dazz Band Let It All Blow.mp3",
    playcount: 0,
timeCategory: "soulshow",
  volumeBoost: 0.40

},


{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro.mp3",
    timeCategory: "soulshow"
},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow"
},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow tussen.mp3",
    timeCategory: "soulshow"
},

{
    name: "  Right on ",
    artist: " The Pasadenas  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/The pasadenas - Right on.mp3",
    timeCategory: "soulshow",
  eq: { bass: 0, mid: 1, treble: 0 } ,
    volumeBoost: 0.45
},


{
     name: "Starlette (instrumental)",
    artist: "BB & Q Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/BB & Q Band - Starlette (instrumental).mp3",
         timeCategory: "soulshow",
  eq: { bass: 0, mid: 0, treble: +1 } ,
    volumeBoost: 0.45
},


{
    name: "  Thinkin' About Your Love",
    artist: "Skipworth & Turner ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Skipworth & Turner - Thinkin' about your love.mp3",
  timeCategory: "soulshow",
volumeBoost: 0.50,
playcount: 0,
quickFade: true
    


},

{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow tussen2.mp3",
    timeCategory: "soulshow"
},


{
    name: " Ghetto Feeling  ",
    artist: "Man Go Funk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Man Go Funk - Ghetto Feeling.mp3",
       year:2018,
timeCategory: "soulshow"
},


{
     name: "Jingle",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow tussen.mp3",
    timeCategory: "soulshow"
},

{
    name: "   One More Time (2001)",
    artist: "Daft Punk  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - One More Time.mp3",
     timeCategory: "soulshow",
  quickFade: true,
  volumeBoost: 0.40
},


{
    name: "  Theme From S Express",
    artist: "S Express ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/S Express - Theme From S Express.mp3",
     timeCategory: "soulshow",
    volumeBoost: 0.45,
    playcount: 0
},

{
    name: " Do What You Wanna Do ",
    artist: "T - Connection ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/T - Connection - Do What You Wanna Do.mp3",
    timeCategory: "soulshow"
},








{
     name: "Newyork City (maxi)",
    artist: "Tramps",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Tramps Newyork City.mp3",
 
 timeCategory: "soulshow"

},






{
    name: "Honey I'm Rich",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -Honey I'm rich.mp3",
        timeCategory: "soulshow",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


{
    name: "Jack & Jill",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - Jack & Jill.mp3",
        timeCategory: "soulshow",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


{
    name: "Gimme That Funk (1978)",
    artist: "Dennis Coffey  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Dennis Coffey - Gimme That Funk (1978).mp3",
    timeCategory: "soulshow"


},


{
    name: " Dance 1978",
    artist: "Sylvester",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Sylvester- Dance 1978.mp3",
   timeCategory: "soulshow",
  volumeBoost: 0.60
},


{
    name: " Dancer (1979) ",
    artist: "Gino Soccio ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Gino Soccio - Dancer (1979).mp3",
     timeCategory: "soulshow"
},


{
     name: "   Glide",
    artist: "Pleasure ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Pleasure - Glide.mp3",
        timeCategory: "soulshow"

}, 

{
    name: "I Feel Love (revisit mix)",
    artist: "Donna Summer ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Donna Summer - I Feel Love (revisit mix).mp3",
    timeCategory: "soulshow",
    quickFade: true,
volumeBoost: 0.75,
  eq: { bass: 1, mid: 1, treble: +1 } 
},

{
    name: "Tell Me If You Still Care ",
    artist: "Sos Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SSos Band -Tell Me If You Still Care.mp3",
  playcount: 0,
timeCategory: "soulshow",
  volumeBoost: 0.20
},




{
    name: " Straight Ahead ",
    artist: "Kool & Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Kool & The Gang - Straight Ahead.mp3",
        timeCategory: "soulshow",
   year:1984,
 quickFade: true
 
},




{
    name: " Ffun",
    artist: "Con Funk Shun",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Con Funk Shun- Ffun.mp3",
   timeCategory: "soulshow",
volumeBoost: 0.25
},



{
    name: "Ain't We Funkin' Now",
    artist: "Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Brothers Johnson - Ain't We Funkin' Now!!2.mp3",
         timeCategory: "soulshow"
},


{
     name: " One nation Under A Groove  ",
    artist: " Funkadelic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/One nation under a groove -  Funkadelic.mp3",
    timeCategory: "soulshow"
},

{
    name: "Celebration  ",
    artist: "Kool & Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Kool & Gang - Celebration.mp3",
        timeCategory: "soulshow",
    quickFade: true,
 volumeBoost: 3.00
},



{
    name: "Let No Man Put Asunder  ",
    artist: "First Choice   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/First Choice  -Let No Man Put Asunder.mp3",
        timeCategory: "soulshow",
    quickFade: true
 
},



{
    name: " Get On Up (maxi) ",
    artist: " Jazzy Dee",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Jazzy Dee - Get On Up (maxi).mp3",
        timeCategory: "soulshow",
    quickFade: true
 
},



{
     name: " Megamix Kool",
    artist: "Kool & The Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & The Gang - Megamix soulshow!.mp3",
    timeCategory: "soulshow"
},





















//soulful

{
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 1.mp3",
 timeCategory: "soulful",
trackDuration: "4:00",
volumeBoost:1.0
},



{
     name: "  Its A Man World",
    artist: "James Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/James Brown - Its A Man World.mp3",
    timeCategory: "soulful",
volumeBoost:0.2
},



  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 2.mp3",
 trackDuration: "2:38",
volumeBoost:1.0,
timeCategory: "soulful"

},

{
     name: "   Rise",
    artist: "Herb Alpert ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Herb Alpert - Rise.mp3",
    volumeBoost:1.6,
timeCategory: "soulful"
},


  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 3.mp3",
 trackDuration: "2:56",
volumeBoost:1.0,
timeCategory: "soulful"

},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 4.mp3",
 trackDuration: "2:34",
volumeBoost:1.0,
timeCategory: "soulful"

},








  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 5.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:56"
},







  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 6.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:56"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 7.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:58"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 8.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "3:31"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 9.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:44"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 10.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "3:02"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 11.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:28"
},




  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 12.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:50"
},








  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 13.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:54"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 14.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "5:27"
},





  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 15.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "5:27"
},





  






  {
     name: "Sunny Souloldies",
    artist: "Motown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnysouloldies.netlify.app/Best motown classic songs 60's 70's 17.mp3",
 timeCategory: "soulful",
volumeBoost:1.0,
trackDuration: "2:36"
},







//special mix








{
    name: "Bob Sinclair ",
    artist: "Live From Paris ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies09.netlify.app/Bob Sinclar (live) - From Paris 01.mp3",
       timeCategory: "special-mix",
volumeBoost:0.60
},



{
    name: "Bob Sinclair ",
    artist: "Live From Paris",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies09.netlify.app/Bob Sinclair - Live from Paris3.mp3",
       timeCategory: "special-mix",
volumeBoost:0.60
},

{
    name: "Bob Sinclair ",
    artist: "Live From Paris",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies09.netlify.app/Bob Sinclair - Live from Paris4.mp3",
       timeCategory: "special-mix",
volumeBoost:0.60
},




{
    name: "  Ibiza (mini mix) ",
    artist: "  Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Ibiza mini mix - Ministry of Sound1.mp3",
   timeCategory: "special-mix",
  trackDuration: "8:43",
 playcount: 0,
volumeBoost: 0.70
},


{
    name: "  Ibiza (mini mix) ",
    artist: "  Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Ibiza mini mix - Ministry of Sound2.mp3",
   timeCategory: "special-mix",
  trackDuration: "9:46",
 playcount: 0,
volumeBoost: 0.40
},






{
     name: " Live Mix ",
    artist: "Corne Klijn",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Corne Kleyns- Live Mix 022.mp3",
    trackDuration: "13:00",
timeCategory: "special-mix"
},

{
     name: "Live Mix   ",
    artist: "Corne Klijn",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Corne Kleyns- Live Mix 01.mp3",
     trackDuration: "14:35",
timeCategory: "special-mix"

},



//seventies


{
    name: "Love Theme",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Love Unlimited - Love Theme.mp3",
    timeCategory: "seventies",
    year: 1973
},

{
    name: "I'm So Glad Woman",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Love Unlimited - I m So Glad Woman.mp3",
       timeCategory: "seventies"
},

{
    name: "Love X Love",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/George Benson - Love X Love.mp3",
        timeCategory: "seventies"
},


{
    name: "    Do your dance",
    artist: "Rose Royce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Rose Royce - Do your dance.mp3",
year: 1977,
    timeCategory: "seventies"
}, 


{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "seventies",
part:1

},


{
    name: " Hot Shot (maxi) ",
    artist: "Karen Young ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Karen Young - Hot Shot (maxi).mp3",
       timeCategory: "seventies"

  
},


{
    name: " Grooveline",
    artist: "Heatwave",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Heatwave - Grooveline.mp3",
   timeCategory: "seventies",
year: 1978,
volumeBoost: 0.80
},





{
    name: "   Don't Let Me Be Misunderstood",
    artist: "Santa Esmaralda",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Santa Esmaralda - Don't Let Me Be Misunderstood.mp3",
   timeCategory: "seventies",
year: 1977
},



{
     name: "  The Deep ",
    artist: "Donna Summer ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Donna Summer The Deep.mp3",
    timeCategory: "seventies"
},

{
     name: "Movin'",
    artist: "Brass Construction ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Brass Construction - Movin'.mp3",
 
 timeCategory: "seventies"

},

{
     name: " High On Your Love",
    artist: "Debbie Jacobs",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Debbie Jacobs - High On Your Love.mp3",
 
 timeCategory: "seventies"

},



{
     name: "  And The Beat Goes On",
    artist: "The Whispers",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app /The Whispers - And The Beat Goes On.mp3",
  timeCategory: "seventies"

},



{
     name: "Dance Dance Dance",
    artist: "Chic  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Chic - Dance Dance Dance (strictly).mp3",
 
 timeCategory: "seventies"

},


{
     name: "Boogie Man ",
    artist: "KC & The Sunshine Band",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/KC & Sunshine Band - Boogie Man.mp3",
 
 timeCategory: "seventies"

},



{
     name: "  Wear It Out",
    artist: "Stargard ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Stargard - Wear It Out.mp3",
 
 timeCategory: "seventies"

},



{
    
    name: " Disco Nights",
    artist: "G.Q ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/G.Q - Disco Nights.mp3",
      timeCategory: "seventies",
volumeBoost: 0.20,
  eq: { bass: 1, mid: 2, treble: +1 } 
},

{
     name: "Newyork City (maxi)",
    artist: "Tramps",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Tramps Newyork City.mp3",
 
 timeCategory: "seventies"

},


{
     name: "Boogie Oogie (maxi)",
    artist: "A Taste Of Honey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/A Taste Of Honey - Boogie Oogie strictl.mp3",
 
 timeCategory: "seventies"

},



{
     name: "EWF ",
    artist: "Boogie Wonderland",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/EWF - Boogie Wonderland (strictly).mp3",
    timeCategory: "seventies"
},

{
     name: " Get Down Tonight",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Get Down Tonight strictly.mp3",
 
 timeCategory: "seventies"

},



{
     name: "  Shake Your Booty",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Shake Your Booty strictly.mp3",
 
 timeCategory: "seventies"

},





{
     name: " Disco Inferno",
    artist: "The Trammps  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/The Trammps - Disco Inferno.mp3",
 
 timeCategory: "seventies"

},









{
  
    name: "Shine On ",
    artist: "George Duke  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/George Duke - Shine On.mp3",
year: 1978,
timeCategory: "seventies",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},


{
  
    name: "Thigs High ",
    artist: "Tom Browne  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Tom Browne - Thigs high.mp3",
year: 1978,
timeCategory: "seventies",
     quickFade: true,
    volumeBoost: 0.65,
   eq: { bass: 0, mid: 2, treble: +1 } 
},





{
    name: "    Dance (Do What You Wanna Do) ",
    artist: " The Sun  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Sun - Dance (Do What You Wanna Do).mp3",
 timeCategory: "seventies",
   isLoud: true,          
   trackDuration: "5:53",
loudnessValue: 0.72,    
     quickFade: true,
        playcount: 0
},

{
    name: "   Ugly Ego (classic)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Cameo - Ugly Ego.mp3",
   timeCategory: "seventies",
  trackDuration: "4:49",
quickFade: true,
volumeBoost:0.10
},






{
    
    name: " San Salvador (1979)",
    artist: "Azoto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Azoto - San Salvador.mp3",
      trackDuration: "6:50",
 timeCategory: "seventies",
volumeBoost: 0.25
},




{
    name: "Too Hot (12inch)",
    artist: "Kool and the gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
     trackDuration: "5:47",
playcount: 0,
timeCategory: "seventies"


},


{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Jazzradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 
 timeCategory: "seventies"

},




{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Jazzradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 
 timeCategory: "seventies"

},

{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Jazzradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
 
 timeCategory: "seventies"

},


{
    name: "Welcome!",
    artist: "Sunny Jazzradio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
 timeCategory: "seventies"

},

{
    name: "   Just A Touch (1979) ",
    artist: "Slave ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/oldies07/Slave - Just A Touch (1979).mp3",
       timeCategory: "seventies",
 trackDuration: "6:23",
quickFade: true
  
},

{
     name: "Relight My Fire",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dan Hartman Relight My Fire.mp3",
    timeCategory: "seventies"
},


{
     name: "Fantasy (maxi)",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/EWF Fantasy.mp3",
    timeCategory: "seventies"
},


{
    name: "Tell Me If You Still Care ",
    artist: "Sos Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SSos Band -Tell Me If You Still Care.mp3",
  playcount: 0,
timeCategory: "seventies",
  volumeBoost: 0.20
},



{
    
    name: "Lady Bug",
    artist: "Bumblebee Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bumblebee Unlimited - Lady Bug.mp3",
      timeCategory: "seventies",
  trackDuration: "9:45",
eq: { bass: 1, mid: 2, treble: +1 },
volumeBoost: 0.80
},







{
    name: " Black Sun 1978) ",
    artist: "The Far Out Orchestra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/The far out monster orchestra - Black sun.mp3",
   trackDuration: "6:45",
   playcount: 0,
   timeCategory: "seventies",
   volumeBoost: 0.15
},



{
    name: "Sunny (Ruud Remix)",
    artist: "Boney M  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Boney M - Sunny.mp3",
    playcount: 0,
   trackDuration: "6:56",
   timeCategory: "seventies",
   volumeBoost: 0.16
},



{
    name: " Bounce Skate Roll (12inch) ",
    artist: "Vaughan  Mason & Crew",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Vaughan  Mason & Crew - Bounce skate roll.mp3",
  trackDuration: "6:32",
 playcount: 0,
timeCategory: "seventies",
  volumeBoost: 0.35
},




{
    name: "Machine Gun (1974)",
    artist: "Commodores",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Commodores - Machine gun.mp3",
    trackDuration: "4:28",
volumeBoost: 0.45,


timeCategory: "seventies"


},


{
    name: "   Good Times  ",
    artist: "Chic vs Sugarhill Gang ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic vs Sugarhill Gang - Good Times.mp3",
  timeCategory: "seventies",
    trackDuration: "11:56", 
quickFade: true,
  volumeBoost: 0.10,
    playcount: 0

},


{
    name: " Fly Robin Fly (1975) ",
    artist: "Silver Convention",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Silver Convention - Fly Robin Fly.mp3",
   timeCategory: "seventies",
volumeBoost: 0.45

},




{
     name: " Right In The Socket",
    artist: "Shalamar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Shalamar - Right In The Socket.mp3",
   timeCategory: "seventies",
volumeBoost: 0.25
},




{
    name: "Across 110th Street (1973)",
    artist: "Bobby Womack ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Bobby Womack - Across 110th street.mp3",
timeCategory: "seventies",
volumeBoost: 0.35
},





{
    name: " It's All The Way Live (1978)",
    artist: "Lakeside ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Lakeside - It's All The Way Live.mp3",
         timeCategory: "seventies",
volumeBoost: 0.35
},




{
  
    name: "Spank (1979) ",
    artist: "Jimmy Bo Horne  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Jimmy Bo Horne - Spank (1979).mp3",
timeCategory: " seventies",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},






{
    name: "  Sexy (12inch)",
    artist: "MFSB    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Sexy (12inch).mp3",
timeCategory: "seventies",
volumeBoost: 0.40
},


{
  
    name: " TSOP",
    artist: "MFSB  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/MFSB - TSOP.mp3",
timeCategory: " seventies",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},




{
    name: "  Nights Over Egypt ",
    artist: "Jones Girls ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Jones Girls - Nights Over Egypt.mp3",
 timeCategory: "seventies",
volumeBoost:0.65
},






 {
     name: " I Thought It Was You (maxi)",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - I Thought It Was You stricti).mp3",
 
timeCategory: "seventies"

},



 {
     name: "Tell Everybody",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - Tell Everybody.mp3",
 
timeCategory: "seventies"

},




{
    name: "Groovin' You (1979)",
    artist: "Harvey Mason",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Harvey Mason - Groovin' You.mp3",
  
volumeBoost: 0.40,

         timeCategory: "seventies"

},
{
    name: " What You Waiting For  ",
    artist: "Stargard",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Stargard - What you waiting for.mp3",
timeCategory: "seventies",
  volumeBoost: 0.35,
 playcount: 0
},

{
    name: "Radiation Level (12inch)",
    artist: "The Sun ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Sun - Radiation Level.mp3",
         timeCategory: "seventies",
volumeBoost: 0.35
},


{
    name: " Let's All Chant (1977) ",
    artist: "Michael Zager Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Zager Band - Let's All Chant (1977).mp3",
   timeCategory: "seventies",
     quickFade: true,
  volumeBoost: 0.15,
   eq: { bass: 2, mid: 2, treble: +1 } ,
 playcount: 0

},


{
     name: "Let's Start To Dance (12inch)",
    artist: "Hamilton Bohannon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Hamilton Bohannon - Let's Start To Dance 12 inch.mp3",
  eq: { bass: 3, mid: 3, treble: +1 } ,
volumeBoost: 2.55,
timeCategory: "seventies"

},





{
    name: "  Shaft In Africa (1973)",
    artist: "Johnny Pate ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Johnny Pate - Shaft In Africa.mp3",
  
 timeCategory: "seventies",
volumeBoost: 0.20
},


{
    name: "Bond Theme 77",
    artist: "James Bond",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/James Bond - Bond theme 77.mp3",
   timeCategory: "seventies",
    quickFade: true,
    volumeBoost: 0.50,
playcount: 0
},


{
     name: "Jazz Carnaval",
    artist: "Azymuth",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Azymuth - Jazz carnaval.mp3",
   timeCategory: "seventies",
    quickFade: true,
    volumeBoost: 0.40,
playcount: 0
},




{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovely Day(strictly.mp3",
       timeCategory: "seventies"

  
},




{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovey Day ((strictly).mp3",
       timeCategory: "seventies"

  
},





{
    name: "Dance Across The Floor",
    artist: "Jimmy Bo Horne",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Jimmy Bo Horne - Dance Across The Floor (strictly).mp3",
       timeCategory: "seventies"

  
},


{
    name: " Aint No Stoppin'",
    artist: "MC Fadden ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/MC Fadden - Aint No Stoppin'(strictly.mp3",
       timeCategory: "seventies"

  
},

{
    name: "Thats The Way",
    artist: "KC and The Sunshine Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/K C and The Sunshine Band - Thats The Way (1975).mp3",
       timeCategory: "seventies"

  
},

{
    name: "I Want Your Love",
    artist: "Chic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic - I Want Your Love ((strictly).mp3",
       timeCategory: "seventies"

  
},

{
    name: " All Night Long",
    artist: "Splendor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Splendor - All night long.mp3",
  volumeBoost:0.55,


      timeCategory: "seventies"
},


{
    name: " I Gotta Keep Dancin'",
    artist: "Carrie Lucas",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Carrie Lucas -I Gotta Keep Dancin''.mp3",
       timeCategory: "seventies"

  
},


{
     name: "Rock Me Baby",
    artist: "George mcGray ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/George mcGray - Rock Me Baby.mp3",
    timeCategory: "seventies"
},







{
    
    name: " San Salvador (1979)",
    artist: "Azoto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Azoto - San Salvador.mp3",
      timeCategory: "seventies",
volumeBoost: 0.20,
  eq: { bass: 1, mid: 2, treble: +1 } 
},



{
    name: " Ai No Corrida",
    artist: "Chaz Jankel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chaz Jankel - Ai No Corrida.mp3",
       timeCategory: "seventies"

  
},



{
     name: " Which Ways Up",
    artist: "Stargard",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app /Stargard Which Ways Up.mp3",
  timeCategory: "seventies"

},


{
    name: "Shame",
    artist: "Evelyn Champagne King ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Evelyn Champagne King - Shame.mp3",
       timeCategory: "seventies"

  
},


{
     name: "I Can Let Go",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/EWF I Can Let Go.mp3",
      timeCategory: "seventies"
},






{
     name: "In The Stone",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/EWF In The Stone.mp3",
      timeCategory: "seventies"
},


{
     name: " Car Wash",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Rose Royce - Car Wash.mp3",
      timeCategory: "seventies"
},

{
    name: " Sunshine Hotel",
    artist: "Richard T Bear ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Richard T Bear - Sunshine Hotel.mp3",
       timeCategory: "seventies"

  
},


{
    name: " Da Ya Think I'm Sexy (1978) ",
    artist: "Rod Stewart  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Rod Stewarrt - Da Ya Think I'm Sexy.mp3",
      
timeCategory: "seventies",
 eq: { bass: 2, mid: 2, treble: +1 } ,
volumeBoost:0.75
},




















//jingle time






{
     name: "Sunny  ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/another hour of music.mp3",
    timeCategory: "jingle-time"
  
},


{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "jingle-time"
  
},





{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "jingle-time"
  
},











{
     name: "Sunny  ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "jingle-time"
  
},







{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "jingle-time"
  
},















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "jingle-time"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "jingle-time"
},




{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
    timeCategory: "jingle-time"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "jingle-time"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "jingle-time"
},





{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
    timeCategory: "jingle-time"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
    timeCategory: "jingle-time"
},















{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "jingle-time"
},





{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
    timeCategory: "jingle-time"
  
},














//eighties



{
     name: "  RR Express (maxi)",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Rose Royce - RR Express (maxi).mp3",
    timeCategory: "eighties",
    volumeBoost:0.75
},




{
    name: "   High  Steppin Hip",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Love Unlimited - High  Steppin Hip.mp3",

timeCategory: "eighties"
}, 



{
    name: "Never Knew Love",
    artist: "Stephanie Mills",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stephanie Mills - Never Knew Love.mp3",
    timeCategory: "eighties",
    year: 1980
},


{
    name: "   Give Me The Night",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/George Benson - Give Me The Night.mp3",

    timeCategory: "eighties"
}, 

{
    name: "You re The One For Me (12inch)",
    artist: "D Train",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/D Train - Youre The One For Me(strictly.mp3",
        timeCategory: "eighties"

},

{
    name: "Let No Man Put Asunder  ",
    artist: "First Choice   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/First Choice  -Let No Man Put Asunder.mp3",
        timeCategory: "eighties",
    quickFade: true
 
},


{
    name: " Saturday Night (12inch)",
    artist: "Oliver Cheatham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Oliver Cheatam - Saturday Night ((strictlyi).mp3",
        timeCategory: "eighties"

},






{
    name: "Forget me Nots (12inch)",
    artist: "Patrice Rushen ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Patrice Rushen - Forget me Nots (strictlyi).mp3",
        timeCategory: "eighties"

},





{
    name: "Lost In Music (maxi)",
    artist: "Sisters Sledge",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Sisters Sledge - Lost In Music (strictly).mp3",
        timeCategory: "eighties"

},


{
    name: "Club Tropicana",
    artist: "Wham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Wham - Club Tropicana (strictly).mp3",
        timeCategory: "eighties"

},



{
    name: "Wham Rap!",
    artist: "Wham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Wham - Wham Rap!(stricltly).mp3",
        timeCategory: "eighties"

},


{
    name: "Young Guns (maxi",
    artist: "Wham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Wham - Young Guns (strictly).mp3",
        timeCategory: "eighties"

},






{
    name: "A Woman Needs Love",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - A woman needs love.mp3",
        timeCategory: "eighties",
    quickFade: true,
     volumeBoost: 2.5


},

{
    name: " Oh Sheila",
    artist: "Ready For The World ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Ready For The World - Oh Sheila.mp3",
  
   timeCategory: "eighties"
},

{
    name: "  Thriller ",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Jackson Thriller.mp3",
    playcount: 0,
timeCategory: "eighties",  
volumeBoost: 0.40
},


{
    name: "You Can t Change That",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -You can t change that.mp3",
        timeCategory: "eighties",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


{
    name: " Funkytown (1980)",
    artist: "Lipps Inc. ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Lipps Inc. - Funkytown (1980).mp3",
 timeCategory: "eighties",
quickFade: true,
  volumeBoost: 0.40
},


{
    name: "   Automatic",
    artist: "Pointer Sisters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Pointer Sisters - Automatic.mp3",
   timeCategory: "eighties",
    playcount: 0,
volumeBoost: 0.30

},









{
    name: "   The Finest   ",
    artist: "SOS Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - The Finest (DJ'S Remix).mp3",
    timeCategory: "eighties",
   quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},




{
    name: "Love Come Down (classic)",
    artist: "Evelyn King ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Evelyn King - Love come down.mp3",
     timeCategory: "eighties",
    quickFade: true,
   playcount: 0,
   volumeBoost: 0.35
},


{
    name: "  Fall In Love With Me (1982) ",
   artist: " Earth Wind & Fire ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/EARTH WIND & FIRE - Fall In Love With Me (1982).mp3",
    timeCategory: "eighties",
    volumeBoost: 0.55,
    playcount: 0
},






{
    name: "  Jump (for my love)",
    artist: "Pointer Sisters  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Pointer Sisters - Jump (for my love).mp3",
     eq: { bass: 1, mid: 1, treble: +1 } ,

playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.25

},
















{
    name: "Let's Go Together (12inch)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Change - Let's go together.mp3",
     playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.10,
 quickFade: true
},






{
    name: "Money's Too Tight (12inch)",
    artist: "Simply Red",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Simply Red - Money's too tight (to mention).mp3",
      timeCategory: "eighties",
volumeBoost: 0.45,
playcount: 0
},

























{
    name: "Dolce Vita (12inch)",
    artist: "Ryan Paris",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Ryan Paris - Dolce Vita.mp3",
   playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.10
},

















{
    name: " You Are A Danger ",
    artist: "Gary Low ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Gary Low - You are a danger.mp3",
  
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.55
},



{
    name: "Stop To Love (1986) ",
    artist: "Luther Vandross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Luther Vandross - Stop To Love.mp3",
       playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.30
},



{
    name: " Don't Stop (1980)",
    artist: "Yarbrough & Peoples  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Yarbrough & Peoples - Don't Stop The Music.mp3",
      playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.30

},




{
    name: "  Right on ",
    artist: " The pasadenas  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/The pasadenas - Right on.mp3",
    timeCategory: "eighties",
  eq: { bass: 0, mid: 1, treble: 0 } ,
    volumeBoost: 0.45
},



{
    name: "On The Beat (1980)",
    artist: "BB & Q Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/BB Q Band - On the Beat.mp3",
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 2.30
},




{
    name: " Just An Illusion (12inch)",
    artist: "Imagination ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Imagination - Just an Illusion 1982.mp3",
  volumeBoost: 0.25,
      timeCategory: "eighties"

},










{
    name: "  Thinkin' About Your love",
    artist: "Skipworth & Turner ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Skipworth & Turner - Thinkin' about your love.mp3",
  timeCategory: "eighties",
volumeBoost: 0.70,
playcount: 0,
quickFade: true
    


},



{
    name: " Specialize In love ",
    artist: "Sharon Brown ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Sharon Brown Specialize in love.mp3",
     playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.40
},






{
    name: " Like I like It (1985) ",
    artist: " Aurra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Aurra - Like I like It.mp3",
  


    timeCategory: "eighties",
volumeBoost: 0.15

},



{
    name: " All Night Long ",
    artist: "Mary Jane Girls ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mary Jane Girls - All Night Long.mp3",
  volumeBoost: 0.40,
  eq: { bass: 1, mid: 1, treble: +1 } ,
    timeCategory: "eighties"


},



{
    name: "Welcome!",
    artist: "Sunny Jazzradio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
   
timeCategory: "eighties"

},


{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    
timeCategory: "eighties"
  
},





{
     name: "Sunny  ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    
timeCategory: "eighties"
  
},







{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
   
timeCategory: "eighties"
  
},



{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
   
 timeCategory: "eighties"
},



{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
          
timeCategory: "eighties"

},




















 




{
    name: "  I Want Her",
    artist: "Keith Sweat ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Keith Sweat - I Want Her.mp3",
quickFade: true,
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.30
},




{
    name: "Promised Land (12inch)",
    artist: "Joe Smooth",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Joe Smooth - Promised Land.mp3",
    timeCategory: "eighties",
},











{
    name: "Enjoy The Silence (1989)",
    artist: "Depeche Mode ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Depeche Mode - Enjoy The Silence.mp3",
    timeCategory: "eighties",
volumeBoost: 0.10

},






{
    name: " You Cant Hide ",
    artist: "David Joseph  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/David Joseph - You Cant Hide (Your Love From Me).mp3",
     timeCategory: "eighties",
    quickFade: true,
  playcount: 0,
  volumeBoost: 0.35
},



{
    name: "Stomp! (Album Version) ",
    artist: "The Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/THE BROTHERS JOHNSON - Stomp! (Album Version) HQ.mp3",
         timeCategory: "eighties",
volumeBoost: 0.40
},






{
    name: "  Diamonds (12inch)",
    artist: "Herb  Alpert  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Herb  Alpert - Diamonds.mp3",
          timeCategory: "eighties",
volumeBoost: 0.30
},




{
    name: "   Keep On Movin'",
    artist: "Soul II Soul ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Soul II Soul - Keep on movin'.mp3",
       timeCategory: "eighties",
volumeBoost: 0.25
},


{
    name: " Risin To The Top (1982)",
    artist: "Kenny Burke  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kenny Burke - Risin to the Top.mp3",
           timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.35,
    playcount: 0
},







{
    name: "Glow Of Love (1980)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Change - Glow Of Love.mp3",
         
timeCategory: "eighties",
volumeBoost: 0.40
},


{
    name: " All Around The World (1989)",
    artist: "Lisa Stansfield  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Lisa Stansfield - All Around the World.mp3",
 timeCategory: "eighties",
volumeBoost: 0.25
},





{
    name: "  Encore (maxi)  ",
    artist: "Cheryl Lynn ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Cheryl Lynn - Encore (maxi).mp3",
   timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},

{
     name: "   Fresh",
    artist: " Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Kool & The Gang -  Fresh.mp3",
           timeCategory: "eighties"
},


{
    name: " Everything She Wants",
    artist: "Wham  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Wham - Everything She Wants.mp3",
    timeCategory: "eighties"
},








{
    name: "Never Can Say Goodbye (12inch)",
    artist: "Communards",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Communards - Never can say goodbye 12inch.mp3",
    timeCategory: "eighties",
  quickFade: true
},


{
    name: " Live To Tell (1986) ",
    artist: "Madonna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Madonna - Live To Tell (1986).mp3",
 timeCategory: "eighties",
isLoud: true,          
  loudnessValue: 0.80 
},









{
    name: "No One's Gonna Love You (1984)",
    artist: "SOS Band ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - No One's Gonna Love You (1984).mp3",
    timeCategory: "eighties"
},






{
     name: " Walking On Sunshine ",
    artist: "Rockers Revenge ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Rockers Revenge - Walking On Sunshine (12inch).mp3",
   timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.55,
    playcount: 0,
  eq: { bass: 2, mid: 1, treble: +1 }
},


{
    name: "   Inside Out ",
    artist: "Odyssey",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Odyssey - Inside Out.mp3",
  timeCategory: "eighties",
     quickFade: true,
  volumeBoost: 0.45,
      eq: { bass: 0, mid: 1, treble: +1 } ,
playcount: 0

},



{
    name: "   Good Times  ",
    artist: "Chic vs Sugarhill Gang ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic vs Sugarhill Gang - Good Times.mp3",
  timeCategory: "eighties",
     quickFade: true,
  volumeBoost: 0.10,
    playcount: 0,
  eq: { bass: 1, mid: 1, treble: +1 } 
},




{
    name: " Last Night A DJ (maxi)",
    artist: "InDeep ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/InDeep - Last Night A DJ (maxi).mp3",
  timeCategory: "eighties",
     quickFade: true,
  volumeBoost: 0.75,
    playcount: 0

},

{
    name: " Yah Mo B There",
    artist: "James Ingram  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/James Ingram - Yah Mo B There.mp3",
  timeCategory: "eighties",
     quickFade: true,
  volumeBoost: 0.45,
    playcount: 0

},









{
    name: " Juicy Fruit",
    artist: "Mtume ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mtume - Juicy Fruit.mp3",
  quickFade: true,
volumeBoost: 0.75,
  eq: { bass: 1, mid: 1, treble: +2 } ,
   timeCategory: "eighties"
},


{
    name: "  Can You Feel It (1986)",
    artist: "Mr Fingers ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mr Fingers - Can you feel it.mp3",
    timeCategory: "eighties"
},

{
     name: "  Still In Love",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Rose Royce Still in love.mp3",
         timeCategory: "eighties",
  volumeBoost: 0.60,
quickFade: true
},

{
     name: "Celebration",
    artist: "Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & The Gang - Celebration.mp3",
    timeCategory: "eighties",
     year:1982,
 volumeBoost: 3.00
},



{
     name: " Best Love",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Rose Royce - Best Love (single).mp3",
         timeCategory: "eighties",
  eq: { bass: +2, mid: 2, treble: +2 } ,
playcount: 0,
volumeBoost: 0.60
},

{
     name: "Straight Ahead",
    artist: "Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & The Gang - Straight Ahead (eigties).mp3",
    timeCategory: "eighties",
     year:1983
},


{
    name: " Come Into My Life (1987)",
    artist: "Joyce Sims ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Joyce Sims - Come Into My Life.mp3",
    timeCategory: "eighties",
quickFade: true,
  volumeBoost: 0.25
},



{
     name: "Thriller (maxi)",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Michael Jackson - Thriller (strictly).mp3",
    timeCategory: "eighties",
     year:1982
},






{
     name: "I Like (single)",
    artist: "Young & Company ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Young & Company - I Like (single).mp3",
        timeCategory: "eighties",
   quickFade: true,
    volumeBoost: 3.75,
    playcount: 0
},


{
    name: " Can You Handle It",
    artist: "Sharon Redd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Sharon Redd Can you handle it.mp3",
    timeCategory: "eighties"
},





{
    name: "Rainforest (12inch)",
    artist: "Paul Hardcastle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Paul Hardcastle - Rainforest.mp3",
        timeCategory: "eighties"
},




{
    name: "Personal Jesus ",
    artist: "Depeche Mode",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Depeche Mode - Personal Jesus.mp3",
      timeCategory: "eighties"
},

{
    name: " I Hear Music (1980)",
    artist: "Unlimited Touch ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Unlimited Touch - I hear music.mp3",
     timeCategory: "eighties",
  eq: { bass: 2, mid: 2, treble: +1 }


},







{
     name: "  Borderline ",
    artist: "Madonna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Madonna - Borderline.mp3",
    timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},






{
    name: "Funky Sensation",
    artist: "Gwen McCrae  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Gwen McCrae - Funky Sensation.mp3",
  timeCategory: "eighties"

},





{
    name: "  Give It To Me Baby",
    artist: "Rick James ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Rick James - Give it to me baby.mp3",
   timeCategory: "eighties",
volumeBoost: 0.10
},





{
     name: " She Can't Love You",
    artist: "Chemise ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Chemise - She Can't Love You.mp3",
    timeCategory: "eighties",
    quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},



{
    name: "Don't Stop",
    artist: "KID",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/KID - Don't Stop.mp3",
   timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},



{
    name: "Shoot Your Shot (1982)",
    artist: "Divine   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Divine - Shoot Your Shot (1982).mp3",
      isLoud: true,          
  loudnessValue: 0.92,    
     quickFade: true,
timeCategory: "eighties"
},




{
    name: " Miracles (12inch)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Change - Miracles.mp3",
      timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},




{
     name: "I Can Make You Feel Good ",
    artist: "Shalamar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Shalamar - I can make you feel good.mp3",
        timeCategory: "eighties",
  
  volumeBoost: 0.10

},


{
     name: " Funkin For Jamaica",
    artist: "Tom Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Tom Brown Funkin For Jamaica.mp3",
    timeCategory: "eighties",
volumeBoost: 0.30,
  eq: { bass: 2, mid: 2, treble: +2 } 
},


{
     name: " Situation (1982) ",
    artist: "Yazoo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Yazoo - Situation (1982).mp3",
 timeCategory: " eighties"
},

{
     name: " I'm Ready",
    artist: "Kano ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Kano - I'm Ready.mp3",
     timeCategory: "eighties",
  quickFade: true,
volumeBoost: 0.25
},



{
    name: "  Theme From S Express",
    artist: "S Express ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/S Express - Theme From S Express.mp3",
     timeCategory: "eighties",
    volumeBoost: 0.45,
    playcount: 0
},







{
    name: "   Feel So Real (maxi)",
    artist: " Steve Arrington",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Steve Arrington - Feel So Real (strictlyi).mp3",
    timeCategory: "eighties"

},




{
     name: " Change Of Heart ",
    artist: "Change",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Change Change Of Heart.mp3",
      timeCategory: "eighties"
},










{
     name: " Hurts To Be In Love",
    artist: "Gino Vanelli ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Gino Vanelli - Hurts to be in Love.mp3",
  volumeBoost:0.70,    
timeCategory: "eighties"
},





{
     name:  "Mind Up Tonight",
    artist: "Melba Moore ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Melba Moore - Mind Up Tonight.mp3",
      timeCategory: "eighties",
volumeBoost:0.60
},










{
     name: "Down on the street",
    artist: "Shakatak ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Shakatak - Down on the street.mp3",
      timeCategory: "eighties",
volumeBoost:2.0
},




{
     name: "Show Me Love",
    artist: " Robin S",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Show me love - Robin S.mp3",
      timeCategory: "eighties",
volumeBoost:0.50
},



{
     name: " Bon Bon Vie",
    artist: "TS Monk  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/TS Monk - Bon Bon Vie.mp3",
      timeCategory: "eighties"
},




{
     name: " Thigs High",
    artist: "Tom Browne ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Tom Browne - Thigs High.mp3",
      timeCategory: "eighties",
volumeBoost:0.60
},



{
    name: "Use Me  (12inch)",
    artist: "Paul Simpson Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Paul Simpson connection - Use me Loose.mp3",
  timeCategory: " eighties",
volumeBoost: 0.35

},

{
    name: "Rick Astley ",
    artist: " Never Gonna Give",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rick Astley - Never Gonna Give.mp3",
        timeCategory: " eighties",
    quickFade: true
 
},

{
     name: "Medicine Song (1984)",
    artist: " Stephanie Mills",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Stephanie Mills - The Medicine Song.mp3",
  timeCategory: "eighties",
volumeBoost: 0.25

},



{
     name: "    Number One",
    artist: "Patrice Rushen",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Patrice Rushen - Number one.mp3",
  timeCategory: "eighties"

},


//nineties






{
    name: "Love For Love ",
    artist: "Robin S ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Robin S - Love For Love.mp3",
     timeCategory: "nineties",

isNew: true,
    newJingle: "track7",
quickFade: true,
    volumeBoost: 0.25,
    playcount: 0

},


{
    name: "Turn On Tune In",
    artist: "Freak Power ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Freak Power - Turn On Tune In Cop Out.mp3",
   timeCategory: "nineties"
},

{
  
    name: " Killer (1990)  ",
    artist: "Adamski, Seal",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Adamski, Seal- Killer (1990).mp3",
year: 1990,
timeCategory: "nineties",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},




{
    name: "  We Got A Love Thang",
    artist: "CC Peniston ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/CC Peniston - We Got A Love Thang.mp3",
      timeCategory: "nineties",
quickFade: true,

isNew: true,
    newJingle: "track6",
volumeBoost: 0.45,
  playcount: 0
},



{
    name: "Believe (1998)",
    artist: "Cher",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Cher - Believe.mp3",
        timeCategory: "nineties",
volumeBoost: 0.35
},


{
    name: "Unfinished Sympathy (1991)",
    artist: "Massive ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Massive Attack - Unfinished Sympathy.mp3",
 timeCategory: "nineties",
volumeBoost: 0.25
},


{
    name: "What Is Love",
    artist: "Haddaway (1993)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Haddaway - What Is Love.mp3",
    timeCategory: "nineties",
    volumeBoost: 0.20,

isNew: true,
    newJingle: "track7"
},

{
    name: "   Creep (1994)  ",
    artist: "TLC ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/TLC - Creep.mp3",
  timeCategory: "nineties"
},





{
    name: "  Whatta Man (1993)  ",
    artist: "Salt N Pepa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Salt N Pepa - Whatta Man.mp3",
  timeCategory: "nineties",
quickFade: true
},





{
    name: "   No Scrubs (1999)  ",
    artist: "TLC ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path:"https://sunnyhotradio.com/muziek/oldies07/TLC - No Scrubs.mp3",
  timeCategory: "nineties"
},




{
    name: " Shy Guy (1995)",
    artist: "Diana King  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Diana King - Shy guy.mp3",
    timeCategory: "nineties",
     quickFade: true,
    volumeBoost: 0.65,
    playcount: 0
},






{
     name: " Insomnia (1995) ",
    artist: "Faithless ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Faithless - Insomnia (1995).mp3",
    timeCategory: "nineties",
   quickfade: true,
playcount: 0
   


},












{
     name: "   Natural Thing  ",
    artist: "Innocence ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Innocence - Natural Thing.mp3",
      timeCategory: "nineties",
 volumeBoost: 0.35

},



{
    name: "Groove Is In The Heart",
    artist: "Deee-Lite   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Deee-Lite - Groove Is In The Heart.mp3",
        timeCategory: "nineties",
     quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},



{
    name: "Around The World ",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Around The World.mp3",
        timeCategory: "nineties",
     quickFade: true,
     eq: { bass: 1, mid: 1, treble: +1 } ,
 volumeBoost: 0.45,
    playcount: 0
},




{
    name: "Right Here ",
    artist: "SWV ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SWV - Right Here.mp3",
        timeCategory: "nineties",
volumeBoost: 0.25,
playcount: 0
},


{
    name: " Crazy",
    artist: "Seal ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Seal - Crazy.mp3",
      timeCategory: "nineties",
     quickFade: true,
    volumeBoost: 0.35,

isNew: true,
    newJingle: "track5"
},


{
    name: " Killer",
    artist: "Seal ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Adamski, Seal- Killer (1990).mp3",
      timeCategory: "nineties",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},


{
    name: "  Regulate ",
    artist: "Warren G",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Warren G - Regulate.mp3",
   timeCategory: "nineties"
},




{
     name: "  Music Sounds Better With You",
    artist: "Stardust ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stardust - Music Sounds Better With You.mp3",
    timeCategory: "nineties",
  volumeBoost: 0.80,
quickFade: true,
 playcount: 0
},


{
    name: " Scream",
    artist: "Michael Jackson & Janet Jackson  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Michael Jackson , Janet Jackson -  Scream.mp3",
   timeCategory: "nineties"
 },



{
    name: " I Get Lonely",
    artist: "Janet Jackson  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Janet Jackson - I Get Lonely.mp3",
   timeCategory: "nineties",
    jingleTiming: "delayed",
isNew: true,
    newJingle: "track7",
      micIntro: true,
  micDelay: 4000
 },


{
     name: "Oh My",
    artist: "Moby ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Moby - Oh my.mp3",
    timeCategory: "nineties"
},





{
    name: "What Have You Done (1992)",
    artist: "One Tribe",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/One Tribe feat. Gem - What Have You Done.mp3",
     timeCategory: "nineties"
},


{
    name: " Freed From Desire (1996)  ",
    artist: "Gala  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gala - Freed From Desire (1996).mp3",
   timeCategory: "nineties",
isNew: true,
    newJingle: "track8",
volumeBoost: 0.40
},


{
    name: "No Diggity",
    artist: "Blackstreet ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Blackstreet - No Diggity ft. Dr. Dre, Queen Pen.mp3",
    timeCategory: "nineties",
    volumeBoost: 0.45
},
{
    name: "Best Things (classic) ",
    artist: " Janet Jackson  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Luther Vandross & Janet Jackson - Best things in life are free.mp3",
    timeCategory: "nineties",
  volumeBoost: 0.60
},


{
    name: "  Hear The Drummer ",
    artist: "Chad Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Chad Jackson - Hear The Drummer.mp3",
   timeCategory: "nineties",
     quickFade: true,
  volumeBoost: 0.15,
    playcount: 0

},
{
    name: "Fast Love",
    artist: "George Michael",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Fast Love - George Michael.mp3",
   timeCategory: "nineties",
    volumeBoost: 0.75,
    playcount: 0,
  eq: { bass: 1, mid: 2, treble: +1 } 


},



{
    name: "Shy guy",
    artist: "Diana King",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Diana King - Shy guy (strictly ninet).mp3",
         timeCategory: "nineties",
    quickFade: true
    
},






{
    name: "Medly",
    artist: "Robin S & CC Peniston",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Robin S Crystal Waters & CC Peniston.mp3",
    timeCategory: "nineties"
},

{
    name: "   To Blind To See It",
    artist: "Kym Sims",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Kym Sims - To Blind To See It.mp3",
     timeCategory: "nineties",
volumeBoost: 0.30
},






{
    name: "  Open Sesame",
    artist: "Leila K ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Leila K - Open Sesame.mp3",
      timeCategory: "nineties"
},


{
    name: " You gotta be (1994)",
    artist: "Des'ree  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Des'ree - You gotta be.mp3",
      timeCategory: "nineties",
  volumeBoost: 0.25
},

{
    name: "Hypnotize",
    artist: "The Notorious B.I.G  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Hypnotize--The Notorious B.I.G..mp3",
       timeCategory: "nineties"
},




//test



{
    name: "  Right My Wrongs",
    artist: "Jastin Martin ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jastin Martin - Right My Wrongs.mp3",

    timeCategory: "test",
    micIntro: true,
    isNew: true,
    newJingle: "track6",

    jingleTiming: "delayed",
    micDelay: 3000

},






{
    name: "Bill Withers",
    artist: "Lovely Day",

    path: "https://danceoldies10.netlify.app/Bill Withers - Lovely Day.mp3",

    timeCategory: "test",

    isNew: true,
    newJingle: "track8",
    micIntro: true,
    jingleTiming: "delayed",
    micDelay: 9000
},




{
     name: "   I Wanna Be Your Man",
    artist: "Roger ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Roger - I wanna be your man.mp3",
    timeCategory: "test",

    isNew: true,
    newJingle: "track7",
    micIntro: true,
    jingleTiming: "delayed",
    micDelay: 4000
},







//ballads




{
    name: "  Right My Wrongs",
    artist: "Jastin Martin ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jastin Martin - Right My Wrongs.mp3",
  timeCategory: "ballads"
},




{
    name: " Another",
    artist: "Muni Long",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Muni Long - Another.mp3",
  year:2022,
   timeCategory: "ballads"
 },




{
     name: "Tell Me What We're Gonna Do",
    artist: "Joss Stone",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Tell Me What We're Gonna Do Now.mp3",
    timeCategory: "ballads"


},


{
    name: "   Angels Cry",
    artist: "Snoop Dogg  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Snoop Dogg - Angels Cry (new).mp3",
   timeCategory: "ballads",
 year: 2026,
isNew: true
},




{
    name: "   Changes (acoustic)",
    artist: "Becky Hill  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Becky Hill - Changes (acoustic).mp3",
    timeCategory: "ballads",
   year:2026
},




{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovey Day ((strictly).mp3",
      year: 1977,
 quickFade: true,
  timeCategory: "ballads"

  
},



{
    name: "Return Of The Mack (12inch) ",
    artist: "Mark Morrison",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mark Morrison - Return of the mack.mp3",
               year: 1996,
timeCategory: "ballads",
  volumeBoost: 0.10


},

{
    name: "Summer Madness (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kool and the gang - Summer Madness.mp3",
        timeCategory: "ballads"
},




{
    name: "A Woman Needs Love",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - A woman needs love.mp3",
          timeCategory: "ballads",
    quickFade: true,
    volumeBoost: 2.5

},



{
    name: "  You Lost Me Forever ",
    artist: "Morgan Luna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Morgan Luna - You Lost Me Forever (new).mp3",
     timeCategory: "ballads",
  year: 2026

},


{
    name: " Risin To The Top (1982)",
    artist: "Kenny Burke  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kenny Burke - Risin to the Top.mp3",
           timeCategory: "ballads",
     quickFade: true,
    volumeBoost: 0.35,
    playcount: 0
},



{
    name: "Tell Me If You Still Care ",
    artist: "Sos Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SSos Band -Tell Me If You Still Care.mp3",
  playcount: 0,
   timeCategory: "ballads",
  volumeBoost: 0.20
},

{
    name: " Let's Wait A While",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Janet Jackson - Let's wait a while.mp3",
      timeCategory: "ballads",
    quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},




{
    name: "  Cuff It  ",
    artist: "Beyonce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Beyoncé - Cuff It.mp3",
      timeCategory: "ballads",
 quickFade: true
},



{
     name: "   Rise",
    artist: "Herb Alpert ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Herb Alpert - Rise.mp3",
   timeCategory: "ballads"
},











{
    name: "20 Dollars",
    artist: "Angie Stone",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Angie Stone  20 dollars.mp3",
   timeCategory: "ballads"

},



{

    name: " Fly Over The Horizon",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Fly over the horizon.mp3",
     timeCategory: "ballads"

},




{
    name: "No One's Gonna Love You (1984)",
    artist: "SOS Band ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - No One's Gonna Love You (1984).mp3",
   timeCategory: "ballads",
year: 1984
},






{
     name: "   I Wanna Be Your Man",
    artist: "Roger ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Roger - I wanna be your man.mp3",
   timeCategory: "ballads",
 playcount: 0,        // start at zero
    volumeBoost: 0.5     // target volume
},





{
    name: "Best Of My Love",
    artist: "T-Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/T-Connection - Best of my Love.mp3",
         timeCategory: "ballads"

}, 



{
    name: "Too Hot (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
   timeCategory: "ballads"

},


{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovely Day.mp3",
   timeCategory: "ballads"

  
},



{
    name: "  The Love We Had",
    artist: "Joss Stone ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Joss Stone - The Love We Had.mp3",
   timeCategory: "ballads"

},




{
    name: "   Save Your Soul",
    artist: "Tink ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Save Your Soul.mp3",
   timeCategory: "ballads",
  year: 2023

}, 
{
    name: "You Are Not Alone",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Michael Jackson- You are not alone.mp3",
  timeCategory: "ballads"


}, 


{
    name: " Risin To The Top",
    artist: "Kenny Burke  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kenny Burke - Risin to the Top.mp3",
  timeCategory: "ballads",
volumeBoost: 0.60

},



{
     name: "  It s A Man World",
    artist: "James Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/James Brown - Its A Man World.mp3",
      timeCategory: "ballads"

},


{
    name: "  16 Summers ",
    artist: "Jessie Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Jessie Ware - 16 Summers.mp3",
   timeCategory: "ballads",
     quickFade: true,
   year: 2026

},


{
    name: " I Gotta Keep Dancin'",
    artist: "Carrie Lucas",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Carrie Lucas -I Gotta Keep Dancin''.mp3",
       year: 1977,
   timeCategory: "ballads"

  
},



{
    name: "Hours and Hours",
    artist: "Muni Long ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Muni Long - Hours and Hours.mp3",
       timeCategory: "ballads"
},



{
    name: "   Un-break My Heart",
    artist: " Toni Braxton ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Toni Braxton - Un-break my heart.mp3",
    timeCategory: "ballads"

},






//loungy













{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     part: 1,
 timeCategory: "loungy"
  
},











{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes01.mp3",
     part: 2,
 timeCategory: "loungy"

},

{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes02.mp3",
     part: 3,
 timeCategory: "loungy"

},


{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes03.mp3",
     part: 4,
 timeCategory: "loungy"

},


{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes04.mp3",
    part: 5,
 timeCategory: "loungy"

},



{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes05.mp3",
    part: 6,
 timeCategory: "loungy"

},

{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes06.mp3",
 part: 7,
timeCategory: "loungy"

},


{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes07.mp3",
 part: 8,
timeCategory: "loungy"

},

{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes08.mp3",
 part: 9,
timeCategory: "loungy"

},










//lounge


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 01.mp3",
 part:1,
timeCategory: "lounge"

},


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 02.mp3",
 timeCategory: "lounge",
 part:2,

},


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 03.mp3",
  part:3,
timeCategory: "lounge"

},


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 04.mp3",
  part:4,
timeCategory: "lounge"

},





{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 05.mp3",
  part:5,
timeCategory: "lounge"

},




//chill












{
    name: "  Madwoman",
    artist: "Laufey  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Laufey - Madwoman.mp3",
    year: 2026,
    timeCategory: "chill"


},





{
    name: "Hi!",
    artist: "Supperclub Best Of 15 Years",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Supperclub - Best of 15 years1.mp3",
    timeCategory: "chill"

},


{
    name: "Hi!",
    artist: "Supperclub Best Of 15 Years",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Supperclub - Best of 15 years3.mp3",
      timeCategory: "chill"
  },
{
    name: "Hi!",
   artist: "Supperclub Best Of 15 Years",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Supperclub - Best of 15 years4.mp3",
      timeCategory: "chill"
  },




{
    name: "Hi!",
   artist: "Supperclub Best Of 15 Years",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Supperclub - Best of 15 years5.mp3",
       timeCategory: "chill"
  },




//relax








{
     name: "Supperclub 4 ",
    artist: "Route Du Soleil",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Supperclub 4 - 01.mp3",
 part: 1,
 timeCategory: "relax"

},



{
     name: "Supperclub 4 ",
    artist: "Route Du Soleil",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Supperclub 4 - 02.mp3",
 part:2,
 timeCategory: "relax"

},

{
     name: "Supperclub 4 ",
    artist: "Route Du Soleil",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Supperclub 4 - 03.mp3",
 part:3,
 timeCategory: "relax"

},

{
     name: "Supperclub 4 ",
    artist: "Route Du Soleil",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Supperclub 4 - 04.mp3",
 part:4,
 timeCategory: "relax"

},



//flow



{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon1- Lounge.mp3",
    part:1,
timeCategory: "flow"

},
{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon2 - Lounge.mp3",
   part:2,
timeCategory: "flow"

},


{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon3 - Lounge.mp3",
    part:3,
timeCategory: "flow"

},


{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon4 - Lounge.mp3",
    part:4,
timeCategory: "flow"

},


{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon5 - Lounge.mp3",
     part:5,
timeCategory: "flow"

},
{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon6 - Lounge.mp3",
     part:6,
timeCategory: "flow"

},


{
    name: "Avalon",
    artist: "Loungy",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Avalon7 - Lounge.mp3",
  part:7,
 timeCategory: "flow"

},

































//rewind








{
    name: " A Reminiscent Drive",
    artist: "Ambrosia" ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Ambrosia - A Reminiscent Drive.mp3",
    timeCategory: "rewind",
isNew: true,
    newJingle: "track6"
},

{
    name: "  Speed Of Light",
    artist: "Alphawezen " ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Alphawezen - Speed Of Light.mp3",
    timeCategory: "rewind"

},


{
    name: " No Love",
    artist: "Charles Shillings"  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Charles Shillings - No Love.mp3",
    timeCategory: "rewind",
  isNew: true,
    newJingle: "track4"
},


{
    name: "Our Dance",
    artist: "Charlotte Savary "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Charlotte Savary - Our Dance.mp3",
    timeCategory: "rewind"

},

{
    name: " Cut The Jazz",
    artist: "De Phazz "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/De Phazz - Cut The Jazz.mp3",
    timeCategory: "rewind"

},

{
    name: "Summer In Paris ",
    artist: "DJ Cam "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/DJ Cam - Summer In Paris.mp3",
    timeCategory: "rewind"

},

{
    name: "  Metropolitain ",
    artist: "Emmamanuel Santarromana "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Emmamanuel Santarromana - Metropolitain.mp3",
    timeCategory: "rewind",
isNew: true,
    newJingle: "track3"
},

{
    name: "  Last Tango In Paris ",
    artist: "Gotan Project "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Gotan Project2 - Last Tango In Paris.mp3",
    timeCategory: "rewind",
isNew: true,
    newJingle: "track6"
},





{
    name: "  Adore ",
    artist: "Icube "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Icube - Adore.mp3",
    timeCategory: "rewind",
isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed"
},




{
    name: "   Fedimes Flight ",
    artist: "Jazzanova"  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Jazzanova - Fedimes Flight.mp3",
    timeCategory: "rewind",
    isNew: true,
    newJingle: "track5"
},



{
    name: "  Soulpower",
    artist: "Marschemellows "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Marschemellows - Soulpower.mp3",
    timeCategory: "rewind",
    isNew: true,
    newJingle: "track3"

 },



{
    name: "   Get A Move On",
    artist: "Mr Scruff"  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Mr Scruff - Get A Move On.mp3",
    timeCategory: "rewind"
  },



{
    name: " Please Don t Leave",
    artist: "Paolo Fedreghini "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Paolo - Fedreghini - Please Don t Leave.mp3",
    timeCategory: "rewind",
 isNew: true,
    newJingle: "track1"

 },


{
    name: "  Decide Toi",
    artist: "Rouge Rouge "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Rouge Rouge - Decide Toi.mp3",
    timeCategory: "rewind",
    isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed"
 },



{
    name: " Lamour",
    artist: "Rouge Rouge "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Rouge Rouge - Lamour.mp3",
    timeCategory: "rewind",
     isNew: true,
    newJingle: "track4"

},

{
    name: "  In The Black Of Night",
    artist: "Slow Train "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Slow Train - In The Black Of Night.mp3",
    timeCategory: "rewind"
  },

{
    name: " Naturally",
    artist: "Slow Train "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Slow Train - Naturally.mp3",
    timeCategory: "rewind"
  },

{
    name: "  Pour fair",
    artist: "Stephane Pompougnac "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Stephane Ppompougnac - Pour fair.mp3",
    timeCategory: "rewind"
  },




{
    name: "  Hi Fi Trumpet",
    artist: "Stereo Action Unlimited  "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Stereo Action Unlimited - Hi Fi Trumpet.mp3",
    timeCategory: "rewind"
  },

{
    name: "Welcome!",
    artist: "Sunny Jazzradio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
   
 timeCategory: "rewind"

},


{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    
 timeCategory: "rewind"
  
},






{
    name: "  Summer Sun",
    artist: "Yukimi Nagano  "  ,
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnylounge01.netlify.app/Yukimi Nagano - Summer Sun.mp3",
    timeCategory: "rewind"
  },









//chillout


{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Ibiza January 2020.01.mp3",
  timeCategory: "chillout",
      isLoud: true,
part:1,
loudnessValue: 0.80 
    


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Ibiza January 2020.02.mp3",
  timeCategory: "chillout",
      isLoud: true,
part:2,
loudnessValue: 0.80 
    


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Ibiza January 2020.03.mp3",
  timeCategory: "chillout",
      isLoud: true,
part:3,
loudnessValue: 0.80 
    


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Ibiza January 2020.04.mp3",
  timeCategory: "chillout",
      isLoud: true,
part:4,
loudnessValue: 0.80 
    


},

{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Ibiza January 2020.05.mp3",
  timeCategory: "chillout",
      isLoud: true,
part:5,
loudnessValue: 0.80 
    


},



{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Ibiza January 2020.06.mp3",
  timeCategory: "chillout",
      isLoud: true,
part:6,
loudnessValue: 0.80 
    


},
















{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Volume 7 chillout mix01.mp3",
  timeCategory: "chillout",
volumeBoost:0.70,
 part:7


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Volume 7 chillout mix02.mp3",
   timeCategory: "chillout",
part:8,
volumeBoost:0.70


    


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Volume 7 chillout mix03.mp3",
    timeCategory: "chillout",
part:9,
volumeBoost:0.70
  

    


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Volume 7 chillout mix04.mp3",
    timeCategory: "chillout",
part:10,
volumeBoost:0.70


    


},

{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cafe del Mar - Volume 7 chillout mix05.mp3",
    timeCategory: "chillout",
part:11,
volumeBoost:0.70
 

    


},


{
    name: "  Chillout",
    artist: "Cafe Del Mar  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Café del Mar Chillout Mix 20.mp3",
  timeCategory: "chillout",
part:12,
volumeBoost:0.70

    


},






























//experimental



{
    name: "Quadrant 4",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/01 Quadrant 4.mp3",
        timeCategory: "experimental",
    volumeBoost:1.0,
quickFade: true


},




{
    name: "Snoopy's Search",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/02 Snoopy's Search-Red Baron.mp3",
        timeCategory: "experimental",
    volumeBoost:1.0,
 quickFade: true


},




{
    name: "Spanish Moss",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/03 Spanish Moss 'A Sound Portrait'.mp3",
        timeCategory: "experimental",
     volumeBoost:1.0,
quickFade: true


},



{
    name: "Moon Germs",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/04 Moon Germs.mp3",
        timeCategory: "experimental",
    volumeBoost:1.0,
 quickFade: true


},




{
    name: "Stratus",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/05 Stratus.mp3",
        timeCategory: "experimental",
     volumeBoost:1.0,
quickFade: true


},







{
    name: "The Pleasant Pheasant",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/06 The Pleasant Pheasant.mp3",
        timeCategory: "experimental",
    volumeBoost:1.0,
 quickFade: true


},




{
    name: "Solo-Panhandler",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/07 Solo-Panhandler.mp3",
        timeCategory: "experimental",
     volumeBoost:1.0,
quickFade: true


},



{
    name: "Do What Cha Wanna",
    artist: "Billy Cobham",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/08 Do What Cha Wanna.mp3",
        timeCategory: "experimental",
    volumeBoost:1.0,
 quickFade: true


},







//morning




{
     name: "  Sun Goddess",
    artist: "RAMSEY LEWIS - EARTH WIND FIRE  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/RAMSEY LEWIS - EARTH WIND FIRE - Sun Goddess.mp3",
    timeCategory: "morning",
 jingleTiming: "delayed",
isNew: true,
     micIntro: true,
   newJingle: "track7",
    micDelay: 5000
},
  

















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1best.mp3",
         volumeBoost:0.30,
timeCategory: "morning"

},











{

    name: "Best Of",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Benny Goodman - Best of.mp3",
       timeCategory: "morning"

},









{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Benny Goodman - Best of5.mp3",
       timeCategory: "morning"

},


{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Best of6.mp3",
       timeCategory: "morning"

},

{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Best of7.mp3",
      timeCategory: "morning"

},







 



{
    name: "Three Little Words",
    artist: "Best of ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 16.mp3",
      timeCategory: "morning"

},
   


{
    name: "On The Beat (1980)",
    artist: "BB & Q Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/BB Q Band - On the Beat.mp3",
      jingleTiming: "delayed",
        micIntro: true,
micDelay: 9000,
isNew: true,
    newJingle: "track7",
timeCategory: "morning",
  volumeBoost: 2.30
},




{
     name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
        timeCategory: "morning"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
         volumeBoost:0.30, 
  timeCategory: "morning"

},



{
    name: "OldskoolJazz ",
    artist: "Best Of ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of Jazz Divas s- Vol. 15.mp3",
       timeCategory: "morning"

},




{
    name: "Our Love",
    artist: "Louis Armstrong ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Louis Armstrong - Our Love.mp3",
     timeCategory: "morning"

},

 




{
    name: "Boo Boo",
    artist: "Ella Fitzgerald ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Ella Fitzgerald - Boo boo.mp3",
      timeCategory: "morning"

},


  
 

{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
            volumeBoost:0.30,
timeCategory: "morning"

},




{
    name: "One Fortune",
    artist: "Stan Getz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
       timeCategory: "morning"

},



{
    name: "I Love You ",
    artist: "Zoot Sims ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Zoot sims - I love you .mp3",
       timeCategory: "morning"

},


{

    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Trumpet jazz 4.mp3",
       timeCategory: "morning"

},






{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
        timeCategory: "morning"

},





{
     name: "Jazz Icons",
    artist: "Count Basie (live) 1962",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
        timeCategory: "morning"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


 timeCategory: "morning"

},
 

{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
    timeCategory: "morning"

},    


{
    name: "Strange Fruit",
    artist: "Billie Holiday ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin15 .mp3",
       timeCategory: "morning"

},











{
    name: "I Wish You ",
    artist: "Peggy Lee",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Peggy Lee - I wish you.mp3",
  timeCategory: "morning"

},







{
    name: "Left Where I Was ",
    artist: "John Coltrane  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/John Coltrane - Left where I was.mp3",
 timeCategory: "morning"

},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
          volumeBoost:0.30,
   timeCategory: "morning"

},










    


{
    name: "Ain't Got Rhythm",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Billy Holiday & Lester Young vol.1.mp3",
  
 timeCategory: "morning"

},

  


{
    name: "Nobody Cares",
    artist: "Earl Klugh",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Earl Klugh - Nobody cares.mp3",
       timeCategory: "morning"

},






{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
       timeCategory: "morning"

},







{
    name: "Mad About You",
    artist: "Tammy Whynet ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/Tammy Whynet - Made about you .mp3",
       timeCategory: "morning"

},
   




{
     name: "OldskoolJazz ",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
       timeCategory: "morning"

},


{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Yellow basket.mp3",
       timeCategory: "morning"

},

{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Trumpet jazz.mp3",
        timeCategory: "morning"

},










{
    name: "I ll Get By (1937)",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.7.mp3",
        timeCategory: "morning"

},






























    


{
    name: "Ain't Got Rhythm",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Billy Holiday & Lester Young vol.1.mp3",
    timeCategory: "morning"

},
  


  


 {
   name: "Kisses Used To Be",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.2.mp3",
    timeCategory: "morning"

},
  















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
    timeCategory: "morning"

},
  









{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "morning"

},
  


{

    name: "I Cry For You",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 18.mp3",
     timeCategory: "morning"

},
  















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "morning"

},
  



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
    timeCategory: "morning"

},
      

















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


 timeCategory: "morning"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
  


 timeCategory: "morning"

},










{
    name: "Fever ",
    artist: "Peggy Lee",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Peggy Lee - Fever.mp3",


 timeCategory: "morning"

},




{
     name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles//smooth jazz jingle.mp3",


 timeCategory: "morning"

},



  



{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 2.mp3",
           timeCategory: "morning"

},


{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin5 .mp3",
         timeCategory: "morning"

},








{
   name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
          timeCategory: "morning"

},
 




{
   name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.13.mp3",
         timeCategory: "morning"

},



 {
   name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 13.mp3",
         timeCategory: "morning"

},
 



{
   name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.13.mp3",
        timeCategory: "morning"

},

{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.14.mp3",
         timeCategory: "morning"

},

 {
   name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 13.mp3",
        timeCategory: "morning"

},
 
{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.15.mp3",
          timeCategory: "morning"

},








{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 11.mp3",
        timeCategory: "morning"

},


{
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/are of mine.mp3",
       timeCategory: "morning"

},


{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Dansez maintenant.mp3",
              timeCategory: "morning"

},
 

{

    name: "Ain T Got That Swing",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/The very best of jazz2.mp3",
            timeCategory: "morning"

},

{

    name: "Ain T Got That Swing",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/The very best of jazz17.mp3",
           timeCategory: "morning"

},


{

    name: "Very Best Of",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/ain t got that swing.mp3",
             timeCategory: "morning"

},






{

    name: "Wonderful World",
    artist: "Louis Armstrong",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Wonderful world.mp3",
           timeCategory: "morning"

},





{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
              timeCategory: "morning"

},

{
    name: "   Push the Button ",
    artist: " Sugababes ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Sugababes - Push the Button.mp3",
    timeCategory: "morning",
  eq: { bass: 1, mid: 1, treble: +1 } ,
    volumeBoost: 0.35
},



{
    name: "  Right on ",
    artist: " The pasadenas  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/The pasadenas - Right on.mp3",
    timeCategory: "morning",
  eq: { bass: 0, mid: 1, treble: 0 } ,
    volumeBoost: 0.45
},

{
    name: "Somewhere Over The Rainbow (1958)",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - Somewhere Over The Rainbow (live from Holland) (1958).mp3",
            timeCategory: "morning"

},


{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.14.mp3",
       timeCategory: "morning"

},








































{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Jazzradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 
 timeCategory: "morning"

},



































{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "morning"
},

























































































































































































  



















{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Best of8.mp3",
           timeCategory: "morning"

},






{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Best of9.mp3",
             timeCategory: "morning"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


           timeCategory: "morning"

},
































































































{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
           timeCategory: "morning"

},






{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes3.mp3",
        timeCategory: "morning"
},








{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/jazz divas 03.mp3",
   timeCategory: "morning"

},



{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.20.mp3",
  timeCategory: "morning"

},






{
    name: "I Got It Bad",
    artist: "Ella Fitzgerald ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Best of classicJazz singin17 .mp3",
   timeCategory: "morning"

},


{
    name: "Welcome!",
    artist: "Sunny Jazzradio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
 timeCategory: "morning"

},



{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes2.mp3",
        timeCategory: "morning"
},



{
    name: "Never Be The Same",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.11.mp3",
  timeCategory: "morning"

},






{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/jazz divas 01.mp3",
   timeCategory: "morning"

},






{

    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Trumpet jazz 8.mp3",
  timeCategory: "morning"

},



{

    name: "Blue Skies (1927)",
    artist: "Josephine Baker  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/Josephine Baker - Blue Skies (1927).mp3",
   timeCategory: "morning"

},











{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "morning"
},



{  
    name: "See Me Laughing",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin12 .mp3",
     timeCategory: "morning"

},
 
     {
    

    name: "In A Silent Way ",
    artist: "Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "morning"

},
 









{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
             timeCategory: "morning"

},











   





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
             timeCategory: "morning"

},   

{
      name: "In A Silent Way ",
    artist: "Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
            timeCategory: "morning"

},

 












 











{
    name: "I ll Get By (1937)",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.7.mp3",
 
 timeCategory: "morning"

},

































{

    name: " Fortune's Child",
    artist: "Nat Adderley ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://soulfullforever.netlify.app/Nat Adderley - Fortune's Child - 1979.mp3",
  
 timeCategory: "morning"

},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
 
 timeCategory: "morning"

},





 







{
 name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin4 .mp3",
         timeCategory: "morning"

},







{
    name: "Don' T Let Go ",
    artist: "Ella Fitzgerald ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Ella Fitzgerald - Don' t let go.mp3",
         timeCategory: "morning"

},














{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.10.mp3",
         timeCategory: "morning"

},









{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1.mp3",
          volumeBoost:0.30,
     timeCategory: "morning"

},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
         timeCategory: "morning"

},



  




{
    name: "In A Sentimental Mood (1961) Live",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - In A Sentimental Mood (1961) Live (1964).mp3",
 
 timeCategory: "morning"

},





















{
  name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.18.mp3",
       timeCategory: "morning"

},











{
    name: "Brrr",
    artist: "Zoot Sims ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Zoot sims - Brrr.mp3",
        timeCategory: "morning"

},




{

    name: "Ain't Misbehavin' (1945)",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Benny Goodman - Best of3.mp3",
       timeCategory: "morning"

},






{
    name: "Benny Goodman - Best Of ",
    artist: "Benny Goodman ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Benny Goodman - Best of4.mp3",
       timeCategory: "morning"

},

{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
       timeCategory: "morning"

},







{

    name: "Ain T Got That Swing",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz14.mp3",
       timeCategory: "morning"

},



{

    name: "Oldskool Jazz",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz15.mp3",
       timeCategory: "morning"

},



























  










{

    name: "All Of Me",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz17.mp3",
           timeCategory: "morning"

},


 


  
 


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
        volumeBoost:0.30,
timeCategory: "morning"

},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
       volumeBoost:0.30,
timeCategory: "morning"

},

















{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 20.mp3",
    timeCategory: "morning"

},


{

    name: "God Bless The Child",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 06.mp3",
    timeCategory: "morning"

},

{

    name: "Good Luck",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 05.mp3",
  timeCategory: "morning"

},











  {
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
  timeCategory: "morning"

},


{
    name: "Yesterdays (1939)",
    artist: "Billie Holiday ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin6 .mp3",
   timeCategory: "morning"

},


{

    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 16.mp3",
   timeCategory: "morning"

},









   



   





{
     name: "In A Silent Way ",
    artist: "Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
             timeCategory: "morning"

},

 


 {
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
              timeCategory: "morning"

},









 














{
    name: "Now They Call It Swing",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.24.mp3",
        timeCategory: "morning"

},




 {
   name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 13.mp3",
      timeCategory: "morning"

},

 
{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.15.mp3",
      timeCategory: "morning"

},







{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 11.mp3",
      timeCategory: "morning"

},









{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1best.mp3",
      volumeBoost:0.30,
timeCategory: "morning"

},






{
    name: "Que Bonito",
    artist: "Cafe del Mar, Jose Padilla  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
    timeCategory: "morning"

},

















{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/sweet sue.mp3",
       timeCategory: "morning"

},
  


{
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Trumpet jazz 3.mp3",
       timeCategory: "morning"

},
  













{

   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/Trumpet jazz 6.mp3",
       timeCategory: "morning"

},

















 {  
    name: "Schoolboy Pie",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin13 .mp3",
     timeCategory: "morning"

},

   







{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.15.mp3",
          timeCategory: "morning"

},

{



    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 11.mp3",
          timeCategory: "morning"

},









{
    name: "Pennys From Heaven",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.21.mp3",
 
 timeCategory: "morning"

},



 {
   name: "Kisses Used To Be",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.2.mp3",
 
 timeCategory: "morning"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
 
 timeCategory: "morning"

},










{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
            volumeBoost:0.30,   
   timeCategory: "morning"

},




{
    name: "One Fortune",
    artist: "Stan Getz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/Stan Getz - One Fortune.mp3",
           timeCategory: "morning"

},


{
    name: "I Love You ",
    artist: "Zoot Sims ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Zoot sims - I love you .mp3",
            timeCategory: "morning"

},


{

    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Trumpet jazz 4.mp3",
           timeCategory: "morning"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
           timeCategory: "morning"

},




{
    name: "Foolish Heart",
    artist: "Brenda Lee ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Brenda Lee - Foolish heart.mp3",
 

 timeCategory: "morning"

},



{
    name: "Turkish Fruit",
    artist: "Benny Goodman  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Turkish fruit.mp3",


 timeCategory: "morning"

},








{

    name: "The man I Love",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 15.mp3",
 timeCategory: "morning"

},







{
    name: "My Man ",
    artist: "Ella Fitzgerald",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 19.mp3",
  timeCategory: "morning"

},

{
    name: "You Trust In Me",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 18.mp3",
 timeCategory: "morning"

},







{
    name: "Love Me Or Leave Me",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divas s- Vol. 17.mp3",
  timeCategory: "morning"

},





{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.5.mp3",
 timeCategory: "morning"

},



{

    name: "Body & Soul",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas11.mp3",
   timeCategory: "morning"

},



{

    name: "Bei Mir",
    artist: "Ella Fitzgerald",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 19.mp3",
 timeCategory: "morning"

},







{

    name: "Goodnight My Love",
    artist: "Ella Fitzgerald",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 13.mp3",
 timeCategory: "morning"

},


  


{
    name: " Nature Boy",
    artist: "Hazel Fernandes  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Hazel Fernandes - Nature Boy.mp3",
        timeCategory: "morning"

},







{
    name: " Sunrise (12inch)",
    artist: "Simply Red   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Simply Red - Sunrise (Extended).mp3",
  timeCategory: "morning"

},




{
    name: "   Un-break My Heart",
    artist: " Toni Braxton ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Toni Braxton - Un-break my heart.mp3",
    timeCategory: "morning"

},









{
    name: "Teach Me Tonight ",
    artist: "Al Jarreau",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
 timeCategory: "morning"

},












{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
            volumeBoost:0.30,  
 timeCategory: "morning"

}, 
 















{
    name: "  16 Summers (new)",
    artist: "Jessie Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Jessie Ware - 16 Summers.mp3",
   timeCategory: "morning",
     quickFade: true,
   year: 2026

},

  





{

    name: "Ain't Misbehavin' (1945)",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Benny Goodman - Best of3.mp3",
         timeCategory: "morning"

}, 


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
          volumeBoost:0.30,  
  timeCategory: "morning"

},



{
    name: "Benny Goodman - Best Of ",
    artist: "Benny Goodman ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Benny Goodman - Best of4.mp3",
           timeCategory: "morning"

},














{
    name: " Bewitched (1956)",
    artist: "Ella Fitzgerald ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/Ella Fitzgerald - Bewitched (1956).mp3",
         timeCategory: "morning"

},

{
    name: "  When You touch me",
    artist: "Freemasons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - When You touch me.mp3",
    timeCategory: "morning",
isLoud: true,          
  loudnessValue: 0.70 


},


{
    name: "Around The World ",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Around The World.mp3",
        timeCategory: "morning",
     quickFade: true,
     eq: { bass: 1, mid: 1, treble: +1 } ,
 volumeBoost: 0.45,
    playcount: 0
},


{
    name: " Lose Yourself To Dance  ",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Lose Yourself To Dance.mp3",
        timeCategory: "morning",
     quickFade: true,
     eq: { bass: 1, mid: 1, treble: +1 } ,
 volumeBoost: 0.25,
    playcount: 0
},











{
    name: "  Sing It Back ",
    artist: "Moloko ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Moloko - Sing It Back.mp3",
    timeCategory: "morning",
volumeBoost: 0.25

},



















{
    name: "I ll Get By (1937)",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.7.mp3",
         timeCategory: "morning"

},

















   {
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
       timeCategory: "morning"

}, 


{
    name: "Ain't Got Rhythm",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Billy Holiday & Lester Young vol.1.mp3",
         timeCategory: "morning"

},
  

{
    name: "Pennys From Heaven",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.21.mp3",
         timeCategory: "morning"

},


 {
   name: "Kisses Used To Be",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.2.mp3",
         timeCategory: "morning"

},


   {
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
          timeCategory: "morning"

},














{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
           timeCategory: "morning"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "morning"

},



{

    name: "I Cry For You",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 18.mp3",
           timeCategory: "morning"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


         timeCategory: "morning"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame1.mp3",
  

         timeCategory: "morning"

},












{
    name: "Foolish Heart",
    artist: "Brenda Lee ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Brenda Lee - Foolish heart.mp3",
       timeCategory: "morning"

},





{
    name: "Somewhere Over The Rainbow (1958)",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - Somewhere Over The Rainbow (live from Holland) (1958).mp3",
     timeCategory: "morning"

},
























{
    name: "Now They Call It Swing",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.24.mp3",
 timeCategory: "morning"

},






{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
         timeCategory: "morning"

},








{

    name: "Ain T Got That Swing",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz14.mp3",
         timeCategory: "morning"

},



{

    name: "Ain T Got That Swing",
    artist: "Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz15.mp3",
           timeCategory: "morning"

},










{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
         volumeBoost:0.30,     
timeCategory: "morning"

},



















































{
    name: "Rose Rouge",
    artist: "St Germain",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/lounge/St Germain - Rose Rouge.mp3",
       timeCategory: "morning"

},


{
    name: "Midway ",
    artist: "Brenda Lee  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Brenda Lee - Midway.mp3",
        timeCategory: "morning"

},












{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1.mp3",
         volumeBoost:0.30,    
  timeCategory: "morning"

},


{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 2.mp3",
         timeCategory: "morning"

},


{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin5 .mp3",
        timeCategory: "morning"

},

 
{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
          timeCategory: "morning"

},




{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame1.mp3",
  
       timeCategory: "morning"

},  


{
   name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
        timeCategory: "morning"

},
 


{
    name: "Who Wants Love",
    artist: "Billy Holiday ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.17.mp3",
  timeCategory: "morning"

},




{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Best of classicJazz singin1 .mp3",
   timeCategory: "morning"

},




{
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
  timeCategory: "morning"

},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
  timeCategory: "morning"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
        volumeBoost:0.30,
timeCategory: "morning"

},








  
 {
    name: "Welcome!",
    artist: "Sunny Radio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
   timeCategory: "morning"

},






{

    name: "Aura",
    artist: "Olli Ahvenlahti  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://soulfullforever.netlify.app/Olli Ahvenlahti - Aura - 1976.mp3",
  timeCategory: "morning"

},

{
    name: "Breakin' Away",
    artist: "Al Jarreau",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
  timeCategory: "morning"

},









{
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz7.mp3",
  timeCategory: "morning"

},



 {
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Best of classicJazz singin2 .mp3",
   timeCategory: "morning"

},
  

{
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin3 .mp3",
   timeCategory: "morning"

},

{
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "morning"

},








   {  
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 14.mp3",
  timeCategory: "morning"

},


    {
    name: "Welcome!",
    artist: "Play Sunny Jazzradio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
   timeCategory: "morning"

},
  
 {
    name: "Welcome!",
    artist: "Sunny Radio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
   timeCategory: "morning"

},


{

    name: "Aura",
    artist: "Olli Ahvenlahti  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://soulfullforever.netlify.app/Olli Ahvenlahti - Aura - 1976.mp3",
  timeCategory: "morning"

},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
 timeCategory: "morning"

},





































{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1best.mp3",
           volumeBoost:0.30,    
 timeCategory: "morning"

},
















































































































































































{
  name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.18.mp3",
          timeCategory: "morning"

},











{
    name: "Brrr",
    artist: "Zoot Sims ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Zoot sims - Brrr.mp3",
          timeCategory: "morning"

},

{
    name: "Nobody Cares",
    artist: "Earl Klugh",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Earl Klugh - Nobody cares.mp3",
         timeCategory: "morning"

},





{
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
          timeCategory: "morning"

},







{
    name: "Mad About You",
    artist: "Tammy Whynet ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/Tammy Whynet - Made about you .mp3",
          timeCategory: "morning"

},
   









{
     name: "OldskoolJazz ",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
          timeCategory: "morning"

},


{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Yellow basket.mp3",
           timeCategory: "morning"

},

{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Trumpet jazz.mp3",
            timeCategory: "morning"

},






{
     name: "Jazz Icons",
    artist: "Count Basie (live) 1962",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
          timeCategory: "morning"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "morning"

},
 

{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame1.mp3",
    timeCategory: "morning"

},  














{
    name: "Strange Fruit",
    artist: "Billie Holiday ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin15 .mp3",
     timeCategory: "morning"

},



{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/sweet sue.mp3",
       timeCategory: "morning"

},
  


{
   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Trumpet jazz 3.mp3",
       timeCategory: "morning"

},
  













{

   name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/Trumpet jazz 6.mp3",
  timeCategory: "morning"

},















{

    name: "Am I Blue",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 08.mp3",
  timeCategory: "morning"

},


{
    name: "Rose Rouge",
    artist: "Sunny",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
},


 



{  
    name: "Schoolboy Pie",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin13 .mp3",
  timeCategory: "morning"

},
   



{  
    name: "See Me Laughing",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin12 .mp3",
  timeCategory: "morning"

},
 
 

 









 


 {
    name: "Our Love",
    artist: "Louis Armstrong ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Louis Armstrong - Our Love.mp3",
  timeCategory: "morning"

},

 

  {
    name: "Boo Boo",
    artist: "Ella Fitzgerald ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Ella Fitzgerald - Boo boo.mp3",
  timeCategory: "morning"

},


  
 {
    name: "Tonight On Sunny!",
    artist: "Sunny - In A Silent Way ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
  timeCategory: "morning"

},











{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
         volumeBoost:0.30,
timeCategory: "morning"

},













{
    name: "Misty Live (1964)",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - Misty Live (1964).mp3",
       timeCategory: "morning"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
         volumeBoost:0.30,
  timeCategory: "morning"

},





{
    name: "A Long Walk ",
    artist: "Jill Scott  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jill Scott A Long Walk.mp3",
    timeCategory: "morning",
volumeBoost: 2.00
},

 



//afternoon




{
     name: "Believe In Magic  ",
    artist: "Jessie J",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jessie J - Believe In Magic.mp3",
    timeCategory: "afternoon",
year: 2025
},




{
    name: "You Can't Change That",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -You can t change that.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


  
{
    name: "Jimmy Bo Horne",
    artist: "Spank 69",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Spank 69.mp3",
        timeCategory: "afternoon",
    quickFade: true,
     isLoud: true,          
  loudnessValue: 0.60, 
 playcount: 0
},


{
    name: "Volume 6",
    artist: "Lounge Beats",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Lounge Beats01.mp3",
    timeCategory: "afternoon"
  },

{
     name: "Broadcast Amsterdam",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
timeCategory: "afternoon"

},


{
    name: "Volume 6",
    artist: "Lounge Beats",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Lounge Beats02.mp3",
    timeCategory: "afternoon"
  },


{
    name: "Volume 6",
    artist: "Lounge Beats",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Lounge Beats03.mp3",
    timeCategory: "afternoon"
  },



{
    name: "Volume 6",
    artist: "Lounge Beats",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Lounge Beats04.mp3",
    timeCategory: "afternoon"
  },



{
    name: "Volume 6",
    artist: "Lounge Beats",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Lounge Beats05.mp3",
    timeCategory: "afternoon"
  },



{
    name: "Volume 6",
    artist: "Lounge Beats",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Lounge Beats06.mp3",
    timeCategory: "afternoon"
  },


{
    name: "Que Bonito",
    artist: "Cafe Del Mar, Jose Padilla  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
    timeCategory: "afternoon"

},

{
    name: "   What Cha Gonna Do For Me ",
    artist: " Chaka Khan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Chaka Kahn - What Cha Gonna Do For Me.mp3",
       timeCategory: "afternoon"

},


{
    name: "   Sing sing sing ",
    artist: " Benny Goodman",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Benny Goodman - Sing sing sing.mp3",
       timeCategory: "afternoon"

},


{
    name: "   Inside Out ",
    artist: "Odyssey",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Odyssey - Inside Out.mp3",
  timeCategory: "afternoon",
     quickFade: true,
  volumeBoost: 0.45,
      eq: { bass: 0, mid: 1, treble: +1 } ,
playcount: 0

},

{
    name: "  Keep On Dancin' ",
    artist: "Garys Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Garys Gang - Keep on dancin'.mp3",
      timeCategory: "afternoon",
volumeBoost: 1.0,
  year: 1979
},

{
    name: "   What You Waiting For (maxi) ",
    artist: "Stargard ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Stargard - What You Waiting For (maxi).mp3",
  timeCategory: "afternoon",
     quickFade: true,
  volumeBoost: 0.60,
    playcount: 0

},


{
     name: "Broadcast Amsterdam",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
timeCategory: "afternoon"

},


{
    name: " Ti Sento (maxi single)",
    artist: "Matia Bazar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Matia Bazar - Ti Sento (maxi single).mp3",
         timeCategory: "afternoon"
}, 

{
    name: " Last Night A DJ (maxi)",
    artist: "InDeep ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/InDeep - Last Night A DJ (maxi).mp3",
  timeCategory: "afternoon",
     quickFade: true,
  volumeBoost: 0.55,
    playcount: 0

},

{
    name: " Yah Mo B There",
    artist: "James Ingram  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/James Ingram - Yah Mo B There.mp3",
  timeCategory: "afternoon",
       year: 1983,
quickFade: true,
  volumeBoost: 0.55,
   eq: { bass: 2, mid: 2, treble: +1 } 
 


},


 




















   

























{
     name: "La Vie En Rose ",
    artist: "Grace Jones",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Grace Jones - La Vie En Rose.mp3",
  timeCategory: "afternoon",
  eq: { bass: 2, mid: 2, treble: +1 } ,
    quickFade: true,
    volumeBoost: 1.45
},





{
     name: "  Souvenirs",
    artist: "Voyage ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Voyage - Souvenirs.mp3",
   timeCategory: "afternoon",
  volumeBoost: 0.75
},








{
     name: "Slave To The Rhythm ",
    artist: "Grace Jones (1985)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/GRACE JONES. Slave to the rhythm. 1985..mp3",
 timeCategory: "afternoon",
  volumeBoost: 2.75
},










{
    name: "Golden",
    artist: "Jill Scott  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jill Scott  Golden.mp3",
   timeCategory: "afternoon"

},































































































































































{
    name: "Welcome todays program!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
   timeCategory: "afternoon"

},





































{
    name: "  You Lost Me Forever (new)",
    artist: "Morgan Luna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Morgan Luna - You Lost Me Forever (new).mp3",
   timeCategory: "afternoon"
},











































































































































































































{
     name: "  Machine Gun (1974)",
    artist: "Commodores ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Commodores - Machine gun.mp3",
        timeCategory: "afternoon"

}, 

{
    name: " All In Mix",
    artist: "KC Sunshine Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/KC - All In Mix.mp3",
year: 2023,
    timeCategory: " afternoon"
},


{
    name: " Home Fires Burnin'",
    artist: "Millie Jackson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnyjazzradio/muziek/muziek04/Millie Jackson - Keep The Home Fires Burnin'.mp3",
    timeCategory: "afternoon",
   volumeBoost: 0.25

},








{
    name: " Riptide ",
    artist: "Vance Joy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Vance Joy - Riptide vlboost.mp3",
year: 2023,
    timeCategory: " afternoon"
}, 













 



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
         timeCategory: "afternoon"

}, 



{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sunny ship/starten met Sunny.mp3",
 timeCategory: "afternoon"

},


















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj1.mp3",
            volumeBoost:0.30,
 timeCategory: "afternoon"

},












{
    name: " Billie Jean (1982)",
    artist: "Michael Jackson   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Jackson - Billy Jean (1982).mp3",
      timeCategory: "afternoon",
     eq: { bass: 2, mid: 2, treble: +2 } ,
volumeBoost: 0.45

},








{
    name: "Best Of",
    artist: "Sunny  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
        timeCategory: "afternoon"

},






{
    name: "One Day In Your Life",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Michael Jackson - One day in your life.mp3",
     timeCategory: "afternoon"
},




{
    name: "   Woman Of The Ghetto (1969) ",
    artist: "Marlena Shaw ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Marlena Shaw - Woman Of The Ghetto.mp3",
       timeCategory: "afternoon"

},









{
    name: "   Sunny Disco ",
    artist: "Discomix 70",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Discomix 70.mp3",
        timeCategory: "afternoon"

},



{
    name: "   Sunny Disco ",
    artist: "Discomix 70",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Discomix 70 2.mp3",
       timeCategory: "afternoon"

},
















  




 














{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
       timeCategory: "afternoon"

},

   
  {
    name: "Baubles, Bangles And Beads (live 1964)",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - Baubles, Bangles And Beads (live 1964).mp3",
      timeCategory: "afternoon"

},



{
    name: " Honeysuckle Rose (live 1964)",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - Honeysuckle Rose - ( live 1964).mp3",
      timeCategory: "afternoon"

},















{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 
 timeCategory: "afternoon"

},



{
     name: " Stop To Love",
    artist: "Luther Vandross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Luther Vandross - Stop To Love.mp3",
         timeCategory: "afternoon"

},











{
    name: "Still In The Groove",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker Junior - Still in the groove.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.75,
      eq: { bass: 2, mid: 2, treble: +1 } ,
playcount: 0
},




{
    name: "A Woman Needs Love",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - A woman needs love.mp3",
        timeCategory: "afternoon",
 volumeBoost: 2.5
},






{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "afternoon"
},









{
    name: "In The Dark",
    artist: "Purple Disco Machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Purple disco machine - in the Dark.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.35,
    playcount: 0
},
















{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sunny ship/starten met Sunny.mp3",
       timeCategory: "afternoon"

},









{
     name: " Manhattan Skyline",
    artist: "Orchestra 88 ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Orchestra 88- Manhattan skyline.mp3",
       timeCategory: "afternoon"

},












{
     name: " Human ",
    artist: " Human League ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Human - Human League.mp3",
       timeCategory: "afternoon"

},




{  
    name: "You Rock My World",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Michael Jackson - You rock my world.mp3",
       timeCategory: "afternoon"

},



 {
    name: " Let's Wait A While",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Janet Jackson - Let's wait a while.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    playcount: 0
},




{
    name: "Real Groove",
    artist: "Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kylie Minogue -Real Groove.mp3",
  
playcount: 0,

    timeCategory: "afternoon"
},
{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes3.mp3",
        timeCategory: "afternoon"
},

{
    name: "A Long Walk ",
    artist: "Jill Scott  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jill Scott A Long Walk.mp3",
playcount: 0,
volumeBoost: 2.00,
    timeCategory: "afternoon"
},

{
    name: " Love holds No limit",
    artist: "Full Flava  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Full Flava - Love holds no limit.mp3",
playcount: 0,
volumeboost: 0.10,
    timeCategory: "afternoon"
},

{
    name: "  Thriller ",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Jackson Thriller.mp3",
    playcount: 0,
timeCategory: "afternoon",
  volumeBoost: 0.40
},

{
    name: "   Automatic",
    artist: "Pointer Sisters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Pointer Sisters - Automatic.mp3",
   timeCategory: "afternoon",
    playcount: 0,
volumeBoost: 0.30

},

{
    name: "  Jump (for my love)",
    artist: "Pointer Sisters  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Pointer Sisters - Jump (for my love).mp3",
     eq: { bass: 1, mid: 1, treble: +1 } ,

playcount: 0,
timeCategory: "afternoon",
  volumeBoost: 0.25

},

{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes2.mp3",
        timeCategory: "afternoon"
},



{
    name: "  You and I (1979)",
    artist: "Delegation   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Delegation - You and I.mp3",
    timeCategory: "afternoon"


},




{
    name: "Dolce Vita (12inch)",
    artist: "Ryan Paris",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Ryan Paris - Dolce Vita.mp3",
   playcount: 0,
timeCategory: "afternoon",
  eq: { bass: 0, mid: 1, treble: 0 } ,
volumeBoost: 0.20
},

{
    name: " Crazy In Love (2003)",
    artist: "Beyonce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/oldies07/Beyonce - Crazy In Love.mp3",
  playcount: 0,
timeCategory: "afternoon",
  volumeBoost: 0.45


},


{
    name: "Return Of The Mack (12inch) ",
    artist: "Mark Morrison",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mark Morrison - Return of the mack.mp3",
        playcount: 0,
timeCategory: "afternoon",
  volumeBoost: 0.10


},

{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "afternoon"
},




{
    name: "It's Your Night",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - It's your night.mp3",
        timeCategory: "afternoon",
    quickFade: true,
      eq: { bass: 2, mid: 2, treble: +1 } ,
    volumeBoost: 1.5
},














{
    name: "Love Come Down (classic)",
    artist: "Evelyn King ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Evelyn King - Love come down.mp3",
     timeCategory: "afternoon",
    quickFade: true,
   playcount: 0,
   volumeBoost: 0.35
},


{
    name: "Promised Land (12inch)",
    artist: "Joe Smooth",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Joe Smooth - Promised Land.mp3",
       timeCategory: "afternoon"


},

{
    name: "Love Foolosophy",
    artist: "Jamiroquaii",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Jamiroquaii - Love Foolosophy.mp3",
    quickFade: true,
   playcount: 0,
   volumeBoost: 0.35
},
{
    name: "Enjoy The Silence (1989)",
    artist: "Depeche Mode ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Depeche Mode - Enjoy The Silence.mp3",
    timeCategory: "afternoon",
    quickFade: true,
  
    playcount: 0
},


{
     name: "   Natural Thing  ",
    artist: "Innocence ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Innocence - Natural Thing.mp3",
      timeCategory: "afternoon"


},

{
    name: "Little L",
    artist: "Jamiroquaii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Jamiroquaii - Little L.mp3",
      timeCategory: "afternoon"


},
{
    name: " Just An Illusion (12inch)",
    artist: "Imagination ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Imagination - Just an Illusion 1982.mp3",
  volumeBoost: 0.10,
      timeCategory: "afternoon"

},

{
    name: "Money's Too Tight (12inch)",
    artist: "Simply Red",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Simply Red - Money's too tight (to mention).mp3",
      timeCategory: "afternoon",
volumeBoost: 0.45,
playcount: 0
},


{
    name: " Betcha Would'nt Hurt Me",
    artist: "Donna Gardier  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Donna Gardier - Betcha would 'nt hurt me.mp3",
     playcount: 0,
timeCategory: "afternoon",
  volumeBoost: 0.05

},

{
    name: "Honey I'm Rich",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -Honey I'm rich.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


{
    name: "Jack & Jill",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - Jack & Jill.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},






{
    name: " Won't Forget You",
    artist: "Shouse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Shouse - won't forget you.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
         volumeBoost:0.30,
   timeCategory: "afternoon"

},




{
    name: "  Ain't Nobody ",
    artist: " Chaka Khan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Ain't Nobody - Chaka Khan.mp3",
       timeCategory: "afternoon"

}, 









{
    name: "Indra",
    artist: "Thievery Corporation ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/lounge/Thievery Corporation - Indra.mp3",
         timeCategory: "afternoon"

}, 













{
     name: "Starlette (instrumental)",
    artist: "BB & Q Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/BB & Q Band - Starlette (instrumental).mp3",
         timeCategory: "afternoon",
  eq: { bass: 0, mid: 0, treble: +1 } ,
    volumeBoost: 0.45
},






{
     name: "  Orchestra 88",
    artist: "The Love Boat Theme ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The love boat theme.mp3",
        timeCategory: "afternoon"

}, 




{
     name: "Givin' Up Givin' In",
    artist: "Three Degrees ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Three Degrees - Givin' up givin 'in.mp3",
    timeCategory: "afternoon",
    volumeBoost: 0.20,
    playcount: 0
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
          volumeBoost:0.30,
  timeCategory: "afternoon"

}, 
















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
           volumeBoost:0.30,
 timeCategory: "afternoon"

}, 








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
           volumeBoost:0.30,
 timeCategory: "afternoon"

}, 


{
     name: "Boogie s In My Soul ",
    artist: "Chaka Kahn",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/Chaka Kahn - Boogie s In My Soul (new).mp3",
  timeCategory: "afternoon"

},


{
    name: "Dancin' (single) ",
    artist: " Crown Heights Affair ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Crown Heights Affair - Dancin' (single).mp3",
    timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},


{
    name: "   Fallin'",
    artist: "Alicia Keys ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Alicia Keys - Fallin'.mp3",
       timeCategory: "afternoon"

},


{
     name: "  The Deep ",
    artist: "Donna Summer ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Donna Summer The Deep.mp3",
    timeCategory: "afternoon"
},
{
    name: "   A Woman's Worth",
    artist: "Alicia Keys ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Alicia Keys - A Woman's Worth.mp3",
       timeCategory: "afternoon"

},

{
    name: " If I Ain't Got You",
    artist: "Alicia Keys ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Alicia Keys - If I Ain't Got You.mp3",
       timeCategory: "afternoon"

},






{
     name: "Do It ",
    artist: "B T Express (1974) ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/B T Express - Do It(Till You're  Satisfied).mp3",
       timeCategory: "afternoon",

     quickFade: true

},







{
    name: "Now They Call It Swing",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.24.mp3",
       timeCategory: "afternoon"

},






















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
       timeCategory: "afternoon"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Best of8.mp3",
        timeCategory: "afternoon"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
        timeCategory: "afternoon"

},


{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
       timeCategory: "afternoon"

},












{
    name: "Tender Lips",
    artist: "Billy Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.12.mp3",
     timeCategory: "afternoon"

},
  




{

    name: "Georgia",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas17.mp3",
       timeCategory: "afternoon"

},





{

    name: "Willow Tree (1936)",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/jazz divas 04.mp3",
      timeCategory: "afternoon"

},






{
    name: "Sweet Lucy",
    artist: "Raoul de Souza ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Raoul de Souza - Sweet Lucy.mp3",
timeCategory: "afternoon",
volumeBoost: 0.30
},













{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
      volumeBoost:0.30,
timeCategory: "afternoon"

},






 







{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
        timeCategory: "afternoon"

},





{
     name: "Fantasy (maxi)",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/EWF Fantasy.mp3",
    timeCategory: "afternoon"
},










{
    name: " Happiness just (1983) ",
    artist: " Cuba Cooding ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cuba Cooding - Happiness just (1983).mp3",
       timeCategory: "afternoon",
  year: 1983
},





{
    name: "Magic",
    artist: "Dinah Washington ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Dinah Washington - Magic.mp3",
 timeCategory: "afternoon"

},








    {
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
   timeCategory: "afternoon"

},






   
{

    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/jazz divas 02.mp3",
 timeCategory: "afternoon"

},








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
  


 timeCategory: "afternoon"

},   



{
    name: " Un-break my heart",
    artist: "Toni Braxton",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Toni Braxton - Un-break my heartlos.mp3",

    timeCategory: "afternoon"
}, 





{
     name: "   Glide",
    artist: "Pleasure ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Pleasure - Glide.mp3",
         timeCategory: "afternoon"

}, 




{
    name: "Glow Of Love",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Change - Glow Of Love.mp3",
        timeCategory: "afternoon",
      quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},








{
     name: "  Fallin' In Love ",
    artist: "Surface ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Surface - Fallin'in love.mp3",
       timeCategory: "afternoon"

}, 












{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
         volumeBoost:0.30, 
timeCategory: "afternoon"

},






{
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


 timeCategory: "afternoon"

},






{
    name: "  You Lost Me Forever (new)",
    artist: "Morgan Luna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Morgan Luna - You Lost Me Forever (new).mp3",
   timeCategory: "afternoon"
},
























{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         volumeBoost:0.30,
timeCategory: "afternoon"

},
  



{
     name: "   Rise",
    artist: "Herb Alpert ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Herb Alpert - Rise.mp3",
    timeCategory: "afternoon",
volumeBoost: 1.6
},


{
     name: " Don t You Want Me",
    artist: "Human League  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Human League - Don t You Want Me.mp3",
    timeCategory: "afternoon"
},







{
    name: "  Come Back To Me (new) ",
    artist: "Jungle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jungle - Come Back To Me.mp3",
          volumeBoost:0.30,  
timeCategory: "afternoon",
year:2026

},

























{
    name: " Sweet Baby",
    artist: "Macy Gray  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/Macy Gray Sweet Baby.mp3",
      timeCategory: "afternoon"

},





















{
    name: "Silent Way ",
    artist: " Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/silent way 01.mp3",
       timeCategory: "afternoon"

},





{
    name: "Silent Way ",
    artist: " Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/silent way 03.mp3",
       timeCategory: "afternoon"

},


{
    name: "Silent Way ",
    artist: " Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/silent way 04.mp3",
       timeCategory: "afternoon"

},



{
    name: "Silent Way ",
    artist: " Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/silent way 02.mp3",
       timeCategory: "afternoon"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
       timeCategory: "afternoon"

},












{
    name: "  Fall In Love With Me (1982) ",
   artist: " Earth Wind & Fire ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/EARTH WIND & FIRE - Fall In Love With Me (1982).mp3",
    timeCategory: "afternoon",
    volumeBoost: 0.55,
    playcount: 0
},




{
    name: "Too Hot (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
      timeCategory: "afternoon"

},








{
    name: "Midway ",
    artist: "Brenda Lee  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Brenda Lee - Midway.mp3",
        timeCategory: "afternoon"

},


{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame1.mp3",
    timeCategory: "afternoon"

},  





















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
 
 timeCategory: "afternoon"

},




{
     name: "Tell Me What We're Gonna Do Now",
    artist: "Joss Stone",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Tell Me What We're Gonna Do Now.mp3",
         timeCategory: "afternoon"

},


{
     name: "Celebration",
    artist: "Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & Gang - Celebration.mp3",
    timeCategory: "afternoon",
     quickFade: true,
 year:1980,
 volumeBoost: 3.00
},


{
     name: "Straight Ahead",
    artist: "Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & The Gang - Straight Ahead.mp3",
    timeCategory: "afternoon",
     year:1983
},





{
     name: "   Paradise Mix ",
    artist: "Sueno Latino ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Sueno Latino - Paradise Mix.mp3",
    timeCategory: "afternoon"
},










{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
       volumeBoost:0.30,
timeCategory: "afternoon"

},






{
    name: "Que Bonito",
    artist: "Cafe Del Mar, Jose Padilla  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
    timeCategory: "afternoon"

},

{
     name: " People Gotta Move",
    artist: "Gino Vanelli ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Gino Vanelli - People gotta move.mp3",
    timeCategory: "afternoon",
    year: 1974,

    quickFade: true,
    volumeBoost: 0.45
},


{
    name: "Fall",
    artist: "Full Flava",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Full Flava - Fall.mp3",
      timeCategory: "afternoon"

},



{

    name: " Centrifugal Force",
    artist: "John Klemmer ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://soulfullforever.netlify.app/John Klemmer - Centrifugal Force - 1972.mp3",
    timeCategory: "afternoon"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
      timeCategory: "afternoon"

},


 {
     name: "  Nights Over Egypt",
    artist: "Jones Girls ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Jones Girls - Nights Over Egypt.mp3",
     timeCategory: "afternoon"

},





{
     name: " Got My Mind Made Up (1978)",
    artist: "Instant Funk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Instant Funk Got My Mind Made Up (1978).mp3",
    timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.40,
    playcount: 0
},



{
     name: "  Lady Sun",
    artist: "Earth Wind & Fire",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Earth, Wind & Fire - Lady Sun.mp3",
         timeCategory: "afternoon",
 eq: { bass: 1, mid: 1, treble: +1 } ,
},





{
     name: " Best Love",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Rose Royce - Best Love (single).mp3",
         timeCategory: "afternoon",
   eq: { bass: +1, mid: 2, treble: +2 } ,
playcount: 0,
volumeBoost: 0.40
},








{
     name: " Try It Out",
    artist: "Gino Soccio ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Gino Soccio - Try It Out (maxi).mp3",
    timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.80,
    playcount: 0
},





















































































































{
     name: " Pipeline ",
    artist: "Bruce Johnston",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Bruce Johnston- Pipeline.mp3",
       timeCategory: "afternoon"

},

















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  
 timeCategory: "afternoon"

},





{

    name: "Blue Skies (1927)",
    artist: "Josephine Baker  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/Josephine Baker - Blue Skies (1927).mp3",
 timeCategory: "afternoon"

},






{

    name: "Body & Soul",
    artist: "Frank Sinatra",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/The very best of jazz18.mp3",
timeCategory: "afternoon"

},




{
     name: "Boogie Oogie (maxi)",
    artist: "A Taste Of Honey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/A Taste Of Honey - Boogie Oogie strictl.mp3",
 
 timeCategory: "afternoon"

},




{
     name: " Get Down Tonight",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Get Down Tonight strictly.mp3",
 
 timeCategory: "afternoon"



},



{
     name: "  Shake Your Booty",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Shake Your Booty strictly.mp3",
 
 timeCategory: "afternoon"



},





{
     name: " Disco Inferno",
    artist: "The Trammps  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/The Trammps - Disco Inferno.mp3",
 
timeCategory: "afternoon"


},



{

    name: "Cheeck To Cheeck",
    artist: "Ella & Louis",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of jazz11.mp3",
  timeCategory: "afternoon"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


timeCategory: "afternoon"

},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame1.mp3",
  


timeCategory: "afternoon"

},    





{
    name: "OldskoolJazz",
    artist: "Best of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.8.mp3",
 timeCategory: "afternoon"

},


{
    name: " Lessons In Love",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Lessons In Love (maxi).mp3",
    timeCategory: "afternoon"

},



{
    name: " Something About You",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Something About You.mp3",
    timeCategory: "afternoon",
volumeBoost: 1.3
},


{
    name: " Starchild (maxi)",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Starchild (maxi).mp3",
    timeCategory: "afternoon",
volumeBoost: 1.0
},


{
    name: "OldskoolJazz",
    artist: "Best of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.9.mp3",
 timeCategory: "afternoon"

},



{

    name: "Summertime",
    artist: "Sunny",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 14.mp3",
  timeCategory: "afternoon"

},




{
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


 timeCategory: "afternoon"

},










{
     name: " More More More ",
    artist: "Andrea True ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Andrea True Connection - More More More.mp3",
     quickFade: true,
    volumeBoost: 0.45,
    year: 1976,
 timeCategory: "afternoon"
},












































































{

    name: "Rocking Chair",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas12.mp3",
 timeCategory: "afternoon"

},
  



{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
 timeCategory: "afternoon"

},



{
    name: "   Un-break My Heart",
    artist: " Toni Braxton ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Toni Braxton - Un-break my heart.mp3",
    
timeCategory: "afternoon"

},




 {
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
  


timeCategory: "afternoon"

},   


 








{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin9 .mp3",
  timeCategory: "afternoon"

},




{
    name: " You Are My Melody  ",
    artist: "Change  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Change - You Are My Melody.mp3",
    timeCategory: "afternoon",
     year: 1984,
quickFade: true,
    volumeBoost: 0.55,
    eq: { bass: 1, mid: 2, treble: +1 } 

},










 



 




{

    name: "M. Dupont",
    artist: "The Dining Rooms ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/lounge/The Dining Rooms - M. Dupont.mp3",
 timeCategory: "afternoon"

},
 








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
       volumeBoost:0.30,
timeCategory: "afternoon"

},



{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Nina Simone birds.mp3",
 
timeCategory: "afternoon"

},

































{
    name: "OldskoolJazz",
    artist: "Best of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 7.mp3",
 timeCategory: "afternoon"

},

{
    name: "OldskoolJazz",
    artist: "Best of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.19.mp3",
  timeCategory: "afternoon"

},







{
    name: " Get It Out Your System",
    artist: "Millie Jackson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/Millie - Jackson - Get It Out Your System.mp3",
   timeCategory: "afternoon"

},





{

    name: "I Cry For You",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 18.mp3",
  timeCategory: "afternoon"

},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
  timeCategory: "afternoon"

},







{
    name: "Tammy Whynet ",
    artist: "You Love Me",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/Tammy Whynet - You love me.mp3",
 timeCategory: "afternoon"

},








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
         volumeBoost:0.30,
timeCategory: "afternoon"
  },



{
    name: "Volume 1",
    artist: "Hotel del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Hotel del Mar01.mp3",
    timeCategory: "afternoon",
  eq: { bass: 1, mid: 1, treble: 0 } ,
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},




{
    name: "Volume 1",
    artist: "Hotel del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Hotel del Mar02.mp3",
      timeCategory: "afternoon",
   eq: { bass: 1, mid: 1, treble: 0 } ,
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},




{
    name: "Volume 1",
    artist: "Hotel del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Hotel del Mar03.mp3",
    timeCategory: "afternoon",
   eq: { bass: 1, mid: 1, treble: 0 } ,
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},



{
    name: "Volume 1",
    artist: "Hotel del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Hotel del Mar04.mp3",
    timeCategory: "afternoon",
   eq: { bass: 1, mid: 1, treble: 0 } ,
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},




{
    name: "Volume 1",
    artist: "Hotel del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Hotel del Mar05.mp3",
   timeCategory: "afternoon",
   eq: { bass: 1, mid: 1, treble: 0 } ,
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},


{
    name: "Volume 1",
    artist: "Hotel del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hoteldel.netlify.app/Hotel del Mar06.mp3",
   timeCategory: "afternoon",
   eq: { bass: 1, mid: 1, treble: 0 } ,
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},








{
    name: "Tonight On Sunny!",
    artist: "Miles Sunny - In A Silent Way ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
       timeCategory: "afternoon"

},


{
    name: "Dr Beat (12inch)",
    artist: "Miami Sound Machine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Miami Sound Machine - Dr Beat.mp3",
       timeCategory: "afternoon"

},







{
    name: "20 Dollars",
    artist: "Angie Stone",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Angie Stone  20 dollars.mp3",
       timeCategory: "afternoon"

},






{
    name: "  Sexy (1975)",
    artist: "MFSB    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Sexy (12inch).mp3",
       timeCategory: "afternoon",
volumeBoost: 0.40
},


















{
    name: "Popcorn ", 
    artist: "Popcorn Makers (1969) ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Popcorn - Popcorn Makers.mp3",
       timeCategory: "afternoon"

},





















{
    name: "Rose Rouge",
    artist: "St Germain",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/lounge/St Germain - Rose Rouge.mp3",
        
isLoud: true,          
  loudnessValue: 0.70,
 timeCategory: "afternoon"

},








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1.mp3",
           volumeBoost:0.30,
   timeCategory: "afternoon"

},



 {
     name: " I Thought It Was You (maxi)",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - I Thought It Was You (maxi).mp3",
 
timeCategory: "afternoon"

},


{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
         timeCategory: "afternoon"

},



{

    name: " Fortune's Child",
    artist: "Nat Adderley ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://soulfullforever.netlify.app/Nat Adderley - Fortune's Child - 1979.mp3",
         timeCategory: "afternoon"

},




   {
    name: "OldskoolJazz",
    artist: "Sunny",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
          timeCategory: "afternoon"

},






{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
          timeCategory: "afternoon"

},

{
    name: "Fever ",
    artist: "Peggy Lee",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Peggy Lee - Fever.mp3",
        timeCategory: "afternoon"

},


{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles//smooth jazz jingle.mp3",
     timeCategory: "afternoon"

},




{
    name: "Foolish Heart",
    artist: "Brenda Lee ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Brenda Lee - Foolish heart.mp3",
   timeCategory: "afternoon"

},




{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 2.mp3",
          timeCategory: "afternoon"

},


{
    name: "OldskoolJazz",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Best of classicJazz singin5 .mp3",
           timeCategory: "afternoon"

},

 






{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
    timeCategory: "afternoon"

},  


{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
          timeCategory: "afternoon"

},
 




{
   name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.13.mp3",
    timeCategory: "afternoon"

},


{
    name: "OldskoolJazz",
    artist: "Best Of",
   image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Billy Holiday & Lester Young vol.14.mp3",
    timeCategory: "afternoon"

},









{
    name: " Bewitched (1956)",
    artist: "Ella Fitzgerald ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/Ella Fitzgerald - Bewitched (1956).mp3",
        timeCategory: "afternoon"

},





















{
    name: "In A Sentimental Mood (1961) Live",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - In A Sentimental Mood (1961) Live (1964).mp3",
         timeCategory: "afternoon"

},

















{
    name: " Come Into My Life (1987)",
    artist: "Joyce Sims ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Joyce Sims - Come Into My Life.mp3",
 timeCategory: "afternoon",
volumeBoost: 0.20
},





{
    name: "My Mama Don't Told Me",
    artist: "Dinah Washington  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek02/Dinah Washington - My mama don't told me.mp3",
       timeCategory: "afternoon"

},






{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovely Day.mp3",
       timeCategory: "afternoon"

  
},









{
     name: "  Happy",
    artist: " Pharell Williams",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Pharell Williams - Happy.mp3",
           timeCategory: "afternoon"
},



{
     name: " Hot In Herre",
    artist: " Nelly  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nelly - Hot In Herre.mp3",
           timeCategory: "afternoon"
},




{
     name: "   Walking Sunshine",
    artist: " Central Line",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Central Line - Walking Sunshine.mp3",
    timeCategory: "afternoon",
volumeBoost: 1.0,
year: 1981

},









{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
        volumeBoost:0.30,
timeCategory: "afternoon"

},





{
    name: "Welcome!",
    artist: "Play Sunny JazzRadio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
  timeCategory: "afternoon"

},

  
 










  






{
    name: "Que Bonito",
    artist: "Cafe Del Mar, Jose Padilla  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
    timeCategory: "afternoon"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         volumeBoost:0.30,
timeCategory: "afternoon"

},

{
    name: "Rick Astley ",
    artist: " Never Gonna Give",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rick Astley - Never Gonna Give.mp3",
        timeCategory: "afternoon",
    quickFade: true
 
},





{
    name: " Get On Up (maxi) ",
    artist: " Jazzy Dee",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Jazzy Dee - Get On Up (maxi).mp3",
        timeCategory: "afternoon",
    quickFade: true
 
},




















































































































//evening



{
    name: "Darlin' Think About You",
    artist: "Delegation ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Darlin' Think About You.mp3",
  timeCategory: "evening"
}, 



{

    name: " Fly Over The Horizon",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Fly over the horizon.mp3",
        timeCategory: "evening",
volumeBoost: 0.90
},



{
    name: " Get On Up (maxi) ",
    artist: " Jazzy Dee",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Jazzy Dee - Get On Up (maxi).mp3",
        timeCategory: "evening",
    quickFade: true
 
},



{

    name: " Orange Clouds",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Orange Clouds.mp3",
        timeCategory: "evening"

},




{

    name: " Mimosa",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth  - Mimosa.mp3",
      timeCategory: "evening"

},



{
     name: "EWF ",
    artist: "Boogie Wonderland",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/EWF - Boogie Wonderland (maxi).mp3",
    timeCategory: "evening"
},


{

    name: "Fly Over The Horizon",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Fly over the horizon.mp3",
      timeCategory: "evening",
volumeBoost: 0.90
},


{
     name: "Thriller (maxi)",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Michael Jackson - Thriller (maxi).mp3",
    timeCategory: "evening",
     year:1982
},


{
    name: "Loving You",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Loving You - Michael Jackson.mp3",
          timeCategory: "evening"

},





{
     name: "Welcome! evening program",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
 timeCategory: "evening"

},

 



{
     name: "Broadcast Amsterdam",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
timeCategory: "evening"

},



















































































































































































































{
    name: " Turn On Tune In  ",
    artist: "Freak Power ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Freak Power - Turn On Tune In Cop Out.mp3",
 timeCategory: "evening"

},















{
    name: " You Cant Hide",
    artist: "David Joseph  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://Sunnydanceoldies04.netlify.app/David Joseph - You Cant Hide (Your Love From Me).mp3",
  timeCategory: "evening"

},









{ 

    name: "  If I let You (new)",
    artist: "The Womack Sisters  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/The Womack Sisters - If I let You (new).mp3",
      timeCategory: " evening"

  
},























{
    name: " Razzmatazz",
    artist: "Quincy Jones ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Quincy Jones& Patti Austin -  Razzmatazz.mp3",
 timeCategory: "evening"

},




{
    name: "   True Colors   ",
    artist: "Jalisa Rey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jalisa Rey - True Colors.mp3",
  timeCategory: "evening"

},


{
     name: "La Vie En Rose ",
    artist: "Grace Jones",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Grace Jones - La Vie En Rose.mp3",
         timeCategory: "evening",
    eq: { bass: 2, mid: 2, treble: +1 } ,
    quickFade: true,
    volumeBoost: 1.45
 
},





{
     name: "  Souvenirs",
    artist: "Voyage ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Voyage - Souvenirs.mp3",
          timeCategory: "evening",
  volumeBoost: 0.75
},







{
    name: " Funky Sensation ",
    artist: "Gwen McCrae  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Gwen McCrae - Funky Sensation.mp3",
  timeCategory: "evening"

},

{
    name: "  Flashdance",
    artist: "Irene Cara   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Irene Cara - Flashdance.mp3",
    playcount: 0,
timeCategory: "evening",
  volumeBoost: 0.10

},

{
    name: "  Don't Look Any Further",
    artist: "Dennis Edwards        ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies07.netlify.app/Dennis Edwards - Don't Look Any Further.mp3",
    playcount: 0,
timeCategory: "evening",
isLoud: true,          
  loudnessValue: 0.50

},


{
    name: "Right Here ",
    artist: "SWV ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SWV - Right Here.mp3",
  timeCategory: "evening"

},



{
    name: " It's All The Way Live",
    artist: "Lakeside ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Lakeside - It's All The Way Live.mp3",    
  timeCategory: "evening"

},
{
    name: "No One's Gonna Love You (1984)",
    artist: "SOS Band ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - No One's Gonna Love You (1984).mp3",
    timeCategory: "evening"

},



{
    name: "Sunny (Ruud Remix)",
    artist: "Boney M  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Boney M - Sunny.mp3",
  timeCategory: "evening"

},





{
    name: "  16 Summers (new)",
    artist: "Jessie Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Jessie Ware - 16 Summers.mp3",
   timeCategory: "evening",
     quickFade: true,
   year: 2026

},













{
    name: "Stomp! (Album Version) ",
    artist: "The Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/THE BROTHERS JOHNSON - Stomp! (Album Version) HQ.mp3",
  timeCategory: "evening"

},

{
    name: "Strawberry Letter 23",
    artist: "Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Strawberry Letter 23.mp3",
         timeCategory: "evening"
},

{
    name: "Ain't We Funkin' Now",
    artist: "Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Brothers Johnson - Ain't We Funkin' Now!!2.mp3",
         timeCategory: "evening"
},





{
    name: " Me & You ",
    artist: "Tems",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Tems - Me & You.mp3",
     timeCategory: "evening"

},


{
    name: " Can You Handle It",
    artist: "Sharon Redd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Sharon Redd Can you handle it.mp3",
      quickFade: true,
volumeBoost: 1.0,
playcount: 0,
  eq: { bass: 1, mid: 3, treble: 0 } ,
timeCategory: "evening"
},



{
    name: "K-Jee",
    artist: "MFSB  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/MFSB - K-Jee.mp3",
         timeCategory: "evening",
isLoud: true,          
  loudnessValue: 0.90


},



{
    name: "Rainforest (12inch)",
    artist: "Paul Hardcastle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Paul Hardcastle - Rainforest.mp3",
        timeCategory: "evening"
},




{
    name: "Classic",
    artist: "The Knocks ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Knocks - Classic.mp3",
   timeCategory: "evening"

},

{
    name: "   You're makin' me high",
    artist: "Toni Braxton",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Toni Braxton - You're makin' me high2.mp3",

   timeCategory: "evening"
}, 

{
     name: " Yes Sir  I Can Boogie  ",
    artist: "Baccara ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Baccara - Yes Sir  I Can Boogie.mp3",
         timeCategory: "evening"

},  


{
    name: "  Watermelon Man",
    artist: " Mongo Santamaria ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Mongo Santamaria - Watermelon Man.mp3",
    timeCategory: "evening"

},




{
     name: " Funkin For Jamaica",
    artist: "Tom Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Tom Brown Funkin For Jamaica.mp3",
    timeCategory: "evening",
volumeBoost: 0.40
},






{
     name: "Lowdown",
    artist: "Boz Scaggs  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Boz Scaggs3 - Lowdown.mp3",
        timeCategory: "evening"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
       volumeBoost:0.30,
timeCategory: "evening"


},













{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj1.mp3",
         volumeBoost:0.30,
timeCategory: "evening"

}, 






{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
         timeCategory: "evening"

}, 





{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
         timeCategory: "evening"

}, 

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/return classics.mp3",
       timeCategory: "evening"

}, 







{
     name: " Instant Replay",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Dan Hartman - Instant replay.mp3",
        timeCategory: "evening",
     quickFade: true,
    volumeBoost:2.00

},




{
    name: " Birdland (1979) ",
    artist: "Manhattan Transfer ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Manhattan Transfer - Birdland (1979).mp3",
       timeCategory: "evening"

},


{
    name: " Bewitched (1956) ",
    artist: "Ella Fitzgerald  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Ella Fitzgerald - Bewitched (1956).mp3",
       timeCategory: "evening"

},

{
    name: "   True Colors   ",
    artist: "Jalisa Rey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jalisa Rey - True Colors.mp3",
       timeCategory: "evening"

},







{
    name: "In The Dark",
    artist: "Purple Disco Machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Purple disco machine - in the Dark.mp3",
          timeCategory: "evening"

},






{

    name: " Fortune's Child",
    artist: "Nat Adderley ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://soulfullforever.netlify.app/Nat Adderley - Fortune's Child - 1979.mp3",
        timeCategory: "evening"

},







{
     name: "   Glide",
    artist: "Pleasure ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Pleasure - Glide.mp3",
        timeCategory: "evening"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1best.mp3",
       volumeBoost:0.30,
timeCategory: "evening"

},


{
     name: " Manhattan Skyline",
    artist: "Orchestra 88 ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Orchestra 88- Manhattan skyline.mp3",
        timeCategory: "evening"

},

{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 04.mp3",
   timeCategory: "evening",
volumeBoost: 1.0
},


{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 02.mp3",
   timeCategory: "evening",
volumeBoost: 1.0
},



{
     name: "  Let's Go Together",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Change - Let's go together.mp3",
         timeCategory: "evening"

},


{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 01.mp3",
   timeCategory: "evening",
volumeBoost: 1.0
},





{
    name: " Rockit",
    artist: "Herbie Hancock  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Herbie Hancock - Rockit.mp3",
   timeCategory: "evening"
},



{
    name: " Don't Call  Me Baby ",
    artist: "Madison Avenue  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Madison Avenue - Don't Call  Me Baby.mp3",
   timeCategory: "evening"
},





















{
    name: "  Jazz Carnaval",
    artist: "Azymuth ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Azymuth - Jazz carnaval.mp3",
  timeCategory: "evening",
volumeBoost: 0.40



},








{
     name: "   I Wanna Be Your Man",
    artist: "Roger ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Roger - I wanna be your man.mp3",
  timeCategory: "evening",
 playcount: 0,        // start at zero
    volumeBoost: 0.5     // target volume
},



{
    name: "   Mellow Mellow Right On ",
    artist: "Lowrell",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lowrell - Mellow Mellow Right On.mp3",
  timeCategory: "evening",
   quickfade:true
},

{
     name: "Do It ",
    artist: "B T Express (1974) ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/B T Express - Do It(Till You're  Satisfied).mp3",
       timeCategory: "evening",
     quickFade: true

},



{
    name: " Get Lucky",
    artist: " Daft Punk",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Daft Punk - Get Lucky2.mp3",
    timeCategory: "evening",
quickFade: true,
    volumeBoost: 0.45,
    playcount: 0

},





{
     name: "Broadcast Amsterdam",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
timeCategory: "evening"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
        volumeBoost:0.30,
timeCategory: "evening"

},


 




{
    name: "Best Of My Love",
    artist: "T-Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/T-Connection - Best of my Love.mp3",
         timeCategory: "evening"

}, 











{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  timeCategory: "evening"

},






{
    name: "  You Gotta Be",
    artist: "Des'ree ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Des'ree - You gotta be.mp3",
 timeCategory: "evening"

},


{
    name: "This Is It",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Michael Jackson - This is it.mp3",
  


 timeCategory: "evening"

},










{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "evening"
},








{
    name: " 2nite",
    artist: "Carol Riddick ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/lounge/Carol Riddick - 2nite.mp3",
         timeCategory: "evening"

},

{
     name: " Starlette (1981)",
    artist: "B B & Q Band   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/B B & Q Band - Starlette (extended version).mp3",
         timeCategory: "evening",
  eq: { bass: 0, mid: 0, treble: +1 } ,
    volumeBoost: 0.45
},



{
     name: "  Still In Love",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Rose Royce Still in love.mp3",
    timeCategory: "evening",
  playcount: 0,
  eq: { bass: +2, mid: 2, treble: +2 } ,
volumeBoost: 0.40
},

{
    name: " About them time",
    artist: "Lizzo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Lizzo - About them time.mp3",
  timeCategory: "evening"

},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         volumeBoost:0.30,
timeCategory: "evening"

},

{
    name: " Miracles (12inch)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://Sunnydanceoldies04.netlify.app/Change - Miracles.mp3",
  timeCategory: "evening"

},


{
    name: " What Is Love ",
    artist: "Haddaway ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Haddaway - What Is Love.mp3",
    timeCategory: "evening",
    volumeBoost: 0.20,
    playcount: 0
},



{
  name: "Make It Right",
  artist: "Donna Odain",
  image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
  path: "https://sunny-dancemusic03.netlify.app/Donna Odain - Make it right.mp3",
  trackDuration: "4:27",
  timeCategory: "evening"
},




{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes2.mp3",
        timeCategory: "evening"
},



{
     name: "    Number One",
    artist: "Patrice Rushen",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Patrice Rushen - Number one.mp3",
  timeCategory: "evening"

},




{
     name: " The Greatest Dancer",
    artist: "Sisters Sledge ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Sisters Sledge - He's The Greatest Dancer (12inch).mp3",
  timeCategory: "evening"

},



{
    name: "Super Duper Love",
    artist: "Joss Stone",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Joss Stone - Super Duper Love.mp3",
  timeCategory: "evening"

},























{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes3.mp3",
        timeCategory: "evening"
},













































{
    name: "Lost",
    artist: "Jonathan Jeremiah   ",
    image: "https://i.ibb.co/mSjxv4r/Rock-radio.png",
    path: "https://sunnyrockradio.com/muziek/muziek01/Jonathan Jeremiah -  Lost.mp3",
         timeCategory: "evening"

}, 















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ3.mp3",
        volumeBoost:0.30,
      timeCategory: "evening"

},














  




{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "evening"
},



{
    name: "OldskoolJazz ",
    artist: "Best Of",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
       timeCategory: "evening"

},




{
    name: "Happiness",
    artist: "Jonathan Jeremiah  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
   path: "https://sunnyrockradio.com/muziek/muziek01/Jonathan Jeremiah -  Happiness.mp3",

         timeCategory: "evening"

},




{
    name: "  Popcorn Makers (1969)",
    artist: "Popcorn ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Popcorn - Popcorn Makers.mp3",
       timeCategory: "evening"

},






{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 01.mp3",
 timeCategory: "evening"

},


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 02.mp3",
 timeCategory: "evening"

},


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 03.mp3",
 timeCategory: "evening"

},


{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 04.mp3",
 timeCategory: "evening"

},





{
    name: "Volume 12",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Cafe12 05.mp3",
 timeCategory: "evening"

},


{
    name: "Cresecent",
    artist: "John Coltrane ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/John Coltrane - Cresecent01.mp3",
       timeCategory: "evening"

},

{
    name: "Cresecent",
    artist: "John Coltrane ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/John Coltrane - Cresecent02.mp3",
       timeCategory: "evening"

},


{
    name: "Cresecent",
    artist: "John Coltrane ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/John Coltrane - Cresecent04.mp3",
       timeCategory: "evening"

},

 {
    name: "Cresecent",
    artist: "John Coltrane ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/John Coltrane - Cresecent05.mp3",
       timeCategory: "evening"

},

 {
    name: "Cresecent",
    artist: "John Coltrane ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/John Coltrane - Cresecent03.mp3",
       timeCategory: "evening"

},



{
    name: "Indra",
    artist: "Thievery Corporation ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/lounge/Thievery Corporation - Indra.mp3",
       timeCategory: "evening"

},





{
    name: "Best Of",
    artist: "Benny Goodman   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/bigband/Benny Goodman - Best of9.mp3",
       timeCategory: "evening"

},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj1.mp3",
         volumeBoost:0.30,
 timeCategory: "evening"

},

{
    name: "Arkansa Blues",
    artist: "Mildred Bailey",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Best of classicJazz singin7 .mp3",
  timeCategory: "evening"

},



{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_07.mp3",
    timeCategory: "evening",
 volumeBoost:0.40,
   playcount: 0
},






{
    name: " Crazy In Love (2003)",
    artist: "Beyonce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Beyonce - Crazy In Love.mp3",
   volumeBoost: 0.45,
timeCategory: "evening"

},
 





{
    name: " Move Like You Do ",
    artist: "Jungle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Jungle - Move Like You Do.mp3",
   timeCategory: "evening"

},





 



{
    name: "  Juicy (new) ",
    artist: "Victoria Monet",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Victoria Monet - Juicy (new).mp3",
   timeCategory: "evening"

},


{
    name: "So Good (new)",
    artist: "Jhene Aiko ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Jhene Aiko - So Good (new).mp3",
   timeCategory: "evening"

},




{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 04.mp3",
       timeCategory: "evening"

},

{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 01.mp3",
       timeCategory: "evening"

},


{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 02.mp3",
       timeCategory: "evening"

},


{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 03.mp3",
       timeCategory: "evening"

},

{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 05.mp3",
       timeCategory: "evening"

},



{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 06.mp3",
       timeCategory: "evening"

},


{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 07.mp3",
       timeCategory: "evening"

},

{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 08.mp3",
       timeCategory: "evening"

},

{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 09.mp3",
       timeCategory: "evening"

},




{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 10.mp3",
       timeCategory: "evening"

},

{
    name: "Live At Basy",
    artist: "Oscar Peterson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Oscar Peterson 11.mp3",
       timeCategory: "evening"

},

{
     name: " Shine (1978)",
    artist: "Bar-Kays ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Bar-Kays - Shine 1978.mp3",
   timeCategory: "evening",
  eq: { bass: 0, mid: 1, treble: +1 }, 
volumeBoost:0.50,
   playcount: 0
},





{
     name: "Fantasy (maxi)",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/EWF Fantasy.mp3",
    timeCategory: "evening"
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1.mp3",
          volumeBoost:0.30,
 timeCategory: "evening"

},







{
     name: "Slave To The Rhythm ",
    artist: "Grace Jones (1985)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/GRACE JONES. Slave to the rhythm. 1985..mp3",
           timeCategory: "evening",
volumeBoost: 2.75
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
           timeCategory: "evening"

},


{
     name: " And The Beat Goes On ",
    artist: "The Whispers",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/The Whispers - And the beat goes on.mp3",
   timeCategory: "evening",
    quickFade: true,
volumeBoost: 0.20,
playcount: 0
},








{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 
 timeCategory: "evening"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female DJ1.mp3",
         volumeBoost:0.50,
  timeCategory: "evening"

},




{
    name: "Megamix 2023",
    artist: "Purple Disco Machine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_01.mp3",
    timeCategory: "evening",
 volumeBoost:0.40,
   playcount: 0
},



{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_03.mp3",
    timeCategory: "evening",
 volumeBoost:0.40,
   playcount: 0
},





{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_05.mp3",
    timeCategory: "evening",
 volumeBoost:0.40,
   playcount: 0
},





{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_06.mp3",
    timeCategory: "evening",
 volumeBoost:0.40,
   playcount: 0
},



{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes01.mp3",
 timeCategory: "evening"

},

{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes02.mp3",
 timeCategory: "evening"

},


{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes03.mp3",
 timeCategory: "evening"

},


{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes04.mp3",
 timeCategory: "evening"

},



{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes05.mp3",
 timeCategory: "evening"

},



{
    name: " Love Never Felt So Good ",
    artist: "Michael Jackson, Justin Timberblake   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Michael Jackson Justin Timberblake - Love NeverFelt So Good.mp3",
        timeCategory: "evening"

},

{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes06.mp3",
 timeCategory: "evening"

},


{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes07.mp3",
 timeCategory: "evening"

},

{
    name: "Volume 4",
    artist: "Hotel Costes",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://hotelcostes.netlify.app/Costes08.mp3",
 timeCategory: "evening"

},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
      volumeBoost:0.30,
timeCategory: "evening"

},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/female dj2.mp3",
        volumeBoost:0.30,
 timeCategory: "evening"

},


{

    name: "Biaozinho Carioca",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Biaozinho Carioca.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost: 0.7,
    playcount: 0
},





{

name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
     timeCategory: "evening"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         volumeBoost:0.30,
   timeCategory: "evening"

},










{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
       timeCategory: "evening"

},


{
    name: " On How Life Is",
    artist: "Macy Gray  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Macy Gray - On how life is.mp3",
   timeCategory: "evening"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj6.mp3",
       volumeBoost:0.30,
timeCategory: "evening"

},







































{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj6.mp3",
        volumeBoost:0.30,    
  timeCategory: "evening"

},



{
    name: "   70 Disco ",
    artist: "Discomix 70",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Discomix 70.mp3",
          timeCategory: "evening",
eq: { bass: 1, mid: 1, treble: 0 } ,
  volumeBoost: 0.40
},



{
    name: "  70 Disco ",
    artist: "Discomix 70",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Discomix 70 2.mp3",
         timeCategory: "evening",
eq: { bass: 1, mid: 1, treble: 0 } ,
  volumeBoost: 0.45
},























{
    name: " Waterfalls",
    artist: "TLC ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek04/TLC - Waterfalls.mp3",
        timeCategory: "evening"

},



{
     name: "I Like (single)",
    artist: "Young & Company ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Young & Company - I Like (single).mp3",
        timeCategory: "evening",
    volumeBoost: 3.75
},





{
    name: "Never Knew Love",
    artist: "Stephanie Mills",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stephanie Mills - Never Knew Love.mp3",
    timeCategory: "evening",
    year: 1980
},

{
    name: "Love Theme",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Love Unlimited - Love Theme.mp3",
    timeCategory: "evening",
    year: 1973
},

{
    name: "I'm So Glad Woman",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Love Unlimited - I m So Glad Woman.mp3",
    timeCategory: "evening"
},

{
    name: "Love X Love",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/George Benson - Love X Love.mp3",
    timeCategory: "evening"
},



 

{
     name: "  Fly Robin Fly",
    artist: "Silver Convention ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Silver Convention - Fly Robin Fly.mp3",
         timeCategory: "evening"

}, 


{
    name: " Let's go ",
    artist: "Average White Band  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Average White Bans - Let's go round again.mp3",
         timeCategory: "evening"

},

 



{
     name: "  Black Sun",
    artist: "The far Out Monster Orchestra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/The far out monster orchestra - Black sun.mp3",
          timeCategory: "evening"

},




{
     name: "Saltwater (crossfade) ",
    artist: "Chicane ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Chicane - Saltwater (crossfade).mp3",
    timeCategory: "evening"
},




{
    name: "Too Hot (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
         timeCategory: "evening"

},




{
     name: " Shine (1978)",
    artist: "Bar-Kays ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Bar-Kays - Shine 1978.mp3",
       timeCategory: "evening",
  eq: { bass: 0, mid: 1, treble: +1 }, 
volumeBoost:0.50
},















{
     name: "   Disco Nights",
    artist: "G.Q ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/G.Q - Disco Nights.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost: 0.65,
eq: { bass: 1, mid: 1, treble: +1 } ,
playcount: 0
},





{
    name: " All Night Long",
    artist: "Splendor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Splendor - All night long.mp3",
    timeCategory: "evening",
    playcount: 0,        // start at zero
    volumeBoost: 0.8     // target volume
},



{
     name: " The Chase",
    artist: "Gorgio Moroder ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Gorgio Moroder - The Chase.mp3",
   timeCategory: "evening"

},








{
     name: "  Lady Sun",
    artist: "Earth Wind & Fire",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Earth, Wind & Fire - Lady Sun.mp3",
   timeCategory: "evening"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         volumeBoost:0.30,
   timeCategory: "evening"

},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
           timeCategory: "evening"

},









{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
         timeCategory: "evening"

},







{
     name: " Everybody Dance (1978)",
    artist: "Chic  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Chic - Everybody Dance (1978).mp3",
       timeCategory: "evening"

}, 








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
          volumeBoost:0.30,
   timeCategory: "evening"

}, 



{
    name: " Don't Stop The Music (1980)",
    artist: "Yarbrough & Peoples  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Yarbrough & Peoples - Don't Stop The Music.mp3",
          timeCategory: "evening",
volumeBoost:0.50
}, 



{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovely Day.mp3",
       timeCategory: "evening"

  
},






{
     name: "  Sunshine Hotel (1978)",
    artist: "Richard  T. Bear ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Richard  T. Bear - Sunshine Hotel.mp3",
       timeCategory: "evening"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 timeCategory: "evening"

},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
      volumeBoost:0.30,
timeCategory: "evening"

},








{
    name: "    Put a little love on Me",
    artist: "Delegation",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Put a little love on Me (12inch).mp3",
  timeCategory: "evening"


}, 











{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_04.mp3",
    timeCategory: "evening",
 volumeBoost:0.40,
   playcount: 0
},





























{
    name: "  The Love We Had",
    artist: "Joss Stone ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Joss Stone - The Love We Had.mp3",
   timeCategory: "evening"

},



{
    name: "A Walk In The Park ",
    artist: "Nick Straker ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Nick Straker Band - A walk in the park 7inch.mp3",
 timeCategory: "evening"

},



{
    name: " Juicy Fruit",
    artist: "Mtume ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mtume - Juicy Fruit.mp3",
  


 timeCategory: "evening"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
        volumeBoost:0.30,
timeCategory: "evening"

},





{
    name: " Sunrise (12inch)",
    artist: "Simply Red   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Simply Red - Sunrise (Extended).mp3",
  timeCategory: "evening"

},


{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
  timeCategory: "evening"

},






{
    name: "Fever ",
    artist: "Peggy Lee",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek01/Peggy Lee - Fever.mp3",
       timeCategory: "evening"

},




{
    name: "My Mama Don't  ",
    artist: "Sunny Jazz  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles//smooth jazz jingle.mp3",
       timeCategory: "evening"

},



{
    name: "Savoir Faire",
    artist: "Chic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Chic - Savoir Faire.mp3",

  timeCategory: "evening"
}, 





{
    name: "Rubberband Man",
    artist: "Detroit Spinners ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Detroit Spinners- Rubberband Man.mp3",

  timeCategory: "evening"
}, 




{
    name: " Hasta Los Dientes",
    artist: "Hamila Cabello, Maria Becerra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Hamila Cabello, Maria Becerra - Hasta Los Dientes.mp3",

  timeCategory: "evening"
}, 



{
    name: " Could It Be I Am Falling In Love",
    artist: "The Spinners ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/The Spinners - Could It Be I Am Falling In Love.mp3",

  timeCategory: "evening"
}, 



 {
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
       volumeBoost:0.30,
timeCategory: "evening"

},





{
     name: " Can You Feel It",
    artist: "The Jackson Five",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/The Jacksons - Can You Feel It.mp3",
  timeCategory: "evening",
volumeBoost: 0.40
},



























{
    name: " I Love Your Smile",
    artist: "Shanice ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Shanice - I Love Your Smile.mp3",
 timeCategory: "evening"

},











 







{

    name: "Butterfly",
    artist: "Azymuth ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Butterfly.mp3",
      timeCategory: "evening"

},






{

    name: "Last Summer In Rio",
    artist: "Sunny ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Last Summer in Rio.mp3",
        timeCategory: "evening"

},






























{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/New track.mp3",
       timeCategory: "evening"

}, 







{
    name: "   Save Your Soul",
    artist: "Tink ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Save Your Soul.mp3",
       timeCategory: "evening"

}, 












{
     name: "Freak Of Nature",
    artist: "Amir",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Amir - Freak of Nature.mp3",
  timeCategory: "evening",
  quickFade: true,
    volumeBoost: 0.65
},












{
     name: "The Boss",
    artist: "Diana Ross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Diana Ross - The Boss.mp3",
   timeCategory: "evening"

},



 {
     name: "The Crown",
    artist: "Gary Byrd   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Gary Byrd - The Crown (eighties).mp3",
 
  timeCategory: "evening"

},


{
    name: "   Feel So Real (maxi)",
    artist: " Steve Arrington",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Steve Arrington - Feel So Real (maxi).mp3",
    timeCategory: "evening"

},


{
    name: "Loving You",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Loving You - Michael Jackson.mp3",
  

  timeCategory: "evening"

},


{
    name: " Let Me Show You ",
    artist: " The Jacksons",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Jacksons - Let me show you (Ruud Remix).mp3",
  timeCategory: "evening"

},

{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
  timeCategory: "evening"

},











































{
     name: " Don't Be Afraid",
    artist: "Diplo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Diplo & Damian Lazarus - Don't be afraid.mp3",
  timeCategory: "evening"

},


















{
     name: " Don't Forget",
    artist: "Diplo & Miguel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Diplo & Miguel - Don't forget my love.mp3",
 timeCategory: "evening"

},


{
    name: "Turn The Music Up!",
    artist: "Players Association ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Players Association - Turn The Music Up!.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost: 2.45,
    playcount: 0
},


{
    name: "Fantastic Voyage",
    artist: "Lakeside  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lakeside - Fantastic Voyage.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost: 0.95,
    playcount: 0
},



{
    name: " Grooveline",
    artist: "Heatwave",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Heatwave - Grooveline.mp3",
   timeCategory: "evening",
volumeBoost: 0.80,
year: 1978

},





{
    name: "   Don't Let Me Be Misunderstood",
    artist: "Santa Esmaralda",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Santa Esmaralda - Don't Let Me Be Misunderstood.mp3",
   timeCategory: "evening",
year: 1977
},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnyhotradio.com/muziek/jingles/sunny dance jingle.mp3",
  timeCategory: "evening"

},













{
    name: "Do Watcha Wanna Do",
    artist: "Neil Rodgers",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Neil Rodgers - Do watcha wanna do.mp3",
  


 timeCategory: "evening"

},






{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 timeCategory: "evening"

},

 
{
    name: "If Dreams Come True",
    artist: "Ella Fitzgerald",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/The very best of Jazz Divass - Vol. 4.mp3",
    timeCategory: "evening"

},

 {
    name: "Welcome!",
    artist: "Play Sunny Jazzradio ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
   timeCategory: "evening"

},
















{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
           volumeBoost:0.30,
  timeCategory: "evening"

}, 



{
    name: "You Are Not Alone",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Michael Jackson- You are not alone.mp3",
         timeCategory: "evening"

}, 

{

    name: "Last Summer In Rio",
    artist: "Sunny ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Azymuth - Last Summer in Rio.mp3",
        timeCategory: "evening"

},




{
    name: "In A Sentimental Mood (1961) Live",
    artist: "Sarah Vaughan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/sarah vaughn/Sarah Vaughan - In A Sentimental Mood (1961) Live (1964).mp3",
         timeCategory: "evening"

},





































{
     name: "  Again (1980)",
    artist: "The Night People  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/The Night People - Again (1980).mp3",
  timeCategory: "evening"

},




{
     name: "  Street Player ",
    artist: "Chicago  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Chicago -  Street player.mp3",
    timeCategory: "evening",
    volumeBoost: 0.65,
    playcount: 0
},









 {
     name: "Tell Everybody",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - Tell Everybody.mp3",
 
timeCategory: "evening"

},























































































































//evening-late












{
    name: "   Give Me The Night",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/George Benson - Give Me The Night.mp3",

  timeCategory: "evening-late"
}, 



{
    name: "   High  Steppin Hip",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Love Unlimited - High  Steppin Hip.mp3",

  timeCategory: "evening-late"
}, 



{
    name: "  Number One",
    artist: "Patrice Rushen ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Patrice Rushen - Number One.mp3",

  timeCategory: "evening-late"
}, 




{
     name: "Welcome! evening program",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
 timeCategory: "evening-late"

},

{
     name: "  Music Sounds Better With You",
    artist: "Stardust ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stardust - Music Sounds Better With You.mp3",
    timeCategory: "evening-late",
   eq: { bass: +2, mid: 3, treble: +1 } ,
volumeBoost: 0.55,
quickFade: true,
 playcount: 0
},





{
    name: "Rumours",
    artist: "Lizzo",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Lizzo - Rumours.mp3",
      trackDuration: "5:53",
isLoud: true,          
  loudnessValue: 0.80, 
timeCategory: "evening-late"
 
},



{


     name: " Pearls",
    artist: "Jesse Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jesse Ware - Pearls.mp3",
 timeCategory: "evening-late"
},

 {

    name: "  Danger ",
    artist: "Olivia Dean ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Olivia Dean - Danger.mp3",
  timeCategory: "evening-late"
},

{
     name: "Favourite Type",
    artist: "Roxen ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Roxen - Favourite Type.mp3",
 timeCategory: "evening-late"
},

{
    name: "Vibe",
    artist: "J Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/J Brown - Vibe.mp3",
   timeCategory: "evening-late",
   isLoud: true,          
   loudnessValue: 0.90
},

{
    name: "  We Got A Love Thang",
    artist: "CC Peniston ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/CC Peniston - We Got A Love Thang.mp3",
      timeCategory: "evening-late",
quickFade: true,
  volumeBoost: 0.35,
  playcount: 0
},



{
    name: "Game Of Life (12inch)",
    artist: "Sugar Rainbow",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sugar rainbow - Game of life.mp3",
    timeCategory: "evening-late"

},
{
     name: " Chained To The Rhythm  ",
    artist: "Katy Perry ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Katy Perry - Chained To The Rhythm.mp3",
    timeCategory: " evening-late",
     quickFade: true,
    volumeBoost: 0.60,
    playcount: 0
},
{
     name: " Free Yourself",
    artist: "Jessie Ware  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jessie Ware - Free Yourself.mp3",
        timeCategory: "evening-late"
},



{
    name: "Allright",
    artist: "Jamiroquaii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Jamiroquaii - Allright.mp3",
   timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.75,
    playcount: 0

},


{
    name: "Suburbia",
    artist: "Tove Lo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tove Lo - Suburbia.mp3",
       timeCategory: "evening-late"
},

{
     name: "  Gangsta's Paradise",
    artist: "Tink  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Gangsta's Paradise.mp3",
      isLoud: true,          
  loudnessValue: 0.70, 
timeCategory: "evening-late"
},

{
     name: "Love Is The Message",
    artist: "MFSB ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Love Is The Message (12inch).mp3",
       timeCategory: "evening-late",
   eq: { bass: +1, mid: 2, treble: 0 } ,
playcount: 0,
volumeBoost: 0.75,
  quickFade: true
},
  

{
     name: "All Night Long (1983)",
    artist: "Mary Jane Girls",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mary Jane Girls - All Night Long.mp3",
        timeCategory: "evening-late",
playcount: 0,        // start at zero
    volumeBoost: 0.8     // target volume

},


{
     name: "Chinese Whispers",
    artist: "Full Flava ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Full Flava - Chinese Whispers.mp3",
    timeCategory: "evening-late",
    playcount: 0,
    volumeBoost: 0.60
},

{
     name: "Welcome! evening program",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
       timeCategory: "evening-late"

},

  
{
    name: " Starchild (maxi)",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Starchild (maxi).mp3",
    timeCategory: "evening-late"

},



{
    name: " The Sound Of Music ",
    artist: "Dayton  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Dayton - The Sound Of Music.mp3",
  timeCategory: "evening-late",
   eq: { bass: 0, mid: 1, treble: +1 } ,
  volumeBoost: 0.35,
quickFade: true

},




{
     name: " Change Of Heart ",
    artist: "Change",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Change Change Of Heart.mp3",
      timeCategory: "evening-late"
},




{
     name: "I Can Let Go",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/EWF I Can Let Go.mp3",
      timeCategory: "evening-late"
},






{
     name: "In The Stone",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/EWF In The Stone.mp3",
      timeCategory: "evening-late"
},




{
     name: " Hurts To Be In Love",
    artist: "Gino Vanelli ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Gino Vanelli - Hurts to be in Love.mp3",
      timeCategory: "evening-late",
volumeBoost:0.60
},





{
     name:  "Mind Up Tonight",
    artist: "Melba Moore ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Melba Moore - Mind Up Tonight.mp3",
      timeCategory: "evening-late",
volumeBoost:0.60
},




{
     name: " Car Wash",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Rose Royce - Car Wash.mp3",
      timeCategory: "evening-late"
},






{
     name: "Down on the street",
    artist: "Shakatak ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Shakatak - Down on the street.mp3",
      timeCategory: "evening-late",
volumeBoost:2.0
},




{
     name: "Show Me Love",
    artist: " Robin S",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Show me love - Robin S.mp3",
      timeCategory: "evening-late",
volumeBoost:0.50
},



{
     name: " Bon Bon Vie",
    artist: "TS Monk  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/TS Monk - Bon Bon Vie.mp3",
      timeCategory: "evening-late"
},



{
     name: "   Showtime   ",
    artist: "Gary s Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gary s Gang - Showtime.mp3",
           timeCategory: " evening-late"
  
},


{
     name: "   Showtime  mix ",
    artist: "Gary s Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gary s Gang - Showtimemix.mp3",
           timeCategory: "evening-late",
  volumeBoost: 1.20
},


{
     name: "  The Boss",
    artist: "Diana Ross  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Diana Ross - The Boss.mp3",
           timeCategory: "evening-late"
  
},


{
     name: " Thigs High",
    artist: "Tom Browne ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Tom Browne - Thigs High.mp3",
      timeCategory: "evening-late",
volumeBoost:0.60
},


{
     name: "Soul Cha Cha",
    artist: "Van McCoy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Van McCoy - Soul Cha Cha.mp3",
        timeCategory: "evening-late",
     eq: { bass: 2, mid: 3, treble: +1 } ,
volumeBoost: 0.55


},


  {
     name: "Liberian Girl",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Michael jackson -Liberian Girl.mp3",
       timeCategory: "evening-late"

},





  {
     name: " Stranger In Moscow",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Michael Jackson - stranger in moscow.mp3",
       timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.10
},




{
    name: "  Keep The Fire Burning",
    artist: " Gwen McCrae",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Gwen McCrae - Keep the fire Burning.mp3",
    timeCategory: "evening-late"

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
        volumeBoost:0.30,
timeCategory: "evening-late"

  },



{
     name: " Manhattan Skyline  ",
    artist: "Orchestra 88",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Manhattan Skyline.mp3",
       timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.40

}, 










{
     name: "I Can Make You Feel Good ",
    artist: "Shalamar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Shalamar - I can make you feel good.mp3",
        timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.20

},





{
    name: " Goldeneye",
    artist: " Tina Turner ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Tina Turner - Goldeneye.mp3",
    timeCategory: "evening-late",
    eq: { bass: 2, mid: 2, treble: +1 } ,
volumeBoost: 0.70
},




{
    name: "  Cry for You ",
    artist: " September  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/September - Cry for You.mp3",
    isLoud: true,          
  loudnessValue: 0.80, 
timeCategory: "evening-late"
 },




{
    name: " Cold Heart",
    artist: "Elton John & Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Elton & Dua - Cold Heart.mp3",
 timeCategory: "evening-late",
playcount: 0


},






{
     name: "Broadcast Amsterdam",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
timeCategory: "evening-late"

},








{
    name: " Juicy Fruit",
    artist: "Mtume ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mtume - Juicy Fruit.mp3",
  timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.60
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/reklame/reklame.mp3",
  


  timeCategory: "evening-late"


},


{
     name: "Jazz Carnaval",
    artist: "Azymuth",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Azymuth - Jazz carnaval.mp3",
 timeCategory: "evening-late"

},









{
    name: " Risin To The Top",
    artist: "Kenny Burke  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kenny Burke - Risin to the Top.mp3",
 timeCategory: "evening-late",
playcount: 0,
  eq: { bass: 1, mid: 2, treble: +1 } ,
volumeBoost: 0.60

},




{     
   name: " Love Hangover",
    artist: "Diana Ross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Diana Ross - Love Hangover.mp3",
  timeCategory: "evening-late",
  playcount: 0,
  eq: { bass: 0, mid: 1, treble: +1 } ,
  volumeBoost: 0.30
},


{
    name: "Spacer (1979)",
    artist: "Sheila B Devotion",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Sheila B Devotion - Spacer.mp3",
 timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.50
},


{
    name: "Best Of",
    artist: "Sunny Jazz   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/smooth jazz jingle.mp3",
  timeCategory: "evening-late"


},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/jazz jingle.mp3",
timeCategory: "evening-late"

},




{
     name: "  Do It Again",
    artist: "Staple Singers ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Staple Singers - Do It Again.mp3",
        timeCategory: "evening-late"

},









{
     name: " A Love Supreme",
    artist: "Will Downing ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Will Downing  - A Love Supreme.mp3",
        timeCategory: "evening-late",
volumeBoost: 0.60
},




{
     name: " Ma Quale Idea (1981)",
    artist: "Pino D'Angiò ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Pino D'Angiò - Ma Quale Idea (1981).mp3",
        timeCategory: "evening-late",
year: 1981
},
  



{
    name: " Win Or Lose",
    artist: "Earth Wind & Fire ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/E W F - Win or lose.mp3",
       timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.60

}, 







{
    name: " Corner Of The Earth",
    artist: "Jamiroquai ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Jamiroquai - Corner of the Earth.mp3",
      timeCategory: "evening-late"


}, 







{
     name: "Broadcast Amsterdam",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
timeCategory: "evening-late"

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
          volumeBoost:0.30,
  timeCategory: "evening-late"

}, 








 {
    name: "Silent Way ",
    artist: " Miles Davis ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "evening-late"

}, 




{
     name: "Let's Start To Dance (12inch)",
    artist: "Hamilton Bohannon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Hamilton Bohannon - Let's Start To Dance 12 inch.mp3",
  eq: { bass: 3, mid: 3, treble: +1 } ,
volumeBoost: 2.55,
timeCategory: "evening-late"

},





{
     name: "  Here Comes That Sound ",
    artist: "Lovedeluxe ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lovedeluxe - Here Comes That Sound.mp3",
  timeCategory: "evening-late",
volumeBoost: 0.70
},







{
     name: "  It s A Man World",
    artist: "James Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/James Brown - Its A Man World.mp3",
    timeCategory: "evening-late"
},





{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 03.mp3",
   timeCategory: "evening-late",
volumeBoost: 1.0
},


{
     name: " From East to West ",
    artist: "Voyage ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Voyage - From East to West.mp3",
    eq: { bass: 1, mid: 2, treble: 0 } ,
volumeBoost: 1.55,
timeCategory: "evening-late"


},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
       volumeBoost:0.30, 
timeCategory: "evening-late"

  },




{

    name: "Am I Blue",
    artist: "Billie Holiday",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/muziek03/jazz divas 08.mp3",
   timeCategory: "evening-late"


},






{
    name: " The Nightfly",
    artist: "Donald Fagen ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Donald Fagen - The Nightfly.mp3",
        timeCategory: "evening-late",
volumeBoost:1.3

},





{
    name: " GYC",
    artist: "Donald Fagen ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Donald Fagen - GYC .mp3",
        timeCategory: "evening-late",
volumeBoost:1.3

},



{
    name: " New Frontier",
    artist: "Donald Fagen ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Donald Fagen - Nightfly2.mp3",
        timeCategory: "evening-late",
volumeBoost:1.3

},


{
    name: " Ruby Baby",
    artist: "Donald Fagen ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Donald Fagen -  Ruby Baby.mp3",
        timeCategory: "evening-late",
volumeBoost:1.3
},








{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female Dj3.mp3",
         volumeBoost:0.30,
 timeCategory: "evening-late"


},



{
    name: " Laxime",
    artist: "Donald Fagen ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Donald Fagen - Maxime.mp3",
       timeCategory: "evening-late",
volumeBoost:1.3

},







{
     name: "EWF",
    artist: "Let Us Groove",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/EWF Let's us groove.mp3",
 timeCategory: "evening-late",
playcount: 0,
volumeBoost: 0.70,
 eq: { bass:0, mid: 1, treble: 0 } ,
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Jazzradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
           volumeBoost:0.30,
 timeCategory: "evening-late"


}, 













];





















// --- Purify ritual --- trackList = trackList.map(purifyTrack);
console.log("Purified trackList:", trackList);










function loadPlaylistForCategory(category) {
  const filtered = trackList.filter(track => track.timeCategory === category);

  console.log("▶ Now playing category:", category);

  updatePlaylistImage(category);
}

// 4. Runtime
let currentCategory = null;
setInterval(() => {
  const category = getCurrentTimeCategory();
  if (category !== currentCategory) {
    currentCategory = category;
    loadPlaylistForCategory(category);
  }
}, 60 * 1000);
















// Get the current time category
const currentTimeCategory = getCurrentTimeCategory();

function filterMp3ByTimeCategory(mp3Files, timeCategory) {
    return mp3Files.filter(mp3 => mp3.timeCategory === timeCategory);
}






// Filter tracks based on the current category
const scheduledMp3Files = filterMp3ByTimeCategory(trackList, currentTimeCategory);




// Shuffle the selected tracks
// Only shuffle if the category is NOT an ordered category
let finalTracks = scheduledMp3Files;

if (!isOrderedCategory(currentTimeCategory)) {
    finalTracks = shuffle(scheduledMp3Files);
}


// Load and play the first track from the shuffled list



function isOrderedCategory(cat) {
    return [    

"chillout",
"loungy",
"soulshow",
"ibiza"].includes(cat);
}



trackList.forEach((track, i) => {
  if (!track.name) {
    console.warn("Missing name at index", i, track);
  }
});
















console.table(scheduledMp3Files);
// Check that every row shows a numeric playcount column.







function shuffle(array) {
  let m = array.length, t, i;
  while (m) {
    i = Math.floor(Math.random() * m--);
    t = array[m]; array[m] = array[i]; array[i] = t;
  }
  return array;
}


// Shuffle track list **on page load**

console.log("Shuffled Track List:", trackList.map(track => track.name)); // Debugging









// --- 1) Helpers ---
function initializePlayCounts(tracks) {
  tracks.forEach(t => {
    if (typeof t.playcount !== "number") t.playcount = 0;
  });
}







// --- 2) Startup ---






// 🎚️ Return a base volume depending on the time of day
function getTimeBasedVolume() {
  const hour = new Date().getHours();

  if (hour >= 6 && hour < 12) {
    return 0.7; // morning
  } else if (hour >= 12 && hour < 18) {
    return 0.8; // afternoon
  } else if (hour >= 18 && hour < 22) {
    return 0.6; // evening
  } else {
    return 0.5; // night
  }
}














// 🌊 Fade OUT the old track
function quickFadeOut(audio, duration = 1000, callback) {
  if (!audio) return;
  const steps = 20;
  const stepTime = duration / steps;
  const initialVolume = audio.volume;
  let currentStep = 0;

  const fadeInterval = setInterval(() => {
    currentStep++;
    audio.volume = Math.max(0, initialVolume * (1 - currentStep / steps));

    if (currentStep >= steps) {
      clearInterval(fadeInterval);
      audio.pause();
      audio.volume = initialVolume; // reset for next use
      if (typeof callback === "function") callback();
    }
  }, stepTime);
}

// 🌅 Fade IN the new track
function fadeIn(audio, targetVolume = 1, duration = 1000) {
  const steps = 20;
  const stepTime = duration / steps;
  let currentStep = 0;

  audio.volume = 0;

  const fadeInterval = setInterval(() => {
    currentStep++;
    audio.volume = Math.min(targetVolume * (currentStep / steps), targetVolume);

    if (currentStep >= steps) {
      clearInterval(fadeInterval);
    }
  }, stepTime);
}

function cleanURL(url) {
  return url.replace(/ /g, "%20");
}


function prepareLiveRadioStart(audio) {
 
    if (!firstLiveTrack) return;
 
    const jumpToLivePosition = () => {
 
        if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
            return;
        }
 
        const percentage = 0.35 + Math.random() * 0.25;
 
        audio.currentTime = audio.duration * percentage;
 
        firstLiveTrack = false;
 
        console.log(
            "📻 SUNNY RADIO LIVE START:",
            Math.round(audio.currentTime),
            "seconds"
        );
    };
 
    if (audio.readyState >= 1) {
        jumpToLivePosition();
    } else {
        audio.addEventListener("loadedmetadata", jumpToLivePosition, {
            once: true
        });
    }
}

let firstLiveTrack = true;

let playedTracks = [];







// 🎷 MAIN LOADTRACK — CLEAN VERSION
function loadTrack(index) {
  const track = scheduledMp3Files[index];

  if (!track) {
    console.error("❌ No track found at index", index);
    return;
  }

  const previousTrack = curr_track;

  // Create new audio element
  curr_track = new Audio(cleanURL(track.path));

  // ⭐ AUTO‑BOOST JINGLES + FEMALE DJ ⭐
  const lower = track.path?.toLowerCase() || "";

  if (lower.includes("female dj")) {
    track.volumeBoost = 0.3;
  } else if (lower.includes("jingle")) {
    track.volumeBoost = 0.2;
  }

  // UNLOCK AUDIO ON FIRST USER INTERACTION
  if (!window._unlockAttached) {
    window._unlockAttached = true;

    function unlock() {
      audio.play().catch(() => {});
      window.removeEventListener("click", unlock);
      window.removeEventListener("touchstart", unlock);
    }

    window.addEventListener("click", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true });
  }

  currentTrackIndex = index;

  // 🔊 Volume logic (time-based + boost)
  const base = Number(getTimeBasedVolume());
  const boost = Number(track.volumeBoost);
  const boostSafe = Number.isFinite(boost) ? boost : 0;

  let finalVolume = Math.max(0, Math.min(1, base + boostSafe));

  // Loudness tagging
  const loudThreshold = 0.9;
  track.loudnessValue = finalVolume;
  track.isLoud = finalVolume >= loudThreshold;
  track.wasBoosted = boostSafe > 0;

  if (track.isLoud) {
    console.warn(`🚨 Loud track: ${track.name} | Boosted: ${track.wasBoosted} | Volume: ${finalVolume}`);
  }

  const shouldFade = track.quickFade === true;

  // 🌊 Fade previous track if needed
  if (previousTrack && !previousTrack.paused) {
    if (shouldFade) {
      quickFadeOut(previousTrack, 1000, () => startNewTrack(index, finalVolume));
    } else {
      previousTrack.pause();
      startNewTrack(index, finalVolume);
    }
  } else {
    startNewTrack(index, finalVolume);
  }
}

function isJingle(track) {
  if (!track) return false;

  const fields = [
    track.name,
    track.title,
    track.filename,
    track.path
  ]
    .filter(Boolean)
    .map(v => v.toLowerCase());

  return fields.some(v =>
    v.includes("jingle") ||
    
v.includes("sweep") ||
    v.includes("sweeper") ||
    v.includes("sting") ||
    v.includes("station id") ||
    v.includes("id_")
  );
}



function startNewTrack(index, finalVolume) {
  const track = scheduledMp3Files[index];

  // Recreate audio element (important for clean state)
  curr_track = new Audio(cleanURL(track.path));

  curr_track.addEventListener("play", () => {
playedTracks.push({
  ...track,
  playedAt: new Date()
});
    renderLiveLog(track);

    fadeIn(curr_track, finalVolume, 1000);
  });

  console.log("🎷 Loading track:", track.path);

  // 🎨 UI updates
  track_name.innerHTML = emphasizeKeywords(track.name);
  track_artist.innerHTML = emphasizeKeywords(track.artist);

  // ⏱️ Seek timer
  clearInterval(updateTimer);
  updateTimer = setInterval(seekUpdate, 1000);

  // 🔁 Auto-next
  curr_track.addEventListener("ended", nextTrack);

  // 🎧 Load audio
  curr_track.load();

  // ✨ Playlist highlight
  curr_track.addEventListener("canplay", () => {
    const allTracks = document.querySelectorAll("ul li");
    if (!allTracks.length) return;

    allTracks.forEach(li => li.classList.remove("blinking"));
    if (allTracks[index]) allTracks[index].classList.add("blinking");
  });

  // 🔊 Dynamic volume balancing
  curr_track.addEventListener("canplaythrough", () => {
    adjustVolumeDynamically(curr_track, track);
  });

  // 🎛️ Connect to your new audio chain (EQ, boost, loudness)
  if (typeof connectToAudioChain === "function") {
    connectToAudioChain(curr_track, track);
  }

  // ---------------------------------------------
  // ⭐ AUTO‑QUICKFADE WATCHDOG FOR QUIET OUTROS ⭐
  // ---------------------------------------------
  quickFadeTriggered = false;
  lowVolumeTimer = 0;

  const watchdog = setInterval(() => {
    if (!curr_track.duration) return;

    const remaining = curr_track.duration - curr_track.currentTime;

    // Only check near the end of the track
    if (remaining < 8) {

      // If volume is low, increase timer
      if (curr_track.volume < lowVolumeThreshold) {
        lowVolumeTimer += 200;
      } else {
        lowVolumeTimer = 0;
      }

      // Trigger quickfade if too long under threshold
      if (!quickFadeTriggered && lowVolumeTimer >= lowVolumeMaxTime) {
        quickFadeTriggered = true;
        console.log("⚡ Auto‑quickfade triggered due to long low-volume tail");

        quickFade(curr_track, 1200);
      }
    }

    // Stop watchdog when track ends
    if (curr_track.ended || remaining <= 0) {
      clearInterval(watchdog);
    }

  }, 200);

  // ---------------------------------------------
  // ⭐ QUICKFADE FUNCTION ⭐
  // ---------------------------------------------
  function quickFade(audio, duration = 1200) {
    const startVolume = audio.volume;
    const steps = 20;
    const stepTime = duration / steps;
    let step = 0;

    const fade = setInterval(() => {
      step++;
      const progress = step / steps;

      audio.volume = startVolume * (1 - progress);

      if (step >= steps) {
        clearInterval(fade);
        audio.volume = 0;
        audio.pause();
        nextTrack();
      }
    }, stepTime);
  }
}

function updatePlaylistImage(category) {
  const img = document.getElementById("playlist");
  if (!img) return;

  // Normalize category input
  let key = String(category || "")
    .toLowerCase()
    .trim()
    .replace(/_/g, "-")
    .replace(/\s+/g, "-");

  console.log("🎛 Normalized category:", key);

  // Determine current weekday (0 = Sunday, 1 = Monday, ...)
  const dayIndex = new Date().getDay();
  const days = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
  const today = days[dayIndex];

  console.log("📅 Today is:", today);

  // WEEKLY SHOW SCHEDULE
  const weeklyShows = {
    monday: {
      "morning":  "images/sunnyradioca.png",
      "afternoon":  "images/sunnyradioca.png",
      "evening":  "images/sunnyradioca.png",
      "evening-late": "images/sunnyradioca.png",  },

    tuesday: {
      "morning":  "images/sunnyradioca.png",
      "afternoon": "images/sunnyradioca.png",
      "evening":"images/sunnyradioca.png",
      "evening-late":"images/sunnyradioca.png"
    },

wednesday: {
  "morning": "images/sunnyradioca.png",
  "afternoon": "images/sunnyradioca.png",
  "evening": "images/sunnyradioca.png",
  "evening-late": "images/80 s show.jpg",
"morning": "images/sunnyradioca.png",
"ibiza":"images/ibiza.webp"



},


    thursday: {
      "morning": "images/sunnyradioca.png",
      "afternoon": "images/sunnyradioca.png",
      "eighties": "images/80 s show.jpg",
"soulshow":      "images/soulshow.jpg",
"evening-late": "images/sunnyradioca.png",

"loungy":   "images/loungetime.jpg",
"evening": "images/nineties.jpg"


},

    friday: {
      "morning":  "images/sunnyradioca.png",
     "eighties": "images/80 s show.jpg",
     "afternoon": "images/sunnyradioca.png",
    "evening": "images/nineties.jpg",
    "ibiza": "images/ibiza.webp",
"nineties": "images/nineties.jpg"


},

    saturday: {
      "morning":  "images/sunnyradioca.png",
     "eighties": "images/80 s show.jpg",
     "afternoon": "images/sunnyradioca.png",
    "evening": "images/nineties.jpg",
    "ibiza": "images/ibiza.webp",
"nineties": "images/nineties.jpg"
    },

    sunday: {
       "morning": "images/sunnyradioca.png",
     "eighties": "images/80 s show.jpg",
     "afternoon":"images/sunnyradioca.png",
    "evening": "images/nineties.jpg",
    "ibiza": "images/ibiza.webp",
"nineties": "images/nineties.jpg",
 "seventies":  "images/seventies.webp"
  
}
  };

  // Try to find today's show image
  const todayShows = weeklyShows[today] || {};
  const showImage = todayShows[key];

  if (showImage) {
    img.src = showImage;
    img.alt = `${today} ${key}`;
    console.log("📻 Weekly show image applied:", showImage);
    return;
  }

  // Fallback if no match
  console.warn("⚠ No weekly image for:", today, key, "→ using default");
  img.src = "images/Sunny playlist3.png";
  img.alt = "Default Show Image";
}














// 🎵 Reset player values
function resetValues() {
    curr_time.textContent = "00:00";
    total_duration.textContent = "00:00";
    seek_slider.value = 0;
}


function playpauseTrack() {
  if (!isPlaying) playTrack();
  else pauseTrack();
playpause_btn.innerHTML = '<img id= "med"  src="images/pause.png">';

}









 
function playTrack() {
 
    
console.log("🎙️ JAZZ PLAYTRACK DEBUG:", {
    index: track_index,
    song: scheduledMp3Files[track_index]?.name,
    isNew: scheduledMp3Files[track_index]?.isNew,
    newJingle: scheduledMp3Files[track_index]?.newJingle
});




if (!curr_track) {
        console.error("Error: curr_track is undefined!");
        return;
    }
 
    const audio = curr_track;
 
    // 📻 FIRST TRACK: JOIN LIVE BROADCAST
    if (firstLiveTrack) {
 
        const startLive = () => {
 
            if (
                !Number.isFinite(audio.duration) ||
                audio.duration <= 0
            ) {
                audio.play().catch(console.error);
                return;
            }
 
            // Random starting position: 35% to 60%
            const percentage = 0.35 + Math.random() * 0.25;
 
            const startPosition = audio.duration * percentage;
 
            firstLiveTrack = false;
 
            console.log(
                "📻 SUNNY RADIO LIVE START:",
                Math.round(startPosition),
                "seconds"
            );
 
            audio.addEventListener("seeked", () => {
 
                if (curr_track === audio) {
                    audio.play().catch(console.error);
                }
 
            }, { once: true });
 
            audio.currentTime = startPosition;
        };
 
        if (audio.readyState >= 1) {
            startLive();
        } else {
            audio.addEventListener(
                "loadedmetadata",
                startLive,
                { once: true }
            );
        }
 
    } else {
 
        // 🎶 ALL FOLLOWING TRACKS START NORMALLY
        audio.play().catch(console.error);
 
    }
 
    isPlaying = true;
 
    // 🎨 Existing play/pause button
    playpause_btn.innerHTML =
        '<img id="media" src="images/pause66.gif">';
 
    // 🎵 Existing next-track display
    showNextTracks();
}













let isFading = false;

curr_track.addEventListener("timeupdate", () => {
    if (
        !isFading &&
        curr_track.duration - curr_track.currentTime <= 1
    ) {
        isFading = true;
        fadeOutTrack(curr_track);
    }
});

curr_track.addEventListener("play", () => {
    isFading = false;
});













 







 
 // Highlight the current track in the playlist
  let allTracks = document.querySelectorAll('ul li'); // Get all <li> elements
  allTracks.forEach(track => track.classList.remove('blinking')); // Remove "blinking" from all

  // Add "blinking" class to the current track
  if (allTracks[track_index]) { // Ensure the current track exists in the filtered list
    allTracks[track_index].classList.add('blinking');
  } else {
    
  }


adjustVolumeDynamically(curr_track); 




















function emphasizeKeywords(text) {
  return text.replace(/(classic|maxi|12inch|\(new\)|\b\d{4}\b)/gi, function(match) {
    const lower = match.toLowerCase();

 if (lower === '(new)') {
  return `
    <span class="new-tag">
 
        <span class="new-text">New</span> 
  
   
  `;
}

    if (lower === '12inch') {
      return '<span class="vinyl-icon">💿 12"</span>';
    }
    if (lower === 'maxi') {
      return '<span class="maxi-icon">📀 Maxi</span>';
    }

    return '<em>' + match + '</em>';
  });
}

















// Initial display
 // Show initial tracks on page load

 

// ========================================
// 🎚️ SUNNY RADIO AUDIO DUCKING ENGINE
// ========================================

const duckingSettings = {
    voiceover: {
        volume: 0.25,
        fadeDown: 600,
        fadeUp: 1200
    },
    jingle: {
        volume: 0.40,
        fadeDown: 400,
        fadeUp: 900
    }
};

const activeDucking = new Map();

let duckingInterval = null;
let duckingTrack = null;
let duckingOriginalVolume = null;

function fadeMusicVolume(targetVolume, duration) {

    clearInterval(duckingInterval);
    duckingInterval = null;

    const track = curr_track;
    if (!track) return;

    const startVolume = track.volume;
    const startTime = performance.now();

    targetVolume = Math.max(0, Math.min(1, targetVolume));

    if (duration <= 0) {
        track.volume = targetVolume;
        return;
    }

    duckingInterval = setInterval(() => {

        if (curr_track !== track) {
            clearInterval(duckingInterval);
            duckingInterval = null;
            return;
        }

        const progress = Math.min(
            (performance.now() - startTime) / duration,
            1
        );

        track.volume =
            startVolume +
            (targetVolume - startVolume) * progress;

        if (progress >= 1) {
            clearInterval(duckingInterval);
            duckingInterval = null;
        }

    }, 30);
}

function duckMusic(type = "voiceover", source = type) {

    const settings = duckingSettings[type];
    if (!settings || !curr_track) return;

    // Remember the current track's normal volume
    if (duckingTrack !== curr_track) {
        duckingTrack = curr_track;
        duckingOriginalVolume = curr_track.volume;
    }

    activeDucking.set(source, type);

    const lowestVolume = Math.min(
        ...Array.from(activeDucking.values()).map(
            t => duckingSettings[t].volume
        )
    );

    fadeMusicVolume(
        duckingOriginalVolume * lowestVolume,
        settings.fadeDown
    );
}

function restoreMusic(source = "voiceover") {

    if (!activeDucking.has(source)) return;

    const type = activeDucking.get(source);
    activeDucking.delete(source);

  if (
    !curr_track ||
    duckingOriginalVolume === null ||
    duckingTrack !== curr_track
) {
    duckingOriginalVolume = null;
    duckingTrack = null;
    return;
}

    if (activeDucking.size > 0) {

        const lowestVolume = Math.min(
            ...Array.from(activeDucking.values()).map(
                t => duckingSettings[t].volume
            )
        );

        fadeMusicVolume(
            duckingOriginalVolume * lowestVolume,
            600
        );

        return;
    }

    const originalVolume = duckingOriginalVolume;

    fadeMusicVolume(
        originalVolume,
        duckingSettings[type].fadeUp
    );

    duckingOriginalVolume = null;
    duckingTrack = null;
}









  
let fadeInitiated = false;

curr_track.addEventListener("timeupdate", () => {
    // Only fade tracks longer than 10s, and when near their end
    if (
        !fadeInitiated &&
        curr_track.duration > 10 &&
        curr_track.duration - curr_track.currentTime <= 4
    ) {
        fadeInitiated = true;
        fadeOutTrack(curr_track);
    }
});



const newTrackJingles = {
    track1: "https://sunnyhotradio.com/muziek/jingles/New%20jingle.mp3",
    track2: "https://sunnyhotradio.com/muziek/jingles/New%20trac.mp3",
    track3: "https://sunnyhotradio.com/muziek/jingles/back%20in%20Time%20jingle.mp3",
    track4: "https://sunnyhotradio.com/muziek/jingles/time%20classic.mp3",
    track5: "https://sunnyhotradio.com/muziek/jingles/still%20love%20this%20song.mp3",
    track6: "https://sunnyhotradio.com/muziek/jingles/microfoon%20never%20forget.mp3",
    track7: "https://sunnyhotradio.com/muziek/jingles/Microfoon%20standaard.mp3",
    track8: "https://sunnyhotradio.com/muziek/jingles/microfoon%20great%20tune.mp3"
};

// 🎷 Currently playing jazz introduction
let newTrackJingleAudio = null;



// ========================================
// 🎷 SUNNY JAZZRADIO - NEXT TRACK
// 🎙️ SELECTED MICROPHONE AUDIO DUCKING
// ========================================

function nextTrack() {

    if (!scheduledMp3Files.length) {
        console.warn("⚠️ No scheduled tracks available.");
        return;
    }

    // Prevent duplicate transitions during announcements
    if (newTrackJingleAudio) {
        console.log("🎷 Jazz introduction already playing.");
        return;
    }

    // Select next track
    track_index = (track_index + 1) % scheduledMp3Files.length;

    const selectedIndex = track_index;
    const nextSong = scheduledMp3Files[selectedIndex];

    // Start selected music
    function startJazzTrack() {

        console.log("🎶 Starting:", nextSong.name);

        loadTrack(selectedIndex);
        playTrack();
        updateSpectrumVolume();
    }

    // Existing station jingles
    if (isJingle(nextSong)) {
        startJazzTrack();
        return;
    }

    // Regular tracks without introductions
    if (nextSong.isNew !== true) {
        startJazzTrack();
        return;
    }

    // Find assigned announcement
    const jinglePath = newTrackJingles[nextSong.newJingle];

    if (!jinglePath) {
        console.warn("⚠️ No valid jingle assigned:", nextSong.name);
        startJazzTrack();
        return;
    }

    // Only selected microphone recordings use ducking
    const shouldDuck = ["track6", "track7", "track8"].includes(
        nextSong.newJingle
    );

console.log("🎷 JAZZ DEBUG:", {
    song: nextSong.name,
    isNew: nextSong.isNew,
    newJingle: nextSong.newJingle,
    shouldDuck: shouldDuck
});



    // ========================================
    // 🎙️ MICROPHONE OVER MUSIC
    // ========================================

    if (shouldDuck) {

        console.log(
            "🎙️ Jazz microphone scheduled:",
            nextSong.newJingle
        );

        // Start the new music first
        startJazzTrack();

        const musicAudio = curr_track;

        // Default microphone delay: 5 seconds
        const delay = Math.max(
            0,
            Number(nextSong.micDelay ?? 5000) || 0
        );

        // Reserve the announcement slot immediately
        // so another nextTrack call cannot start it twice.
        const announcement = {
            pending: true
        };

        newTrackJingleAudio = announcement;

        setTimeout(() => {

            // The music may have changed meanwhile
            if (curr_track !== musicAudio) {
                if (newTrackJingleAudio === announcement) {
                    newTrackJingleAudio = null;
                }
                return;
            }

            const micAudio = new Audio(cleanURL(jinglePath));

            newTrackJingleAudio = micAudio;

            let finished = false;

    // 🎙️ TEST: microphone indicator only
 duckMusic("voiceover", "jazzMic");

showMicOnAir();

console.log("🎙️ MIC TEST: ducking temporarily disabled");

           
console.log("🎙️ MIC ELEMENT:", document.getElementById("micOnAir"));

showMicOnAir();

console.log(
    "🎙️ MIC ACTIVE:",
    document.getElementById("micOnAir")?.classList.contains("active")
);




 function finishMic() {

                if (finished) return;
                finished = true;

                clearTimeout(safetyTimer);

                micAudio.pause();

                // 🎙️ Microphone OFF AIR
 restoreMusic("jazzMic");

hideMicOnAir();

                if (newTrackJingleAudio === micAudio) {
                    newTrackJingleAudio = null;
                }

               
console.log("🎶 MUSIC STATUS AFTER MIC:", {
    paused: curr_track?.paused,
    ended: curr_track?.ended,
    volume: curr_track?.volume,
    currentTime: curr_track?.currentTime,
    duration: curr_track?.duration
});



 console.log("🎷 Jazz microphone finished.");
            }

            // Safety timeout
            const safetyTimer = setTimeout(() => {
                console.warn("⚠️ Jazz microphone timeout.");
                finishMic();
            }, 20000);

            micAudio.addEventListener(
                "ended",
                finishMic,
                { once: true }
            );

            micAudio.addEventListener(
                "error",
                finishMic,
                { once: true }
            );

            micAudio.play().catch(error => {
                console.warn("⚠️ Microphone playback failed:", error);
                finishMic();
            });

        }, delay);

        return;
    }

    // ========================================
    // 🎶 NORMAL JINGLES - ORIGINAL BEHAVIOR
    // ========================================

    console.log(
        "🎙️ Playing introduction:",
        nextSong.newJingle,
        "for",
        nextSong.name
    );

    // Stop previous music
    if (curr_track) {
        curr_track.pause();
    }

    const jingleAudio = new Audio(cleanURL(jinglePath));

    newTrackJingleAudio = jingleAudio;

    let finished = false;

    const safetyTimer = setTimeout(() => {
        console.warn("⚠️ Jazz introduction timeout.");
        finishJingle();
    }, 20000);

    function finishJingle() {

        if (finished) return;
        finished = true;

        clearTimeout(safetyTimer);

        jingleAudio.pause();

        if (newTrackJingleAudio === jingleAudio) {
            newTrackJingleAudio = null;
        }

        startJazzTrack();
    }

    jingleAudio.addEventListener(
        "ended",
        finishJingle,
        { once: true }
    );

    jingleAudio.addEventListener(
        "error",
        finishJingle,
        { once: true }
    );

    jingleAudio.play().catch(error => {
        console.warn("⚠️ Jazz introduction playback failed:", error);
        finishJingle();
    });
}




function seekTo() {
  seekto = curr_track.duration * (seek_slider.value / 100);
  curr_track.currentTime = seekto;
}

function setVolume() {

    curr_track.volume = volume_slider.value / 100;

    const volumeLabel =
        document.getElementById("volume-value");

    if (volumeLabel) {
        volumeLabel.textContent =
            "VOL " + volume_slider.value + "%";
    }

    const muteButton =
        document.getElementById("muteBtn");

    if (muteButton) {
        muteButton.textContent =
            volume_slider.value == 0 ? "🔇" : "🔊";
    }

    updateSpectrumVolume();
}
function updateSpectrumVolume() {
    if (!curr_track) return;

    console.log("Audio volume:", curr_track.volume);

    const bars = document.querySelectorAll('.spectrum span');

    bars.forEach(bar => {
        bar.style.transform =
            `scaleY(${Math.max(curr_track.volume, 0.1)})`;
    });
}
function seekUpdate() {
  let seekPosition = 0;
  if (!isNaN(curr_track.duration)) {
    seekPosition = curr_track.currentTime * (100 / curr_track.duration);
    seek_slider.value = seekPosition;

    let currentMinutes = Math.floor(curr_track.currentTime / 60);
    let currentSeconds = Math.floor(curr_track.currentTime - currentMinutes * 60);
    let durationMinutes = Math.floor(curr_track.duration / 60);
    let durationSeconds = Math.floor(curr_track.duration - durationMinutes * 60);

    if (currentSeconds < 10) { currentSeconds = "0" + currentSeconds; }
    if (durationSeconds < 10) { durationSeconds = "0" + durationSeconds; }
    if (currentMinutes < 10) { currentMinutes = "0" + currentMinutes; }
    if (durationMinutes < 10) { durationMinutes = "0" + durationMinutes; }

    curr_time.textContent = currentMinutes + ":" + currentSeconds;
    total_duration.textContent = durationMinutes + ":" + durationSeconds;
  }
}

loadTrack(track_index);

$(document).ready(function(){
  $("button").click(function(){
    $("#div1").fadeIn();
    $("#div2").fadeIn("slow");
    $("#div3").fadeIn(3000);
  });
});



$('.btn').click(function () {
  $(this).toggleClass("click");
});








// Keywords/folders you want to treat as jingles or non-music
const jingleFolders = [
  "jingle",
  "sunny ship",
  "voiceover",
  "pirate background",
  "reklame",
  "discjockeys",
  "effects",
  "games",
  "audio"
];

const getName = t => (t?.name || t?.title || t?.filename || String(t)).trim();
const getPath = t => (t?.path || "").trim().toLowerCase();

const totalTracks = trackList.length;

// Jingles: check if name or path contains any keyword
const jingles = trackList.filter(t => {
  const name = getName(t).toLowerCase();
  const path = getPath(t);
  return jingleFolders.some(keyword =>
    name.includes(keyword) || path.includes(keyword)
  );
});





















function stripAllParentheses(text) {
  if (!text) return "";
  return text.replace(/\([^)]*\)/g, "").trim();
}



// ----------------------------------------------------
// GLOBAL HELPERS
// ----------------------------------------------------

const badPaths = [
  "jingle",
  "jingles",
  "discjockeys",
  "sunny ship",
  "audio",
  "broadcast",
  "intro",
  "reklame",
  "sunny "
];

const excludedTypes = [
  "classic",
  "new",
  "12inch",
  "maxi"
];

function isExcludedPath(path) {
  const p = (path || "").toLowerCase();
  return badPaths.some(bad => p.includes(bad));
}

// ----------------------------------------------------
// LIVE LOG
// ----------------------------------------------------

function renderLiveLog(currentTrack) {

  const formatBadge = (track) => {
    if (!track.type) return "";
    return `<span class="badge badge-${track.type}">${track.type}</span>`;
  };

  const formatMood = (track) => {
    if (!track.mood) return "";
    return `<span class="mood mood-${track.mood}">${track.mood}</span>`;
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const path = (currentTrack.path || "").toLowerCase();
const hideCurrentTrack =
  badPaths.some(b => path.includes(b));

const nowLabel = document.getElementById("now");

if (nowLabel) {
  nowLabel.innerHTML = hideCurrentTrack
    ? "<span style='color:#D61F26;letter-spacing:4px;text-transform:uppercase;font-weight:600;'>ON AIR</span>"
    : "<span style='color:#D61F26;letter-spacing:4px;text-transform:uppercase;font-weight:600;'>CURRENT TRACK</span>";
}
  const record = document.getElementById("record");

  if (record) {
    record.style.display =
      isExcludedPath(path) ? "block" : "none";
  }

  const showVinyl = !isExcludedPath(path);

  const history = playedTracks
    .slice(0, -1)
    .filter(track => {
      const type = (track.type || "").toLowerCase();

      return (
        !isExcludedPath(track.path) &&
        !excludedTypes.includes(type)
      );
    })
    .reverse()
    .slice(0, 440);

  document.getElementById("now-playing-log").innerHTML = `
    <span style="color:#ffb300;">
      ${emphasizeKeywords(currentTrack.name)}
    </span>

    <span style="color:#FF2A2A;">
      by
    </span>

    <span style="color:#ffb300;">
      ${emphasizeKeywords(currentTrack.artist)}
    </span>

    ${formatBadge(currentTrack)}
    ${formatMood(currentTrack)}

    <br>

    ${showVinyl ? `<span id="vinyl-icon"></span>` : ""}
  `;

  document.getElementById("played-before-log").innerHTML =
    history.length > 0
      ? `
        <strong style="color:#FF2A2A;font-style:italic;">
          📻 PLAYED TRACKS
        </strong>

        <br><br>

        ${history
          .map((track, index) => `
            <div class="history-item">

              <span class="history-time" style="color:#999;">
                ${formatTime(track.playedAt)}
              </span>

              <span class="history-number"
                    style="color:#FF2A2A;font-weight:bold;text-shadow:0 0 6px #FF2A2A;">
                ${index + 1}
              </span>

              <span class="history-title">
                ${stripAllParentheses(track.name)}
              </span>

              <span style="color:#C0C0C0;">
                by
              </span>

              <span class="history-artist">
                ${emphasizeKeywords(
                  stripAllParentheses(track.artist)
                )}
              </span>

              ${formatBadge(track)}
              ${formatMood(track)}

            </div>
          `)
          .join("")}
      `
      : "";
}

// ----------------------------------------------------
// HAMBURGER MENU
// ----------------------------------------------------

function myFunction1() {

  const links = document.getElementById("myLinks");
  const icon = document.querySelector(".icon span");

  const isOpen = links.style.display === "block";

  if (isOpen) {

    links.style.display = "none";
    icon.style.opacity = "0";

    setTimeout(() => {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
      icon.style.opacity = "1";
    }, 150);

  } else {

    links.style.display = "block";
    icon.style.opacity = "0";

    setTimeout(() => {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
      icon.style.opacity = "1";
    }, 150);
  }
}

// ----------------------------------------------------
// TRACK COUNTER
// ----------------------------------------------------

function countUniqueTracks(list) {
  return new Set(list.map(track => track.path)).size;
}

const trackAmount = countUniqueTracks(trackList);

console.log("Unique tracks:", trackAmount);

// ----------------------------------------------------
// UPCOMING TRACKS
// ----------------------------------------------------

function showNextTracks() {

  let html = "";

  scheduledMp3Files
    .slice(track_index + 1)
    .filter(track => {

      if (!track.path) {
        console.error("Missing path:", track);
        return false;
      }

      return !isExcludedPath(track.path);

    })
    .slice(0, 5)
    .forEach((track, i) => {

      html += `
        <div>
          ${i + 1}. ${track.artist} - ${track.name}
        </div>
      `;

    });

  const container =
    document.getElementById("upcomingTracks");

  container.innerHTML = html;

  // detective test
  container.style.display = "none";
}





let upcomingVisible = false;

function toggleUpcomingTracks() {
    const container = document.getElementById("upcomingTracks");

    upcomingVisible = !upcomingVisible;

    container.style.display = upcomingVisible
        ? "block"
        : "none";

}

function toggleMute() {

    if (curr_track.volume > 0) {

        previousVolume = volume_slider.value;

        curr_track.volume = 0;
        volume_slider.value = 0;

        document.getElementById("volume-value").textContent =
            "VOL 0%";

        document.getElementById("muteBtn").textContent =
            "🔇";

    } else {

        volume_slider.value = previousVolume;
        curr_track.volume = previousVolume / 100;

        document.getElementById("volume-value").textContent =
            " " + previousVolume + "%";

        document.getElementById("muteBtn").textContent =
            "🔊";
    }

    updateSpectrumVolume();
}
// 🎙️ SUNNY JAZZRADIO MIC INDICATOR

function showMicOnAir() {
    const mic = document.getElementById("micOnAir");

    if (mic) {
        mic.classList.add("active");
    }
}

function hideMicOnAir() {
    const mic = document.getElementById("micOnAir");

    if (mic) {
        mic.classList.remove("active");
    }
}
