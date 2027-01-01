

 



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
let audioPlayer = document.createElement('audio');


window.addEventListener("DOMContentLoaded", () => {
 
   // build playlist UI
});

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


// ── Shuffle Helper ──
function fisherYatesShuffle(array) {
  let m = array.length, i;
  while (m) {
    i = Math.floor(Math.random() * m--);
    [array[m], array[i]] = [array[i], array[m]];
  }
  return array;
}




function adjustVolumeDynamically(audioElement, targetVolume = 0.8, maxThreshold = 1) {
  if (audioElement._volumeAdjusting) return; // prevent duplicates
  audioElement._volumeAdjusting = true;

  const tolerance = 0.01;
  const step = 0.01;
  const interval = setInterval(() => {
    if (Math.abs(audioElement.volume - targetVolume) <= tolerance) {
      clearInterval(interval);
      audioElement._volumeAdjusting = false;
      return;
    }
    if (audioElement.volume < targetVolume) {
      audioElement.volume = Math.min(maxThreshold, audioElement.volume + step);
    } else {
      audioElement.volume = Math.max(0, audioElement.volume - step);
    }
  }, 100); // adjust every 100ms
}


// --- Helpers ---
const purifyTrack = (track) => ({
  ...track,
  timeCategory: track.timeCategory?.trim().toLowerCase(),
  mood: track.mood?.trim().toLowerCase(),
  artist: track.artist?.trim(),
  name: track.name?.trim()
});

// letop staat ook nog onderin!  isOrderedCategory


function buildPlaylist(tracks) {
  // All categories that should be ordered by part
  const orderedCategories = [
    "love",
    "soulshow",
    "special-cast",
    "special-mix",
    "special",
    "mixinglondon",
    "ministry",
    "frankiebones",
    "divine",
"nouveau",
"acid",
  "preston",
"annual",
"clubbers"
];

  // Clean up category strings (removes ALL weird spaces)
  const clean = str =>
    String(str)
      .toLowerCase()
      .replace(/\s+/g, "")     // remove normal spaces, tabs, newlines
      .replace(/\u00A0/g, ""); // remove non-breaking spaces

  // ORDERED tracks (must match category + have part)
  const ordered = tracks
    .filter(t => orderedCategories.includes(clean(t.timeCategory)))
    .filter(t => t.part !== undefined && t.part !== null)
    .sort((a, b) => Number(a.part) - Number(b.part));

  // NORMAL tracks (everything else)
  const normal = tracks
    .filter(t => !orderedCategories.includes(clean(t.timeCategory)))
    .sort(() => Math.random() - 0.5);

  return [...ordered, ...normal];
}






// Define your track list with time categories
let trackList = [
  



  



























































































































{
     name: "Live!",
    artist: "Jenny Preston",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jeny%20Preston01.mp3",
    part: 1,
    timeCategory: "preston"
},

{
    name: "Live!",
    artist: "Jenny Preston",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jeny%20Preston02.mp3",
    part: 2,
    timeCategory: "preston"
},

{
     name: "Live!",
    artist: "Jenny Preston",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jeny%20Preston03.mp3",
    part: 3,
    timeCategory: "preston"
},

{
    name: "Live!",
    artist: "Jenny Preston",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jeny%20Preston04.mp3",
    part: 4,
    timeCategory: "preston"
},

{
    name: "Live!",
    artist: "Jenny Preston",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jeny%20Preston05.mp3",
    part: 5,
    timeCategory: "preston"
},











//Ministry Of Sound Clubbers (2006)





{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry Of Sound - Clubbers (2006).mp3",
       part: 1,
 timeCategory: "clubbers",
volumeBoost: 2.5
},


{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20062.mp3",
       part: 2,
 timeCategory: "clubbers",
volumeBoost: 2.5
},


{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20063.mp3",
       part: 3,
 timeCategory: "clubbers",
volumeBoost: 2.5
},



{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20064.mp3",
       part: 4,
 timeCategory: "clubbers",
volumeBoost: 2.5
},



{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20065.mp3",
       part: 5,
 timeCategory: "clubbers",
volumeBoost: 2.5
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnyhotradio.com/muziek/discjockeys/Female dj3.mp3",
   timeCategory: " clubbers",
volumeBoost: 1.0,
part: 6
},

{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20066.mp3",
       part:7,
 timeCategory: "clubbers",
volumeBoost: 2.5
},


{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20067.mp3",
       part: 8,
 timeCategory: "clubbers",
volumeBoost: 2.5
},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnyhotradio.com/muziek/discjockeys/Female dj4.mp3",
   timeCategory: "clubbers",
volumeBoost: 1.0,
part: 9
},

{
     name: "   Clubbers (2006)",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ministry of Sound - Clubbers guide Summer 20068.mp3",
       part: 10,
 timeCategory: "clubbers",
volumeBoost: 2.5
},
















//Selena Faider 



{
     name: "  Live from Paris",
    artist: "Selena Faider",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Selena Faider - Live from Paris01.mp3",
       part: 1,
 timeCategory: "Faider"

},


{
     name: "  Live from Paris",
    artist: "Selena Faider",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Selena Faider - Live from Paris02.mp3",
       part: 2,
 timeCategory: "Faider"

},


{
     name: "  Live from Paris",
    artist: "Selena Faider",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Selena Faider - Live from Paris03.mp3",
       part: 3,
 timeCategory: "Faider"

},

















{
     name: " Live!",
    artist: "Sam Divine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sam Divine 01 - Live.mp3",
       part: 4,
 timeCategory: "Faider"

},


{
     name: " Live!",
    artist: "Sam Divine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sam Divine 02 - Live.mp3",
         part: 5,
timeCategory: "Faider"

},


{
     name: " Live!",
    artist: "Sam Divine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sam Divine 03 - Live.mp3",
        timeCategory: "Faider",
 part:6
},


{
     name: " Live!",
    artist: "Sam Divine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sam Divine 04 - Live.mp3",
    timeCategory: "Faider",  
part:7
},

{
     name: " Live!",
    artist: "Sam Divine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sam Divine 05 - Live.mp3",
        timeCategory: "Faider",
part:8
},














//millintens

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/jingles/sunny dance jingle.mp3",
        timeCategory: "millintens"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "millintens"
},



{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/discjockeys/40 in jingle.mp3",
     timeCategory: "millintens"
},

{
    name: "  Sandstorm",
    artist: "Darude",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Darude - Sandstorm.mp3",
     timeCategory: "millintens",
year: 2000
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/jingles/Sunny radio jingle3.mp3",
       timeCategory: "millintens"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/jingles/Sunny radio jingle4.mp3",
        timeCategory: "millintens"
},
{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnyhotradio.com/muziek/discjockeys/Female dj3.mp3",
   timeCategory: " millintens",
volumeBoost: 1.0,
part: 6
},

{
    name: " Hey Hey Original",
    artist: "Dennis Ferrer",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Dennis Ferrer- Hey Hey original.mp3",
    timeCategory: "millintens",
    volumeBoost: 0.15,
quickFade: true,
year: 2010
},


{
    name: "  Cry for You ",
    artist: " September  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/September - Cry for You.mp3",
    timeCategory: "millintens",
    volumeBoost: 0.45,
year: 2006

},



{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
         timeCategory: "millintens"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
      timeCategory: "millintens"
},





{
    name: " Titanium feat. Sia (2001) ",
    artist: " David Guetta ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/David Guetta - Titanium feat. Sia (milli).mp3",
       timeCategory: "millintens",
  isLoud: true,          
  loudnessValue: 0.80,
year: 2001
},





{
    name: "This Is What It Feels Like ",
    artist: " Armin Van Buuren ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Armin Van Buuren - This Is What It Feels Like (2013).mp3",
       timeCategory: "millintens",
  year: 2013,
  isNew: true,

    newJingle: "track3"


},




{
    name: "  Ducksauce",
    artist: "Barbara Streisand",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Barbara Streisand - Ducksauce.mp3",
       timeCategory: "millintens",
  year: 2010
},



{
    name: "  Don't Mess With My Man",
    artist: "Lucy Pearl ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Lucy Pearl - Don't Mess With My Man.mp3",
    timeCategory: "millintens",
   year:2000
},



{
    name: "   The Launch (2000) ",
    artist: "DJ Jean",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/DJ Jean - The Launch (2000).mp3",
    timeCategory: "millintens",
   year:2000
},




{
    name: "   God Is A DJ (2000) ",
    artist: "Faithless",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Faithless - God Is A DJ (2000).mp3",
    timeCategory: "millintens",
   year:2000,
volumeBoost: 1.0
},







{
    name: "    Something (2001)",
    artist: "Lasgo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Lasgo - Something (2001).mp3",
    timeCategory: "millintens",
  year:2001
},

{
    name: "  Turn Around (2000)",
    artist: "Phats & Small",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Phats & Small - Turn Around (2000)milli.mp3",
    timeCategory: "millintens",
   year:2000
},


{
    name: " The Bongo Song (2000)",
    artist: "Safri Duo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Safri Duo - The Bongo Song (2000)milli.mp3",
    timeCategory: "millintens",
   year:2000
},

{
    name: " U Sure Do (2000)",
    artist: "Strike  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Strike - U Sure Do (2000).mp3",
    timeCategory: "millintens",
   year:2000
},


{
    name: "A Long Walk ",
    artist: "Jill Scott  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jill Scott A Long Walk.mp3",
year:2000,
 timeCategory: "millintens",
volumeBoost: 2.00

},




{
    name: " Love holds No limit",
    artist: "Full Flava  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Full Flava - Love holds no limit.mp3",
       playcount: 0,
    timeCategory: "millintens",
  volumeBoost: 0.10,
year: 2006
},





{
    name: " Sunrise (12inch)",
    artist: "Simply Red   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Simply Red - Sunrise (Extended).mp3",
    timeCategory: "millintens",
  year: 2003

},




{
    name: "  Loverboy (remix)",
    artist: "Mariah Carey",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Mariah Carey - Loverboy (remix).mp3",
    timeCategory: "millintens",
   year:2009
},



{
    name: "  The Bomb ",
    artist: "The Bucketheads",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/The Bucketheads - The Bomb (2013).mp3",
    timeCategory: "millintens",
   year:2013
},






{
    name: " Crazy In Love (2003)",
    artist: "Beyonce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Beyonce - Crazy In Love.mp3",
    timeCategory: "millintens",
  volumeBoost: 0.10,
year: 2003

},



{
    name: "Little L",
    artist: "Jamiroquaii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Jamiroquaii - Little L.mp3",
    quickFade: true,
  timeCategory: "millintens",
year:2001

},

{
    name: " Lose Yourself To Dance  ",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Lose Yourself To Dance.mp3",
    timeCategory: "millintens",
     quickFade: true,
year:2013,
 volumeBoost: 0.25,
    playcount: 0
},


{
    name: "  When You touch me",
    artist: "Freemasons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - When You touch me.mp3",
    timeCategory: "millintens",
   isLoud: true,          
  loudnessValue: 0.80,
   year:  2007

},






{
    name: "Mesmerized (12inch)",
    artist: "Freemasons",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons  - Mesmerized.mp3",
      timeCategory: "millintens",
  year: 2005
},


{
    name: "Un Momento",
    artist: "Inna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Inna - Un Momento.mp3",
      timeCategory: "millintens",
isLoud: true,          
  loudnessValue: 0.75,
  year: 2011
},


{
    name: "Switch",
    artist: "Iggy Azalea ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Iggy Azalea - Switch.mp3",
    timeCategory: "millintens",
year: 2017

},

{
     name: " Don't Be Afraid",
    artist: "Diplo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Diplo & Damian Lazarus - Don't be afraid.mp3",
    timeCategory: "millintens",
   year: 2017
},


{
    name: " Kiss It Better (2016)",
    artist: "Rihanna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Rihanna - Kiss It Better (2016).mp3",
    year: 2016,
    timeCategory: "millintens"
},



{
     name: "  1 Thing",
    artist: " Amerie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Amerie - 1 Thing.mp3",
           timeCategory: "millintens",
   year:2005
},


{
     name: " Hot In Herre",
    artist: " Nelly  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nelly - Hot In Herre.mp3",
          timeCategory: "millintens",
    year:2002
},

{
    name: "Hideaway",
    artist: "Kiesza  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Kiesza - Hideaway.mp3",
               timeCategory: "millintens",
   year:2014,
volumeBoost: 0.45
},


{
    name: "Juice",
    artist: "Lizzo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Lizzo2 - Juice.mp3",
         timeCategory: "millintens",
    year: 2019
},

{
    name: "  Finish Line",
    artist: "Yasmin",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Yasmin- Finish Line.mp3",
    year: 2011,
          timeCategory: "millintens"
},

{
    name: "  Watchin'(2011)",
    artist: "Freemasons  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - Watchin'.mp3",
   year: 2011,
         timeCategory: "millintens"

},



{
    name: "  Lucky Star (2000)  ",
    artist: "Superfunk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Superfunk - Lucky Star.mp3",
         timeCategory: "millintens",
 year: 2000
},



{
    name: "Round Round (2002)",
    artist: "Sugababes",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Sugababes - Round Round.mp3",
             timeCategory: "millintens",
year: 2002
},


{
    name: "Was That All That Was",
    artist: "Carleen Anderson",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Carleen Anderson - Was that all that was.mp3",
         timeCategory: "millintens",
  quickFade: true,
year: 2007
},


{
    name: "  Rain Down Love",
    artist: "Siedah Garret ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Siedah Garret - Rain down Love.mp3",
          timeCategory: "millintens",
year:2006
},
{
     name: " Chained To The Rhythm  ",
    artist: "Katy Perry ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Katy Perry - Chained To The Rhythm.mp3",
           timeCategory: "millintens",
     quickFade: true,
    volumeBoost: 0.55,
  year: 2017
},



{
    name: "  Crucify",
    artist: "Emma Hewitt ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Emma Hewitt - Crucify (Richi Remix).mp3",
         timeCategory: "millintens",
year:2012
},


{
    name: "Spinning Around",
    artist: "Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Kylie Minogue - Spinning Around.mp3",
           timeCategory: "millintens",
    year:2000
},

{
    name: "Doing It",
    artist: "Rita Ora",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Rita Ora - Doing It.mp3",
          timeCategory: "millintens",
quickFade: true,
  year: 2014
},

{
  
    name: "Apologize",
    artist: "Timbaland",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Timbaland - Apologize.mp3",
         timeCategory: "millintens",
year:2007


},



{
    name: " Gonna Get Over You",
    artist: "Full Flava  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Full Flava - Gonna get over you.mp3",
         timeCategory: "millintens",
year: 2011,
quickFade: true
},



{
    name: "Classic",
    artist: "The Knocks",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Knocks - Classic.mp3",
         timeCategory: "millintens",
volumeBoost: 0.50,
year:2016
},


{
    name: "Touch Me ",
    artist: "Rui Da Silva (2007)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Rui da Silva - Touch Me.mp3",
    year:2007,
         timeCategory: "millintens",
  quickFade: true
},




{
  
    name: "Good Form",
    artist: "Nicki Minaj ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nicki Minaj - Good Form.mp3",
         timeCategory: "millintens",
  year: 2018
},






{
    name: "Love On My Mind (2005) ",
    artist: "Freemasons",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Freemasons - Love on my mind.mp3",
           timeCategory: "millintens",
   year:2005,
volumeBoost: 0.10
},



{
     name: "A Pain That I'm Used To",
    artist: "Depeche Mode",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/A Pain That I'm Used To (Jacques Lu Cont Remix).mp3",
         timeCategory: "millintens",
quickFade: true,
  volumeBoost:2.0,
year: 2005
},






{
    name: "My Love",
    artist: "Route 94 ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Route 94 - My Love.mp3",
             timeCategory: "millintens",
   year:  2014

},




{
     name: " Lady",
    artist: "Modjo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Modjo - Lady.mp3",
         timeCategory: "millintens",
  volumeBoost: 0.30,
year: 2000
},




{
    name: "  Keep The Fire Burnin'",
    artist: "Freemasons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - Keep the fire burnin'.mp3",
         timeCategory: "millintens",
  year: 2008
},

/*
{
    name: " Summer",
    artist: "Calvin Harris  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Calvin Harris - Summer.mp3",
          timeCategory: "millintens",
year: 2014
},
*/

{
    name: " Ghetto Feeling  ",
    artist: "Man Go Funk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Man Go Funk - Ghetto Feeling.mp3",
   year:2018,
        timeCategory: "millintens"
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/reklame/reklame1.mp3",
      timeCategory: "millintens"
},


{
    name: " Allright",
    artist: " Jennifer Lopez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jennifer Lopez - Allright.mp3",
           timeCategory: "millintens",
year:2004
},
 
{
    name: "   One More Time (2001)",
    artist: "Daft Punk  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - One More Time.mp3",
    year:2001,
         timeCategory: "millintens",
  quickFade: true,
  volumeBoost: 0.40
},

{
    name: "The Weekend",
    artist: "Michael Gray  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://Sunnydanceoldies04.netlify.app/Michael Gray - The weekend.mp3",
  eq: { bass: 1, mid: 2, treble: +1 } ,
volumeBoost: 1.35,
         timeCategory: "millintens",
year: 2004
},


{
    name: "  Paul Van Dyk",
    artist: "For An Angel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/For an Ange l- Paul van Dyk.mp3",
     year:2009,
         timeCategory: "millintens"
},

{
    name: "  Make Me ",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Janet Jackson - Make Me.mp3",
    year: 2009,
         timeCategory: "millintens"

},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/reklame/reklame.mp3",
          timeCategory: "millintens"
},

{
    name: " You See The Trouble  ",
    artist: "Black Legend ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/You see the trouble with me - Black Legend.mp3",
         timeCategory: "millintens",
  year: 2000
},



{
    name: " Music Is My Way Of Life",
    artist: "Full Flava ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Music is my way of life - Full flava.mp3",
         timeCategory: "millintens",
     quickFade: true,
  volumeBoost: 0.50,
  year: 2007
},









{
    name: "Your Addiction",
    artist: "Nightclub ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Nightclub - Your Addiction.mp3",
         timeCategory: "millintens",
    year: 2018
},


{
    name: "One Kiss",
    artist: "Dua lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Dua lipa - One Kiss.mp3",
         timeCategory: "millintens",
   year: 2018
},



{
    name: " Who Is She 2 U",
    artist: "Brandy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Brandy - Who is she 2 U.mp3",
    year: 2004,
         timeCategory: "millintens"

},



{
    name: "Boogie2nite",
    artist: "Booty Luv",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Booty luv - Boogie2nite.mp3",
         timeCategory: "millintens",
    isLoud: true,
loudnessValue: 0.90,
year: 2002
},



{
     name: " Umbrella ",
    artist: "Rihanna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rihanna - Umbrella.mp3",
                timeCategory: "millintens",
year:2007
},




{
     name: "Be The One ",
    artist: "Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dua Lipa - Be the One.mp3",
         timeCategory: "millintens",
year:2017
},




 {
     name: " Sound Of A Woman ",
    artist: "Kiesza ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - Sound Of A Woman.mp3",
 year: 2014,
timeCategory: "millintens"

},




{
    name: "Show It To Me",
    artist: "Nightclub ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Nightclub - Show it to me.mp3",
    timeCategory: "millintens",
year: 2016

},

{
     name: "  Happy",
    artist: " Pharell Williams",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Pharell Williams - Happy.mp3",
             timeCategory: "millintens",
volumeBoost:1.30,
   year: 2013
},


 {
     name: "Giant In My Heart ",
    artist: "Kiesza  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - Giant In My Heart.mp3",
 volumeBoost: 1.5,
   timeCategory: "millintens",
year: 2014
},




// Sunny Dance 80 s mix



{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 01.mp3",
   timeCategory: "disco",
part: 1

},






{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 02.mp3",
   timeCategory: "disco",
part: 2
},


{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 03.mp3",
   timeCategory: "disco",
part: 3
},





{
     name: "  Sunny Dance",
    artist: "80's Mix  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/80 mix 04.mp3",
   timeCategory: "disco",
part: 4

},



















// DJ Joris




{
     name: "  Sunny Dancemix",
    artist: "Joris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/specialmix01.mp3",
   timeCategory: "acid",
volumeBoost: 4.0,

part: 1

},




{
     name: "  Sunny Dancemix",
    artist: "Joris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/specialmix02.mp3",
   timeCategory: "acid",
volumeBoost: 4.0,
part: 2

},



{
     name: "  Sunny Dancemix",
    artist: "Joris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/specialmix03.mp3",
   timeCategory: "acid",
volumeBoost: 4.0,
part: 3

},







{
     name: "  Sunny Dancemix",
    artist: "Joris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/specialmix04.mp3",
   timeCategory: "acid",
volumeBoost: 4.0,
part: 4

},





// DJ Marcello





{
    name: "Marcello Live IT ",
    artist: " DJ Marcello ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Marcello Live IT01.mp3",
      timeCategory: "acid",
part: 5


},



{
    name: "Marcello Live IT ",
    artist: " DJ Marcello ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Marcello Live IT02.mp3",
    timeCategory: "acid",
part: 6

},


{
    name: "Marcello Live IT ",
    artist: " DJ Marcello ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Marcello Live IT03.mp3",
    timeCategory: "acid",
part: 7

},






{
    name: "Marcello Live IT ",
    artist: " DJ Marcello ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Marcello Live IT04.mp3",
   timeCategory: "acid",
part: 8
},













//ballads


{
    name: "  Right My Wrongs",
    artist: "Jastin Martin ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jastin Martin - Right My Wrongs.mp3",
     isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",
 timeCategory: "ballads",
micIntro: true,
micDelay: 4000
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
    name: "   Un-break my heart",
    artist: "Toni Braxton",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Toni Braxton - Un-break my heartlos.mp3",
year: 1980,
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
 year: 2026

},





{
    name: "Lovely Day",
    artist: "Bill Withers",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovey Day ((strictly).mp3",
      year: 1977,
     isNew: true,
    newJingle: "track7",
    jingleTiming: "delayed",
quickFade: true,
  
micIntro: true,
micDelay: 3000,
timeCategory: "ballads"

  
},





{
    name: "Return Of The Mack (12inch) ",
    artist: "Mark Morrison",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mark Morrison - Return of the mack.mp3",
               year: 1996,
timeCategory: "ballads",
      isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed",

micIntro: true,
micDelay: 2000,
volumeBoost: 0.10


},






{
    name: "A Woman Needs Love",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - A woman needs love.mp3",
          timeCategory: "ballads",
        isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",
 quickFade: true,
  volumeBoost: 3.0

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
    name: "  You Lost Me Forever ",
    artist: "Morgan Luna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Morgan Luna - You Lost Me Forever (new).mp3",
     timeCategory: "ballads",
  year: 2026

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
    volumeBoost: 2.00
  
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
       isNew: true,
    
newJingle: "track9",
    jingleTiming: "delayed",
timeCategory: "ballads",
volumeBoost: 3.5
},



{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/reklame/reklame1.mp3",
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
         isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",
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
       isNew: true,
    newJingle: "track7",
    jingleTiming: "delayed",
timeCategory: "ballads",
 playcount: 0,        // start at zero
    volumeBoost: 2.5     // target volume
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
       isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed",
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
         isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",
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
    name: "Hours and Hours",
    artist: "Muni Long ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Muni Long - Hours and Hours.mp3",
       timeCategory: "ballads"
},





//special



{
     name: " From His Studio (Live) ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio01.mp3",
    timeCategory: "special",
volumeBoost:2.5,
  part: 1,
 playcount: 0
},


{
     name: "From His Studio( Live)  ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio02.mp3",
    timeCategory: "special",
volumeBoost:2.5,
   part: 2, 
playcount: 0
},






{
     name: "From His Studio (Live)  ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio03.mp3",
    timeCategory: "special",
volumeBoost:2.5,
   part: 3, 
playcount: 0
},





{
     name: "From His Studio (Live)  ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio04.mp3",
    timeCategory: "special",
volumeBoost:2.5,
   part: 4, 
playcount: 0
},




{
     name: "From His Studio (Live)  ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio05.mp3",
    timeCategory: "special",
volumeBoost:2.5,
   part: 5, 
playcount: 0
},



{
     name: "From His Studio (Live)  ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio06.mp3",
    timeCategory: "special",
volumeBoost:2.5,
   part: 6, 
playcount: 0
},




{
     name: "From His Studio (Live)  ",
    artist: "Sonny Fodera ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera - Live From His Studio07.mp3",
    timeCategory: "special",
volumeBoost:2.5,
   part: 7, 
playcount: 0
},






//Nouveau Disco




{
  
    name: " Nouveau Disco",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 01.mp3",
  timeCategory: " nouveau",
volumeBoost: 1.0,
eq: { bass: 0, mid: 2, treble: +1 },
part: 1
},






{
  
    name: " Nouveau Disco  ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 02.mp3",
  timeCategory: " nouveau",
volumeBoost: 1.0,
eq: { bass: 0, mid: 2, treble: +1 },
part: 2
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
   timeCategory: " nouveau",
volumeBoost: 1.0,
part: 3
},











{
  
    name: " Nouveau Disco  ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 03.mp3",
   timeCategory: " nouveau",
     quickFade: true,
 volumeBoost: 1.0,
   eq: { bass: 0, mid: 2, treble: +1 },
part: 4
},




{
  
    name: " Nouveau Disco ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 04.mp3",
  timeCategory: " nouveau",
     quickFade: true,
    volumeBoost: 1.0,
   eq: { bass: 0, mid: 2, treble: +1 },
part: 5
},


{
  
    name: " Nouveau Disco ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 05.mp3",
  timeCategory: " nouveau",
     quickFade: true,
    volumeBoost: 1.0,
   eq: { bass: 0, mid: 2, treble: +1 },
part: 6
},










//Tomorrowland Monika Kruse







{
     name: "Tomorrowland (live)",
    artist: "Monika Kruse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Monika Kruse - Tomorrowland 2015 01.mp3",
    timeCategory: "love",

  eq: { bass: 2, mid: 3, treble: 3 } ,
volumeBoost:1.0,
   playcount: 0,
part: 1
},


{
     name: "Tomorrowland (live) ",
    artist: "Monika Kruse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Monika Kruse - Tomorrowland 2015 02.mp3",
    timeCategory: "love",
part: 2,

volumeBoost:1.0,
   playcount: 0
},
{
     name: "Tomorrowland (live) ",
    artist: "Monika Kruse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Monika Kruse - Tomorrowland 2015 03.mp3",
    timeCategory: "love",
part: 3,
volumeBoost:1.0,
   playcount: 0
},

{
     name: "Tomorrowland (live) ",
    artist: "Monika Kruse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Monika Kruse - Tomorrowland 2015 04.mp3",
    timeCategory: "love",
part: 4,
volumeBoost:1.0,
   playcount: 0
},

{
     name: "Tomorrowland (live) ",
    artist: "Monika Kruse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Monika Kruse - Tomorrowland 2015 05.mp3",
    timeCategory: "love",
part: 5,
  eq: { bass: 2, mid: 3, treble: 3 } ,
volumeBoost:1.0,
   playcount: 0
},


{
     name: "Tomorrowland (live) ",
    artist: "Monika Kruse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Monika Kruse - Tomorrowland 2015 06.mp3",
    timeCategory: "love",
part: 6,
  eq: { bass: 2, mid: 3, treble: 3 } ,
volumeBoost:1.0,
   playcount: 0
},















































{
     name: "(Live) Mix   ",
    artist: "Corne Klijn",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Corne Kleyns- Live Mix 01.mp3",
    timeCategory: "special-mix",
part: 1,
volumeBoost:0.50
},


{
     name: " (Live) Mix ",
    artist: "Corne Klijn",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Corne Kleyns- Live Mix 022.mp3",
    timeCategory: "special-mix",
volumeBoost:0.50,
part: 2
},













{
    name: "Bob Sinclair (Live) ",
    artist: " From Paris ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies09.netlify.app/Bob Sinclar (live) - From Paris 01.mp3",
       timeCategory: "special-mix",
part: 3,
volumeBoost:0.60
},



{
    name: "Bob Sinclair (Live) ",
    artist: "From Paris",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies09.netlify.app/Bob Sinclair - Live from Paris3.mp3",
       timeCategory: "special-mix",
part: 4,
volumeBoost:0.60
},

{
    name: "Bob Sinclair (Live) ",
    artist: " From Paris",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies09.netlify.app/Bob Sinclair - Live from Paris4.mp3",
       timeCategory: "special-mix",
volumeBoost:0.60,
part: 5
},






















































{
     name: " From His Garden (Live) ",
    artist: "Steve Ferrera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Steve Ferrera- live from his garden01.mp3",
    timeCategory: "special",
part: 1
},





{
     name: "  From His Garden (Live)  ",
    artist: "Steve Ferrera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Steve Ferrera- live from his garden02.mp3",
    timeCategory: "special",
part: 2
},



{
     name: " From His Garden (Live) ",
    artist: "Steve Ferrera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Steve Ferrera- live from his garden03.mp3",
    timeCategory: "special",
part: 3
},


{
     name: "  From His Garden (Live) ",
    artist: "Steve Ferrera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Steve Ferrera- live from his garden04.mp3",
    timeCategory: "special",
part: 4
},





{
     name: "  From His Garden (Live) ",
    artist: "Steve Ferrera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Steve Ferrera- live from his garden05.mp3",
    timeCategory: "special",
part: 5
},














//special-cast









{
     name: "  Manchester (Live)  ",
    artist: "Sonny Fodera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Sonny Fodera - Live Manchester (2023).mp3",
    timeCategory: "special-cast",
  eq: { bass: 0, mid: 0, treble: +1 } ,
volumeBoost: 1.0,
part: 1
},




{
     name: "  Manchester (Live)  ",
    artist: "Sonny Fodera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Sonny Fodera - Live Manchester (2023) 02.mp3",
    timeCategory: "special-cast",
  eq: { bass: 0, mid: 0, treble: +1 } ,
volumeBoost: 1.0,
part: 2
},





{
     name: " Manchester (Live)  ",
    artist: "Sonny Fodera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Sonny Fodera - Live Manchester (2023) 03.mp3",
   timeCategory: "special-cast",
  eq: { bass: 0, mid: 0, treble: +1 } ,
volumeBoost: 1.0,
part: 3
},


{
     name: "  Manchester (Live)  ",
    artist: "Sonny Fodera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Sonny Fodera - Live Manchester (2023) 04.mp3",
    timeCategory: "special-cast",
  eq: { bass: 0, mid: 0, treble: +1 } ,
volumeBoost: 1.0,
part: 4
},


{
     name: " Manchester (Live)  ",
    artist: "Sonny Fodera",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Sonny Fodera - Live Manchester (2023) 05.mp3",
    timeCategory: "special-cast",
  eq: { bass: 0, mid: 0, treble: +1 } ,
volumeBoost: 1.0,
part: 5
},



//annual



{
       name: "  Annual ",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Ministry - Annual01.mp3",
     timeCategory: "annual",
volumeBoost: 2.5,
part: 1
},







{
      name: "  Annual  ",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Ministry - Annual02.mp3",
     timeCategory: "annual",
volumeBoost:   2.5,
part: 2
},







{
    name: "  Annual",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Ministry - Annual03.mp3",
     timeCategory: "annual",
volumeBoost:   2.5,
part: 3
},






{
    name: "  Annual ",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Ministry - Annual04.mp3",
     timeCategory: "annual",
volumeBoost:   2.5,
part: 4
},








{
   name: "  Annual",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Ministry - Annual05.mp3",
     timeCategory: "annual",
volumeBoost:   2.5,
part: 5
},






{
      name: "  Annual",
    artist: "Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Ministry - Annual06.mp3",
     timeCategory: "annual",
volumeBoost:   2.5
},













//Fat Tony



{
     name: " (Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London01.mp3",
    timeCategory: "mixinglondon",
part: 1

},


{
     name: " (Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London02.mp3",
    timeCategory: "mixinglondon",
part: 2
},



{
     name: " (Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London03.mp3",
    timeCategory: "mixinglondon",
part: 3
},



{
     name: " (Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London04.mp3",
    timeCategory: "mixinglondon",
part: 4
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
    path: "https://sunnyhotradio.com/muziek/jingles/sunny dance jingle.mp3",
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




























//strictly seventies show




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
       timeCategory: "seventies"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
        timeCategory: "seventies"
},


{
     name: "I Can Let Go",
    artist: "EWF ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/EWF I Can Let Go.mp3",
       quickFade: true,
 timeCategory: "seventies",
volumeBoost: 1.5
},



{
     name: "Sweet Lucy",
    artist: "Raoul de Souza ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Raoul de Souza - Sweet Lucy(strict).mp3",
       quickFade: true,
 timeCategory: "seventies",
volumeBoost: 3.30,
year: 1977
},






{
    name: "Heart Of Glass",
    artist: "Blondie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/Blondie Heart Of Glass.mp3",
   timeCategory: "seventies",
     quickFade: true,
   year: 2026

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
      timeCategory: "seventies",
  quickFade: true,
volumeBoost: 0.70
},



{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
     timeCategory: "seventies"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
        timeCategory: "seventies"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
         timeCategory: "seventies"
},


{
    name: " Grooveline",
    artist: "Heatwave",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Heatwave - Grooveline.mp3",
   timeCategory: "seventies",
year: 1978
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
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
        timeCategory: "seventies"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
     timeCategory: "seventies"
},

{
    name: "    Dance (Do What You Wanna Do) ",
    artist: " The Sun  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Sun - Dance (Do What You Wanna Do).mp3",
    timeCategory: "seventies",
   year: 1978,
   isLoud: true,          
     loudnessValue: 0.82,    
     quickFade: true,
        isNew: true,
    newJingle: "track3"
},

{
    name: "   Ugly Ego (classic)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Cameo - Ugly Ego.mp3",
   year: 1978,
timeCategory: "seventies",
 quickFade: true,
volumeBoost:0.10
},


{
    name: "   Just A Touch (1979) ",
    artist: "Slave ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Slave - Just A Touch (1979).mp3",
       timeCategory: "seventies",
year: 1979,
quickFade: true
  
},


{
     name: "Night Fever",
    artist: "Beegees",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Beegees Night fever.mp3",
     quickFade: true,
 timeCategory: "seventies",
volumeBoost: 0.90
},


{
     name: "You Should be Dancin' ",
    artist: "Beegees",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Beegees - You Should be Dancin' (strictly).mp3",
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
     name: " Disco Inferno (maxi)",
    artist: "Trammps",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Trammps - Disco Inferno (maxi) strictly.mp3",
    timeCategory: "seventies",
 volumeBoost: 0.90
},





{
    name: "Bill Withers",
    artist: "Lovely Day",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bill Withers - Lovey Day ((strictly).mp3",
      year: 1977,
 quickFade: true,
  timeCategory: "seventies"

  
},





{
    name: " Nutbush City",
    artist: "Ike & Tina Turner",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ike & Tina Turner - Nutbush City.mp3",
      year: 1977,
 quickFade: true,
  timeCategory: "seventies"

  
},





{
    name: "Dance Across The Floor",
    artist: "Jimmy Bo Horne",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Jimmy Bo Horne - Dance Across The Floor (strictly).mp3",
    year: 1978,
   timeCategory: "seventies"

  
},


{
    name: " Aint No Stoppin'",
    artist: "MC Fadden ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/MC Fadden - Aint No Stoppin'(strictly.mp3",
       year: 1979,
timeCategory: "seventies"

  
},

{
    name: "Thats The Way",
    artist: "KC and The Sunshine Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/K C and The Sunshine Band - Thats The Way (1975).mp3",
     year: 1975,
   timeCategory: "seventies"

  
},

{
    name: "I Want Your Love",
    artist: "Chic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic - I Want Your Love ((strictly).mp3",
        year: 1978,
  timeCategory: "seventies"

  
},

{
    name: " I Gotta Keep Dancin'",
    artist: "Carrie Lucas",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Carrie Lucas -I Gotta Keep Dancin''.mp3",
       year: 1977,
   timeCategory: "seventies"

  
},

{
    
    name: "Lady Bug",
    artist: "Bumblebee Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bumblebee Unlimited - Lady Bug.mp3",
      timeCategory: "seventies",
volumeBoost: 1.50
},







{
    
    name: " San Salvador (1979)",
    artist: "Azoto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Azoto - San Salvador.mp3",
      timeCategory: "seventies",
volumeBoost: 0.20

},



{
    name: " Ai No Corrida",
    artist: "Chaz Jankel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chaz Jankel - Ai No Corrida.mp3",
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
    name: " Sunshine Hotel",
    artist: "Richard T Bear ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Richard T Bear - Sunshine Hotel.mp3",
       timeCategory: "seventies"

  
},


{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 
 timeCategory: "seventies"

},




{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 
 timeCategory: "seventies"

},


{
     name: "Welcome! todays program☀️",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
 
 timeCategory: "seventies"

},


{
    name: "Welcome!",
    artist: "Sunny Danceradio  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
 timeCategory: "seventies"

},




{
    name: " Black Sun 1978) ",
    artist: "The Far Out Orchestra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/The far out monster orchestra - Black sun.mp3",
    year: 1978,
  timeCategory: "seventies",
 volumeBoost: 0.15
},



{
    name: "Sunny (ruud remix)",
    artist: "Boney M  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Boney M - Sunny.mp3",
 quickFade: true,
timeCategory: "seventies",
  volumeBoost: 0.16
},



{
    name: " Bounce Skate Roll (12inch) ",
    artist: "Vaughan  Mason & Crew",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Vaughan  Mason & Crew - Bounce skate roll.mp3",
 quickFade: true,
timeCategory: "seventies",
  volumeBoost: 0.35
},




{
    name: "Machine Gun (1974)",
    artist: "Commodores",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Commodores - Machine gun.mp3",
  volumeBoost: 0.45,


timeCategory: "seventies"


},





{
    name: " Fly Robin Fly (1975) ",
    artist: "Silver Convention",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Silver Convention - Fly Robin Fly.mp3",
   timeCategory: "seventies",
volumeBoost: 0.45,
 quickFade: true
},




{
     name: " Right In The Socket",
    artist: "Shalamar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Shalamar - Right In The Socket.mp3",
   timeCategory: "seventies",
volumeBoost: 0.25,
year: 1979
},





{
    name: "Across 110th Street (1973)",
    artist: "Bobby Womack ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Bobby Womack - Across 110th street.mp3",
timeCategory: "seventies",
     quickFade: true,
    volumeBoost: 0.25,
    playcount: 0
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
    name: "  Sexy (12inch)",
    artist: "MFSB    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Sexy (12inch).mp3",
timeCategory: "seventies",
volumeBoost: 2.00,
year: 1975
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
    name: "Groovin' You (1979)",
    artist: "Harvey Mason",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Harvey Mason - Groovin' You.mp3",
  volumeBoost: 3.40,
  eq: { bass: 1, mid: 1, treble: +1 } ,
  timeCategory: "seventies"


},

{
    name: " What You Waiting For  ",
    artist: "Stargard",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Stargard - What you waiting for.mp3",
timeCategory: "seventies",
    eq: { bass: 2, mid: 2, treble: +1 } ,
volumeBoost: 0.75,
 playcount: 0
},

{
    name: "Radiation Level (12inch)",
    artist: "The Sun ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Sun - Radiation Level.mp3",
         timeCategory: "seventies",
 quickFade: true,
  volumeBoost: 0.45,
    playcount: 0
},

{
    name: " Let's All Chant (1977) ",
    artist: "Michael Zager Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Zager Band - Let's All Chant (1977).mp3",
     eq: { bass: 2, mid: 2, treble: +1 } ,
timeCategory: "seventies",
     quickFade: true,
  volumeBoost: 0.50,
    playcount: 0

},


{
     name: "Let's Start To Dance (12inch)",
    artist: "Hamilton Bohannon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Hamilton Bohannon - Let's Start To Dance 12 inch.mp3",
  eq: { bass: 2, mid: 3, treble: +1 } ,
volumeBoost:2.00,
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
  eq: { bass: 1, mid: 2, treble: +1 } ,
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
    name: "Too Hot (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
    playcount: 0,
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
    name: " Let Me Show You (ruud remix)",
    artist: "Jacksons",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Jacksons - Let me show you (Ruud Remix).mp3",
timeCategory: "seventies",
volumeBoost: 0.35
},

{
    name: "Spacer (1979)",
    artist: "Sheila B Devotion",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Sheila B Devotion - Spacer.mp3",
timeCategory: "seventies",
volumeBoost: 0.35,
year: 1979
},



{
    name: " Pipeline (1977)",
    artist: "Bruce Johnston  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Bruce Johnston- Pipeline.mp3",
 timeCategory: "seventies",
volumeBoost: 0.35
},


{
    name: "Best Of My Love",
    artist: "T-Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/T-Connection - Best of my Love.mp3",
           timeCategory: "seventies",
quickFade: true,
volumeBoost: 0.40
},


{
    name: "I Wanna Be Your Lover (12inch)",
    artist: "Prince",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Prince - I wanna be your lover.mp3",
  volumeBoost:1.35,
  timeCategory: "seventies"
},

{
     name: "Funky President (1974)",
    artist: "James Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/James Brown - Funky president.mp3",
        timeCategory: "seventies",
 year: 1974,
 volumeBoost: 0.45

},

{
    name: "    Mellow Mellow Right On  ",
    artist: "Lowrell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lowrell - Mellow Mellow Right On.mp3",
    timeCategory: "seventies",
    quickfade:true
},



{
    name: " Do What You Wanna Do ",
    artist: "T - Connection ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/T - Connection - Do What You Wanna Do.mp3",
    timeCategory: "seventies"
},

{
    name: " Stellar Funk (1978)",
    artist: "Slave  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Slave - Stellar Funk (1978).mp3",
      volumeBoost: 1.50,
year: 1978,
   timeCategory: "seventies",
quickFade: true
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
    name: "Honey I'm Rich",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -Honey I'm rich.mp3",
        timeCategory: "seventies",
    quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


{
    name: "Jack & Jill",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - Jack & Jill.mp3",
        timeCategory: "seventies",
    quickFade: true,
    volumeBoost: 3.00,
    playcount: 0
},


{
    name: "A Walk In The Park ",
    artist: "Nick Straker ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Nick Straker Band - A walk in the park 7inch.mp3",
    timeCategory: "seventies",
    quickFade: true,
    playcount: 0
},

  

{
    name: " Saturday Night (12inch)",
    artist: "T-Connection ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/T-Connection - Saturday Night.mp3",
      volumeBoost: 0.55,
timeCategory: "seventies"

},


{
    name: " You Know How To (12inch)",
    artist: "Phyllis Hyman  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Phyllis Hyman - You Know How To Love Me (12inch).mp3",
  timeCategory: "seventies",
quickFade: true,
volumeBoost: 0.25
},
{
    name: "Gimme That Funk (1978)",
    artist: "Dennis Coffey  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Dennis Coffey - Gimme That Funk (1978).mp3",
    timeCategory: "seventies"


},


{
     name: "  The Deep ",
    artist: "Donna Summer ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Donna Summer The Deep.mp3",
       volumeBoost: 2.00,
timeCategory: "seventies"
},





{
     name: " Can t Fake The Feeling",
    artist: "Geraldine Hunt ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Geraldine Hunt - Can t Fake The Feeling.mp3",
    timeCategory: "seventies",
     quickFade: true,
    volumeBoost: 1.0,
    playcount: 0
},


{
     name: "   I Am Allright",
    artist: "Narada Michael Walden  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Narada Michael Walden - Tonight I Am Allright.mp3",
    timeCategory: "seventies",
      volumeBoost: 0.80,
     eq: { bass: 2, mid: 2, treble: +2 } ,
playcount: 0
},

{
    name: " Yes Sir  I Can Boogie ",
    artist: "Baccara",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Baccara - Yes Sir  I Can Boogie.mp3",
     timeCategory: "seventies"
 },








{
    name: "  You and I (1979)",
    artist: "Delegation   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Delegation - You and I.mp3",
    timeCategory: "seventies"


},




{
     name: " Try It Out",
    artist: "Gino Soccio ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Gino Soccio - Try It Out (maxi).mp3",
    timeCategory: "seventies",
quickFade: true,
    volumeBoost: 1.95

},






{
     name: " Don t Stop Till",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Michael Jackson - Don t Stop Till.mp3",
    timeCategory: "seventies",
   quickFade: true,
   playcount: 0,
 eq: { bass:1, mid: 1, treble: 0 } ,
volumeBoost: 1.30
},





{
    name: " Dance 1978",
    artist: "Sylvester",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Sylvester- Dance 1978.mp3",
   timeCategory: "seventies",
  volumeBoost: 0.60
},

{
    name: "K-Jee",
    artist: "MFSB  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/MFSB - K-Jee.mp3",
         timeCategory: "seventies"
},

{
    name: "Hot Hot (give it all you got)",
    artist: "Debby Jacobs",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Debby Jacobs - Hot Hot Give It All You Got.mp3",
    timeCategory: "seventies"
},




{
    name: "You Make Me Feel",
    artist: "Sylvester ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Sylvester You Make Me Feel.mp3",
    timeCategory: "seventies"
},




{
    name: "Boogie Wonderland (maxi)",
    artist: "EWF ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/EWF - Boogie Wonderland (maxi).mp3",
    timeCategory: "seventies"
},






{
    name: "Take That To The Bank",
    artist: "Shalamar  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Shalamar - Take That To The Bank.mp3",
    timeCategory: "seventies"
},



{
    name: " Dancer (1979) ",
    artist: "Gino Soccio ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Gino Soccio - Dancer (1979).mp3",
     timeCategory: "seventies",
volumeBoost: 0.70,
year:1979
},

/*
{
    name: "Summer Madness (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kool and the gang - Summer Madness.mp3",
        timeCategory: "seventies",
volumeBoost: 1.50
},

*/




{
    name: " Sexy Thing",
    artist: "Hot Chocolate ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Hot Chocolate - Sexy Thing.mp3",
     timeCategory: "seventies"
},



{
  
    name: "Spank (1979) ",
    artist: "Jimmy Bo Horne  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Jimmy Bo Horne - Spank (1979).mp3",
timeCategory: "seventies",
   
    jingleTiming: "delayed",
 quickFade: true,
    volumeBoost: 0.25,
  isNew: true,
    newJingle: "track7"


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
    volumeBoost: 0.55,
   eq: { bass: 0, mid: 2, treble: +1 } 
},

 {
     name: "Tell Everybody",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - Tell Everybody.mp3",
 
timeCategory: "seventies"

},

 {
     name: " I Thought It Was You (maxi)",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - I Thought It Was You stricti).mp3",
      isLoud: true,
loudnessValue: 0.90,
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
  
    name: "Shine (1978)  ",
    artist: "Bar-Kays ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bar-Kays - Shine 1978.mp3",
year: 1978,
timeCategory: "seventies",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},


{
  
    name: " TSOP",
    artist: "MFSB  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/MFSB - TSOP.mp3",
timeCategory: "seventies",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},







{
     name: "La Vie En Rose ",
    artist: "Grace Jones",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Grace Jones - La Vie En Rose.mp3",
  timeCategory: "seventies",
  eq: { bass: 2, mid: 2, treble: +1 } ,
    quickFade: true,
    volumeBoost: 0.45
},





{
     name: "  Souvenirs",
    artist: "Voyage ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Voyage - Souvenirs.mp3",
   timeCategory: "seventies"

},



{
    name: " Home Fires Burnin'",
    artist: "Millie Jackson ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnyjazzradio.com/muziek/muziek04/Millie Jackson - Keep The Home Fires Burnin'.mp3",
    timeCategory: "seventies",
   volumeBoost: 0.25,
    playcount: 0
},


{
     name: " From East to West ",
    artist: "Voyage ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Voyage - From East to West.mp3",
    eq: { bass: 1, mid: 2, treble: 0 } ,
volumeBoost: 0.85,
timeCategory: "seventies"


},

{
    name: "   What Cha Gonna Do For Me ",
    artist: " Chaka Khan",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Chaka Kahn - What Cha Gonna Do For Me.mp3",
       timeCategory: "seventies"

},




{
     name: "  Here Comes That Sound ",
    artist: "Lovedeluxe ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lovedeluxe - Here Comes That Sound.mp3",
    timeCategory: "seventies",
    quickFade: true,
    volumeBoost:2.0,
    playcount: 0
},



{
    name: "I Feel Love (revisit mix)",
    artist: "Donna Summer ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Donna Summer - I Feel Love (revisit mix).mp3",
    timeCategory: "seventies",
    quickFade: true,
volumeBoost: 1.0
  
},


{
    name: "     Young Hearts  (classic)  ",
    artist: "Candi Station ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Candi Station - Young Hearts Run Free.mp3",
      timeCategory: "seventies"
},


{
    name: " Ffun",
    artist: "Con Funk Shun",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Con Funk Shun- Ffun.mp3",
   timeCategory: "seventies",
volumeBoost: 0.25,
quickFade: true,
year: 1977
},



{
     name: "Love Is The Message",
    artist: "MFSB ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Love Is The Message (12inch).mp3",
       timeCategory: "seventies",
   eq: { bass: +1, mid: 2, treble: 0 } ,
playcount: 0,
volumeBoost: 0.65,
  quickFade: true
},






{
    name: "Ain't We Funkin' Now",
    artist: "Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Brothers Johnson - Ain't We Funkin' Now!!2.mp3",
         timeCategory: "seventies"
},


{
    name: "A Lovers Holiday",
    artist: "Change",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Change - A lovers Holiday.mp3",
    year: 1979,
   timeCategory: "seventies",
volumeBoost: 2.5
  
},


{
    name: " Hot Shot (maxi) ",
    artist: "Karen Young ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Karen Young - Hot Shot (maxi).mp3",
       timeCategory: "seventies"

  
},





{
    
    name: "Memories",
    artist: "Earth & Fire",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Earth & Fire - Memories.mp3",
      timeCategory: "seventies",
volumeBoost: 0.40
},


{
    
    name: " Disco Nights",
    artist: "G.Q ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/G.Q - Disco Nights.mp3",
      timeCategory: "seventies",
volumeBoost: 2.50,
  eq: { bass: 1, mid: 2, treble: +1 } 
},

{
     name: "Newyork City (maxi)",
    artist: "Tramps",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Tramps Newyork City.mp3",
  volumeBoost: 0.90,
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
     name: " One nation Under A Groove  ",
    artist: " Funkadelic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/One nation under a groove -  Funkadelic.mp3",
    timeCategory: "seventies"
},

{
     name: " Get Down Tonight",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Get Down Tonight strictly.mp3",
  year: 1975,
 timeCategory: "seventies",
volumeBoost:2.5
},


{
     name: "  Wear It Out",
    artist: "Stargard ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Stargard - Wear It Out.mp3",
   year: 1979,
 timeCategory: "seventies"

},

{
     name: "  Shake Your Booty",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Shake Your Booty strictly.mp3",
  year: 1976,
 timeCategory: "seventies",
volumeBoost:2.5
},





{
     name: " Disco Inferno",
    artist: "The Trammps  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/The Trammps - Disco Inferno.mp3",
  volumeBoost: 0.90,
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
     name: "Dance Dance Dance",
    artist: "Chic  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Chic - Dance Dance Dance (strictly).mp3",
 volumeBoost: 0.80,
 timeCategory: "seventies"

},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
       timeCategory: "seventies"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
        timeCategory: "seventies"
},




{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
     timeCategory: "seventies"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
        timeCategory: "seventies"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
         timeCategory: "seventies"
},




{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
        timeCategory: "seventies"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
     timeCategory: "seventies"
},



{
     name: " Which Ways Up",
    artist: "Stargard",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/Stargard Which Ways Up.mp3",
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
     name: "  And The Beat Goes On",
    artist: "The Whispers",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/The Whispers - And The Beat Goes On.mp3",
  timeCategory: "seventies"

},





{
    name: "Dancin' (maxi)",
    artist: "Crown Heights Affair ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Crown Heights Affair - Dancin' (maxi).mp3",
     year: 1976,
   timeCategory: "seventies",
volumeBoost: 2.0
  
},

{
    name: "One Day In Your Life",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Michael Jackson - One day in your life.mp3",
     timeCategory: "seventies",
volumeBoost: 0.8
},




{
    name: "Love Theme",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Love Unlimited - Love Theme.mp3",
    timeCategory: "seventies",
    year: 1973
},
{
    name: " Could It Be I Am Falling In Love",
    artist: "The Spinners ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/The Spinners - Could It Be I Am Falling In Love.mp3",

     timeCategory: "seventies"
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

//soulshow





{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow tussen.mp3",
    timeCategory: "soulshow",
part: 1
},


{
  
    name: "Shine (1978)  ",
    artist: "Bar-Kays ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bar-Kays - Shine 1978.mp3",
year: 1978,
timeCategory: "soulshow",
     quickFade: true,
    volumeBoost: 0.25,
part: 2 
},



{
    name: " Stellar Funk (1978)",
    artist: "Slave  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Slave - Stellar Funk (1978).mp3",
      volumeBoost: 1.50,
year: 1978,
   timeCategory: "soulshow",
quickFade: true,
part: 3

},






/*


{
     name: "Relight My Fire",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dan Hartman Relight My Fire.mp3",
    timeCategory: "soulshow",
volumeBoost: 4.0,
part: 2
},
*/


/*


{
    name: " Make Luv",
    artist: "Room 5  feat. Oliver Cheatham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Room 5 - Make Luv feat. Oliver Cheatham.mp3",

         timeCategory: "soulshow",
part:3
}, 

*/




{
    name: "    Case Of The Ex",
    artist: "Muya",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Muya - Case Of The Ex.mp3",
    timeCategory: "soulshow",
part:4


}, 




{
    name: "    Put a little love on Me",
    artist: "Delegation",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Put a little love on Me (12inch).mp3",
    timeCategory: "soulshow",
part:5


}, 




{
    name: "    Youre The One For Me",
    artist: "D Train ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/D Train - Youre The One For Me(strictly.mp3",
    timeCategory: "soulshow",
part:6


}, 


{
    name: "    Move",
    artist: "Adam Port",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Adam Port - Move.mp3",
    timeCategory: "soulshow",
part:7


}, 



{
     name: "Rock Me Baby",
    artist: "George mcGray ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/George mcGray - Rock Me Baby.mp3",
    timeCategory: "soulshow",
part: 8
},


{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow",
part: 9
},




{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/soulshow tune01.mp3",
    timeCategory: "soulshow",
part: 10

},



{
    name: "Word Up ",
    artist: "Cameo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Word up cameo.mp3",
        timeCategory: "soulshow",
part: 11
},



{
    name: "Let No Man Put Asunder  ",
    artist: "First Choice   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/First Choice  -Let No Man Put Asunder.mp3",
        timeCategory: "soulshow",
    quickFade: true,
 part: 12
},


{
    name: "I Want Your Love",
    artist: "Chic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic - I Want Your Love ((strictly).mp3",
       timeCategory: "soulshow",
part: 13
  
},


{
    name: " Bounce Skate Roll (12inch) ",
    artist: "Vaughan  Mason & Crew",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Vaughan  Mason & Crew - Bounce skate roll.mp3",
  playcount: 0,
timeCategory: "soulshow",
  volumeBoost: 0.35,
part: 14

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
part: 15

},


{
     name: "Movin'",
    artist: "Brass Construction ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Brass Construction - Movin'.mp3",
 
 timeCategory: "soulshow",
part: 16
},











{
    name: "  Shaft In Africa (1973)",
    artist: "Johnny Pate ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Johnny Pate - Shaft In Africa.mp3",
  
 timeCategory: "soulshow",
volumeBoost: 0.20,
part: 17

},
{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro2.mp3",
    timeCategory: "soulshow",
part: 18
},


{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro.mp3",
    timeCategory: "soulshow",
part: 19
},



{
    name: "Best Of My Love",
    artist: "T-Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/T-Connection - Best of my Love.mp3",
           timeCategory: "soulshow",
quickFade: true,
volumeBoost: 0.40,
part: 20
},


{
    name: "I Wanna Be Your Lover (12inch)",
    artist: "Prince",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Prince - I wanna be your lover.mp3",
  volumeBoost: 1.35,
  timeCategory: "soulshow",
part: 21
},




{
    name: "Let It All Blow",
    artist: "Dazz Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Dazz Band Let It All Blow.mp3",
    playcount: 0,
timeCategory: "soulshow",
  volumeBoost: 0.40,
part: 23
},


{
     name: "Intro",
    artist: "Soulshow  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Soulshow intro.mp3",
    timeCategory: "soulshow"
},

{
  
    name: "Shine (1978)  ",
    artist: "Bar-Kays ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Bar-Kays - Shine 1978.mp3",
year: 1978,
timeCategory: "soulshow",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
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
     name: "Intro",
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
    name: " Stellar Funk (1978)",
    artist: "Slave  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Slave - Stellar Funk (1978).mp3",
      volumeBoost: 1.50,
year: 1978,
   timeCategory: "soulshow",
quickFade: true
},

{
    name: "   Ugly Ego (classic)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Cameo - Ugly Ego.mp3",
   timeCategory: "soulshow",
 quickFade: true,
volumeBoost:0.10,
part: 4

},



{
    name: "Thats The Way",
    artist: "KC and The Sunshine Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/K C and The Sunshine Band - Thats The Way (1975).mp3",
       timeCategory: "soulshow",
  year:1975,
volumeBoost:2.5,
part: 5
  
},



{
     name: "Newyork City (maxi)",
    artist: "Tramps",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/Tramps Newyork City.mp3",
  volumeBoost: 0.60,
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
    volumeBoost: 3.00,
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
     name: " A Love Supreme",
    artist: "Will Downing ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Will Downing  - A Love Supreme.mp3",
           timeCategory: "soulshow",
year: 1988,
part: 4
},








{
    name: "Tighten Up ",
    artist: "Archie Bell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Archie Bell - Tighten Up.mp3",
   timeCategory: "soulshow",
 part: 5
},



{
    name: "Right Place Wrong Time ",
    artist: "Dr John",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Dr John - Right Place Wrong Time.mp3",
   timeCategory: "soulshow",
 part: 6
},




{
     name: " Instant Replay",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Dan Hartman - Instant replay.mp3",
        timeCategory: "soulshow",
     quickFade: true,
    volumeBoost:4.50,
part: 10
},

{
     name: "Starlette (instrumental)",
    artist: "BB & Q Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/BB & Q Band - Starlette (instrumental).mp3",
         timeCategory: "soulshow",
 quickFade: true,
    volumeBoost: 0.45,
part:11
},



{
    name: " Dancer (1979) ",
    artist: "Gino Soccio ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Gino Soccio - Dancer (1979).mp3",
     timeCategory: "soulshow",
volumeBoost: 0.70,
year:1979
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
volumeBoost:1.0
  
},








//strictly eighties show







{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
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
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "eighties"
  
},




{
    name: "   High  Steppin Hip",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Love Unlimited - High  Steppin Hip.mp3",

   timeCategory: "eighties"
}, 


{
    name: "Nasty Girl (maxi)",
    artist: "Vanity Six ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Vanity Six - Nasty Girl (maxi).mp3",
year: 1982,
   timeCategory: "eighties"
}, 


{
    name: "    Saturday Love",
    artist: "Cherelle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cherelle - Saturday Love.mp3",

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
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "eighties"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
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
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
     timeCategory: "eighties"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
      timeCategory: "eighties"
},






{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "eighties"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
     timeCategory: "eighties"
},















{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "eighties"
},





{
     name: "  RR Express (maxi)",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Rose Royce - RR Express (maxi).mp3",
   volumeBoost: 3.5,
 timeCategory: "eighties",
     quickFade: true
},


{
     name: " Straight Ahead",
    artist: "Kool & The Gang",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kool en Nick (crossfade).mp3",
 year:1984,
 timeCategory: "eighties"

},
{
    name: "Just The Way You Like It (12inch)",
    artist: "Sos Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Sos Band Just the way youn like it.mp3",
        timeCategory: "eighties",
volumeBoost: 0.30
},


{
     name: "My Forbidden Lover",
    artist: " Tapps ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Tapps - My Forbidden Lover.mp3",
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
  volumeBoost: 1.0
},






{
    name: "   Let's Dance(maxi)",
    artist: "David Bowie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/David Bowie - Let's Dance(maxi).mp3",
    timeCategory: "eighties",
   year:1983,
volumeBoost: 2.70
},




{
    name: "  Candy (1986)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Cameo - Candy (1986).mp3",
    timeCategory: "eighties",
   year:1986
},



{
    name: "Music (12inch)",
    artist: "D Train   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/D Train - Music ((strictly.mp3",
        timeCategory: "eighties",
volumeBoost: 0.70
},







{
    name: " Saturday Night (12inch)",
    artist: "Oliver Cheatham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Oliver Cheatam - Saturday Night ((strictlyi).mp3",
        timeCategory: "eighties",
volumeBoost:1.9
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
    name: " Searchin' (1984) ",
    artist: "Hazel Dean ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Hazel Dean - Searchin'.mp3",
    timeCategory: "eighties",
  year: 1984,
quickFade: true

},

{
    name: "   Feel So Real (maxi)",
    artist: " Steve Arrington",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Steve Arrington - Feel So Real (strictlyi).mp3",
    volumeBoost:3.00,
timeCategory: "eighties"

},

{
    name: "A Woman Needs Love",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - A woman needs love.mp3",
        timeCategory: "eighties",
    quickFade: true,
   volumeBoost: 3.0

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
    name: " Passion ",
    artist: "The Flirts ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/The Flirts - Passion.mp3",
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.90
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
    name: "Ain't Nothing Goin'  (1986)",
    artist: "Gwen Guthrie  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Gwen Guthrie- Ain't Nothing Goin' On But The Rent.mp3",
  timeCategory: "eighties",
  year:1986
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
    name: " Rockit",
    artist: "Herbie Hancock  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Herbie Hancock - Rockit.mp3",
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.10
},


{
    name: "  Beat Dis (1987) ",
    artist: "Bomb The Base  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Bomb The Base - Beat Dis.mp3",
    year: 1987,
timeCategory: "eighties"
 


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
    name: "  In The Name Of Love",
    artist: "Sharon Redd  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/sharon Redd In the name of love.mp3",
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 2.20
},



{
    name: " All Fall Down",
    artist: "Five Star ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Five Star - All Fall Down.mp3",
  playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.20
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
    name: "West End Girls (1984) ",
    artist: "Pet Shop Boys ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Pet Shop Boys - West End Girls (10'' Mix).mp3",
 year: 1984,
timeCategory: "eighties",
  volumeBoost: 0.35
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
         playcount: 0,
timeCategory: "eighties"

 
},

{
    name: "  Fall In Love With Me (1982) ",
    artist: " Earth Wind & Fire ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/EARTH WIND & FIRE - Fall In Love With Me (1982).mp3",
    timeCategory: "eighties",
    volumeBoost: 2.50,
quickFade:true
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
     name: "The Crown",
    artist: "Gary Byrd   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Gary Byrd - The Crown (eighties).mp3",
  volumeBoost: 3.5,
 timeCategory: "eighties"

},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
  playcount: 0,
timeCategory: "eighties"

 
 },



{
    name: "Let It All Blow",
    artist: "Dazz Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Dazz Band Let It All Blow.mp3",
    playcount: 0,
timeCategory: "eighties",
  volumeBoost: 0.40

},
















{
     name: "Number One (1985)",
    artist: "Princess  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Princess - Say I'm Your Number One.mp3",
     timeCategory: "eighties"
 },


{
    name: "Dolce Vita (12inch)",
    artist: "Ryan Paris",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Ryan Paris - Dolce Vita.mp3",
   year: 1983,
timeCategory: "eighties",
  volumeBoost: 0.10
},


{
     name: "     Me So Horny (1989)",
    artist: "2 Live Crew  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/2 Live Crew - Me So H.mp3",
   year: 1989,
timeCategory: "eighties",
  volumeBoost: 0.50


},














{
    name: " You Are A Danger ",
    artist: "Gary Low ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Gary Low - You are a danger.mp3",

timeCategory: "eighties",
    volumeBoost:1.00

},



{
    name: "Stop To Love (1986) ",
    artist: "Luther Vandross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Luther Vandross - Stop To Love.mp3",
      year: 1986,
timeCategory: "eighties",
  volumeBoost: 0.30
},


{
    name: " Happiness just (1983) ",
    artist: " Cuba Cooding ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cuba Cooding - Happiness just (1983).mp3",
       timeCategory: "eighties",
  year: 1983
},


{
    name: " Don't Stop (1980)",
    artist: "Yarbrough & Peoples  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Yarbrough & Peoples - Don't Stop The Music.mp3",
  year: 1980,
timeCategory: "eighties",
  volumeBoost: 0.90

},




{
    name: "  Right on ",
    artist: " The Pasadenas  ",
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
timeCategory: "eighties",
  volumeBoost: 1.30
},


{
    name: "Pump Up The Jam (1989)",
    artist: "Technotronic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Technotronic - Pump Up The Jam.mp3",
     timeCategory: "eighties",
volumeBoost: 0.55,
quickFade: true,
year: 1989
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
    name: " Big Fun",
    artist: "Inner City  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Inner City - Big Fun.mp3",
    timeCategory: "eighties",
volumeBoost: 1.0

},

{
     name: " Don t You Want Me",
    artist: "Human League  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Human League - Don t You Want Me.mp3",
    timeCategory: "eighties"
},


{
    name: "  Thinkin' About Your Love",
    artist: "Skipworth & Turner ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Skipworth & Turner - Thinkin' about your love.mp3",
  timeCategory: "eighties",
volumeBoost: 0.50,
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
   volumeBoost: 3.0,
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
  volumeBoost: 2.00
},




{
    name: "Promised Land (12inch)",
    artist: "Joe Smooth",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Joe Smooth - Promised Land.mp3",
    timeCategory: "eighties",
},















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/jingles/nos journaal 11.mp3",
    timeCategory: "eighties"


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
    name: "Again",
    artist: "The Night People ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/The Night People - Again (1980).mp3",
        timeCategory: "eighties"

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
    name: "   Give Me The Night",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/George Benson - Give Me The Night.mp3",
     timeCategory: "eighties"
}, 




{
    name: "  Diamonds (12inch)",
    artist: "Herb  Alpert  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Herb  Alpert - Diamonds.mp3",
          timeCategory: "eighties",
volumeBoost: 3.30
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
    name: "  Magic's Wand (1982) ",
    artist: "Whodini  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Whodini - Magic's Wand.mp3",
  timeCategory: "eighties",
volumeBoost: 0.25

},

{
    name: "  Straight Ahead  (maxi)",
    artist: "Nick Straker band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Nick Straker bamd - Straight Ahead  (maxi).mp3",
year: 1982,
    timeCategory: "eighties"
}, 

{
    name: " In The Forest (1980)",
    artist: " Baby O  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Baby O - In The Forest.mp3",
        timeCategory: "eighties",
volumeBoost: 0.35



},

{
    name: "Glow Of Love (1980)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Change - Glow Of Love.mp3",
         year: 1980,
timeCategory: "eighties",
volumeBoost: 0.40
},


{
    name: " All Around The World (1989)",
    artist: "Lisa Stansfield  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Lisa Stansfield - All Around the World.mp3",
 timeCategory: "eighties",
volumeBoost: 0.25,
year: 1989
},



{
    name: " People Are People",
    artist: "Depeche Mode ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Depeche mode- People are people.mp3",
           timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.40,
    playcount: 0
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
      timeCategory: "eighties",
volumeBoost: 1.00
},


{
    name: " Everything She Wants",
    artist: "Wham  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Wham - Everything She Wants.mp3",
    timeCategory: "eighties"
},

{
    name: " Can't Wait Another Minute ",
    artist: "Five Star ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Five Star - Can't Wait Another Minute.mp3",
    timeCategory: "eighties",
    volumeBoost: 0.20,
    playcount: 0
},



{
    name: "I'll Be Good",
    artist: "Rene &  Angela",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Rene &  Angela - I'll be good.mp3",
    timeCategory: "eighties",
    quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},


{
    name: "Never Can Say Goodbye (12inch)",
    artist: "Communards",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Communards - Never can say goodbye 12inch.mp3",
    timeCategory: "eighties",
  quickFade: true,
volumeBoost: 0.70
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
    name: " Wild Girls",
    artist: "Klymaxx",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Wild Girls - Klymaxx.mp3",
    timeCategory: "eighties"
},

{
    name: "  Another Man (1984)",
    artist: "Barbara Mason",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Barbara Mason - Another Man.mp3",
   timeCategory: "eighties",
   quickFade: true,
   volumeBoost: 0.65,
   eq: { bass: 1, mid: 2, treble: 1 } ,
year: 1984
},



{
    name:  "Do You wanna Funk",
    artist: "Sylvester",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Sylvester- Do You wanna Funk.mp3",
     timeCategory: "eighties"
 },


{
    name: "No One's Gonna Love You (1984)",
    artist: "SOS Band ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - No One's Gonna Love You (1984).mp3",
    timeCategory: "eighties",
year: 1984
},

{
     name: " Take Me To The Top",
    artist: "Advance ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Advance - Take me to the top.mp3",
   timeCategory: "eighties",
volumeBoost: 2.70,
year: 1982
},


{
    name: " She's Strange",
    artist: "Cameo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Cameo - She's Strange.mp3",
        timeCategory: "eighties"

},


{
    name: "Word Up ",
    artist: "Cameo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Word up cameo.mp3",
        timeCategory: "eighties"

},

{
     name: " Walking On Sunshine ",
    artist: "Rockers Revenge ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Rockers Revenge - Walking On Sunshine (12inch).mp3",
   timeCategory: "eighties",
     quickFade: true,
    volumeBoost:2.55,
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
    name: " In My House (1984)",
    artist: "Mary Jane Girls  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Mary Jane Girls - In My House.mp3",
     timeCategory: "eighties",
volumeBoost:  0.20,
year: 1984
},


{
    name: " I O U (1983) ",
    artist: "Freeez ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Freeez - IOU.mp3",
    timeCategory: "eighties"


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
     name: " Set Me Free",
    artist: "Jaki Graham    ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Jaki Graham - Set Me Free (strict).mp3",
  volumeBoost:2.00,
    timeCategory: "eighties"

},

{
     name: " Push It (1987)",
    artist: "Salt n Pepa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Salt n Pepa - Push It (1987).mp3",
    timeCategory: "eighties",
 eq: { bass:0, mid: 1, treble: 0 } ,
volumeBoost: 1.0
},

{
     name: " Best Love",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Rose Royce - Best Love (single).mp3",
         timeCategory: "eighties",
 volumeBoost:2.00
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
     name: "I Like (single)",
    artist: "Young & Company ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Young & Company - I Like (single).mp3",
        timeCategory: "eighties",
   quickFade: true,
    volumeBoost: 1.0

},


{
    name: " Can You Handle It",
    artist: "Sharon Redd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Sharon Redd Can you handle it.mp3",
    timeCategory: "eighties"
},



{
    name: "I Like It (Blowout dub)",
    artist: "Landlord",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Landlord - I like it (Blowout dub).mp3",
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
      timeCategory: "eighties",
year: 1990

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
     name: "    Paris Latino",
    artist: "Bandolero ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Bandolero - Paris Latino.mp3",
    timeCategory: "eighties",
  volumeBoost: 0.20,
year: 1983
},


{
     name: "    Street Dance ",
    artist: "Break Machine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Break Machine - Street Dance.mp3",
    timeCategory: "eighties",
  volumeBoost: 0.20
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
    name: "   Control ",
    artist: "Janet Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Janet Jackson - Control.mp3",
             timeCategory: "eighties",
volumeBoost: 0.10
},



{
    name: "Funky Sensation",
    artist: "Gwen McCrae  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Gwen McCrae - Funky Sensation.mp3",
  timeCategory: "eighties"

},


{
    name: "The Message (1982)",
    artist: "Grandmaster Flash ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Grandmaster Flash & The Furious Five - The Message.mp3",
     timeCategory: "eighties",
    quickFade: true,
volumeBoost: 1.10

},



{
    name: "  Give It To Me Baby",
    artist: "Rick James ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Rick James - Give it to me baby.mp3",
   timeCategory: "eighties",
volumeBoost: 0.10,
    quickFade: true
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
    name: "Let The Music Play",
    artist: "Shannon",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Shannon - Let The Music Play.mp3",
        timeCategory: "eighties",
year:1983,
volumeBoost: 0.15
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
    name: "Fake",
    artist: "Alexander O Neal",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Alexander O Neal - Fake.mp3",
   timeCategory: "eighties",
volumeBoost: 3.0,
  playcount: 0
},


{
    name: "Shoot Your Shot (1982)",
    artist: "Divine   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Divine - Shoot Your Shot (1982).mp3",
      isLoud: true,          
  loudnessValue: 0.82,    
     quickFade: true,
timeCategory: "eighties",
year: 1982
},


{
    name: "Murphys Law (1982)",
    artist: "Cheri",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cheri -Murphys Law.mp3",
    timeCategory: "eighties",
    quickFade: true,
     volumeBoost: 0.25,
    year:1982
},

{
    name: " Miracles (12inch)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Change - Miracles.mp3",
      timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},


{
    name: " I Didn't Mean To Turn ",
    artist: "Cherelle ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Cherelle - I didn't mean to turn you on.mp3",
    isLoud: true,          
  loudnessValue: 0.80, 
timeCategory: "eighties"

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
 timeCategory: " eighties",
  isNew: true,
    newJingle: "track4"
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
     name: "   Showing Out",
    artist: "Mel & Kim",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Mel & Kim - Showing Out.mp3",
    timeCategory: "eighties",
    year: 1986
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
    name: " Good Life (12inch)",
    artist: "Inner City  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Inner City - Good Life.mp3",
     timeCategory: "eighties"
},



{
    name: "Takes A Little Time",
    artist: "Total Contrast ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Total Contrast - Takes a little time.mp3",
      timeCategory: "eighties",
volumeBoost: 0.25
},






{
    name: "Use Me  (12inch)",
    artist: "Paul Simpson Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Paul Simpson connection - Use me Loose.mp3",
  timeCategory: " eighties",
volumeBoost: 1.05

},



{
     name: "Medicine Song (1984)",
    artist: " Stephanie Mills",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Stephanie Mills - The Medicine Song.mp3",
  timeCategory: "eighties",
volumeBoost: 2.25,
year: 1984
},


{
    name: " Girls On My Mind (1985) ",
    artist: "Fatback ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
   path: "https://sunnydanceoldies08.netlify.app/Fatback - Girls On My Mind.mp3",
   timeCategory: "eighties",
    volumeBoost: 0.70,
     year:1985
 
},



{
    name: " Backstrokin'(1980) ",
    artist: "Fatback ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Fatback - Backstrokin'.mp3",
  timeCategory: "eighties",
  quickFade: true,
volumeBoost:1.3
},

{
    name: " The Sound Of Music ",
    artist: "Dayton  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Dayton - The Sound Of Music.mp3",
  timeCategory: "eighties",
   eq: { bass: 0, mid: 1, treble: +1 } ,
  volumeBoost: 0.35,
quickFade: true

},


{
    name: "Human League",
    artist: "Human",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Human - Human League.mp3",
    timeCategory: "eighties",
    isLoud: true,          
    loudnessValue: 0.85 
},

{
    name: " You Are My Melody  ",
    artist: "Change  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Change - You Are My Melody.mp3",
    timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},


{
     name: "When Doves Cry",
    artist: "Prince",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Prince When Doves  - Cry.mp3",
    year: 1979,
timeCategory: "eighties"
},

{
    name: " French Kiss (1989)",
    artist: "Lil Louis   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Lil Louis - French Kiss.mp3",
    timeCategory: "eighties",
     quickFade: true,
    eq: { bass: 1, mid: 1, treble: +1 } ,  
playcount: 0,
 quickFade: true,
    volumeBoost: 0.25
},





{
    name: " 19 ",
    artist: " Paul Hardcastle ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/19 - Paul Hardcastle.mp3",
    timeCategory: "eighties",
 year: 1985

},





{
    name: "Enjoy The Silence (1989)",
    artist: "Depeche Mode ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Depeche Mode - Enjoy The Silence.mp3",
    timeCategory: "eighties"
},


{
    name: "  Hangin' On A String (classic)  ",
    artist: "Loose Ends  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Loose Ends - Hangin' On A String (12inch).mp3",
      year: 1985,
timeCategory: "eighties"

},


{
    name: " Dancin' Down The Street",
    artist: "Peter Jacques Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Peter Jacques Band - Dancin' Down The Street.mp3",
    quickFade: true,
    year:1985,
    timeCategory: "eighties",
volumeBoost: 0.20

},


{
    name: "Wot",
    artist: "Captain Sensible",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Captain Sensible - Wot (1983).mp3",
      year: 1983,
  timeCategory: "eighties"

  
},

{
    name: "Double Dutch Bus",
    artist: " Frankie Smith ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Double Dutch Bus Frankie Smith.mp3",
        year: 1981,
  timeCategory: "eighties"

  
},


{
    name: " Din Daa Daa",
    artist: "George Kranz ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/George Kranz - Din Daa Daa.mp3",
       timeCategory: "eighties"

  
},


{
     name: "Just Be Good To Me (maxi)",
    artist: "S.O.S. Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/S.O.S. Band - Just Be Good To Me.mp3",
 
 timeCategory: "eighties"

},


{
     name: "Celebration",
    artist: "Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & The Gang - Celebration (sevent).mp3",
    timeCategory: "eighties",
     quickFade: true,
 year:1980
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
    name: " Rock It (12inch)",
    artist: "Lipps Inc ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lipps Inc - Rock It (12inch).mp3",
    timeCategory: "eighties",
 volumeBoost: 4.00
},

{
    name: "Take Your Time",
    artist: "Sos Band ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Sos Band - Take Your Time.mp3",
    timeCategory: "eighties",
   volumeBoost: 2.7,
   quickFade: true,
year: 1980

},





{
    name: "Diner With Gershwin ",
    artist: "Donna Summer ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Donna Summer - Diner With Gershwin.mp3",
    timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.65,
    playcount: 0
},

{
    name: " I Can't Wait (1985)",
    artist: "NU Shooz ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/NU Shooz - I Can't Wait.mp3",
    timeCategory: "eighties",
     quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},

{
    name: "Pacific State (1989)",
    artist: "808 State  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/808 state - Pacific State.mp3",
      timeCategory: "eighties",
   volumeBoost: 0.25,
   year: 1989
},





{
    name: "  Your Love (1981)",
    artist: "Lime ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lime - Your Love.mp3",
    timeCategory: "eighties",
    playcount: 0,
    volumeBoost: 0.60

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
      timeCategory: "eighties",
volumeBoost: 2.5
},





{
     name:  "Mind Up Tonight",
    artist: "Melba Moore ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Melba Moore - Mind Up Tonight.mp3",
      timeCategory: "eighties",
volumeBoost: 2.0,
quickFade:true
},










{
     name: "Down on the street",
    artist: "Shakatak ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Shakatak - Down on the street.mp3",
      timeCategory: "eighties",
volumeBoost:2.50
},




{
     name: "Show Me Love",
    artist: " Robin S",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Show me love - Robin S.mp3",
      timeCategory: "eighties",
volumeBoost:0.60
},



{
     name: " Bon Bon Vie",
    artist: "TS Monk  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/TS Monk - Bon Bon Vie.mp3",
      timeCategory: "eighties",
volumeBoost:1.0
},




{
     name: " Thigs High",
    artist: "Tom Browne ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Tom Browne - Thigs High.mp3",
      timeCategory: "eighties",
volumeBoost:0.50
},


{
     name: "   Walking Sunshine",
    artist: " Central Line",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Central Line - Walking Sunshine.mp3",
           timeCategory: "eighties",
volumeBoost: 1.0,
year: 1981
},



//strictly nineties show










{
    name: "  La Raza ",
    artist: "Kid Frost",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Kid Frost - La Raza 1.mp3",
   timeCategory: "nineties",
year: 1990
},











{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
       timeCategory: "nineties"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
          timeCategory: "nineties"
},




{
    name: "Just For You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
     timeCategory: "nineties"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
        timeCategory: "nineties"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
          timeCategory: "nineties"
},






{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
          timeCategory: "nineties"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
      timeCategory: "nineties"
},











{
    name: "Go (1991)",
    artist: "Moby",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Moby - Go 1991.mp3",
    timeCategory: "nineties",
  year: 1991,
volumeBoost: 0.25

},






{
     name: "   Paradise Mix ",
    artist: "Sueno Latino ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Sueno Latino - Paradise Mix.mp3",
    timeCategory: "nineties"
},

{
     name: "Back By Dope Demand",
    artist: "King Bee",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic05.netlify.app/King Bee - Back By Dope Demand.mp3",
      isLoud: true,
loudnessValue: 0.80,
 timeCategory: "nineties",
year: 1990
},

{
    
    name: " Don t You Want Me (1992)",
    artist: "Felix ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Felix - Don t You Want Me (1992).mp3",
      timeCategory: "nineties",
volumeBoost: 0.40 ,
year: 1992
},





{
    name: "Turn On Tune In",
    artist: "Freak Power ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Freak Power - Turn On Tune In Cop Out.mp3",
   timeCategory: "nineties"
},



{
    name: "  Born Slippy ",
    artist: "Underworld ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Underworld - born slippy2.mp3",
    timeCategory: "nineties",
playcount: 0
},






{
    name: "Love For Love ",
    artist: "Robin S ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Robin S - Love For Love.mp3",
     timeCategory: "nineties",
quickFade: true,
    volumeBoost: 0.25,
    playcount: 0

},



{
    name: "   A hugh Pulsating Brain    ",
    artist: "The Orb ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/The Orb - A hugh pulsating brain Paradox mix.mp3",
   playcount: 0,
timeCategory: "nineties",
  volumeBoost: 0.30
},





{
    
    name: " I Wanna Give You Devotion",
    artist: "Nomad ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Nomad - I Wanna Give You Devotion.mp3",
  playcount: 0,
timeCategory: "nineties",
  volumeBoost: 0.25,
year: 1990
},


{
    name: " It's Like That (1997)",
    artist: "RUN DMC ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/RUN DMC - It's Like That.mp3",
   playcount: 0,
timeCategory: "nineties",
  volumeBoost: 0.40,
year: 1997
},



{
    name: "  We Got A Love Thang",
    artist: "CC Peniston ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/CC Peniston - We Got A Love Thang.mp3",
      timeCategory: "nineties",
quickFade: true,

volumeBoost: 1.00

},



{
    name: "Believe (1998)",
    artist: "Cher",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Cher - Believe.mp3",
        timeCategory: "nineties",
volumeBoost: 0.35,
year: 1998
},


{
    name: "Unfinished Sympathy (1991)",
    artist: "Massive ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Massive Attack - Unfinished Sympathy.mp3",
 timeCategory: "nineties",
year:1991,
volumeBoost: 1.35
},




{
    name: " Waterfall (1994)",
    artist: "Atlantic Ocean  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Atlantic Ocean - Waterfall.mp3",
      timeCategory: "nineties"
},


{
    name: "What Is Love",
    artist: "Haddaway (1993)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Haddaway - What Is Love.mp3",
    timeCategory: "nineties",
    volumeBoost: 0.20,
    playcount: 0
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
    name: "In The Mix",
    artist: "Mix Masters Feat. Mc Action",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Mix masters feat. Mc Action - In the mix.mp3",
   timeCategory: "nineties",
 quickFade: true
},



{
     name: " Better Of Alone (1998) ",
    artist: "Alice Deejay ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Alice Deejay - Better Of Alone (1998).mp3",
    timeCategory: "nineties",
   playcount: 0,
   quickfade: true
   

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
     name: " Pure Love",
    artist: "Crystal Waters  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Crystal Waters - Pure Love.mp3",
    timeCategory: "nineties",
  volumeBoost: 0.25

},

{
    name: " The Age Of Love",
    artist: "Jam & Spoon  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Jam & Spoon - The Age of Love.mp3",
   timeCategory: "nineties",
 volumeBoost: 0.45,
 eq: { bass: 1, mid: 1, treble: 1} 
},


{
    name: " Vogue (12 inch) ",
    artist: "Madonna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Madonna - Vogue (12 inch).mp3",
   timeCategory: "nineties"
},




{
     name: " Ice Ice Baby (1990)",
    artist: "Vanilla Ice ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Vanilla Ice - Ice Ice Baby (1990).mp3",
    timeCategory: "nineties",
volumeBoost: 0.20
},



{
    name: "   I'm Gonna Get You",
    artist: "Bizarre Inc. ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Bizarre Inc. - I'm Gonna Get You.mp3",
         timeCategory: "nineties"
},




{
    name: "  The Chime",
    artist: "Orbital",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Orbital- The Chime.mp3",

   timeCategory: "nineties"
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
    playcount: 0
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
   timeCategory: "nineties",
year:1994
},


{
    name: "What Is Love",
    artist: "Deeelite ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Deeelite - What Is Love.mp3",
     timeCategory: "nineties",
volumeBoost: 0.35
},



{
    name: "  On A Ragga Tip",
    artist: "SL2",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/SL2 - On A Ragga Tip.mp3",
   timeCategory: "nineties"
 },




{
     name: "  Music Sounds Better With You",
    artist: "Stardust ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stardust - Music Sounds Better With You.mp3",
    timeCategory: "nineties",
  volumeBoost: 2.0,
quickFade: true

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
   timeCategory: "nineties"
 },


{
     name: "Oh My",
    artist: "Moby ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Moby - Oh my.mp3",
    timeCategory: "nineties",
   year:1999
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
playcount: 0,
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
    name: " SevenStars (Dragonfighters)",
    artist: "Quazar  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Quazar - SevenStars (Dragonfighters).mp3",
      timeCategory: "nineties",
   quickFade: true,
 eq: { bass: 1, mid: 2, treble: +1 } ,
volumeBoost: 1.0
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
    name: " Horsepower (1991)",
    artist: "Christian Jay Bolland ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Christian Jay Bolland - Horsepower (1991).mp3",
    timeCategory: "nineties",
    volumeBoost: 2.65,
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
    name: "Passion (1992)",
    artist: "Gat Decor",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Gat Decor - Passion.mp3",
    timeCategory: "nineties",
     volumeBoost: 3.35,
   year:1992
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
volumeBoost: 1.50
},


{
    
    name: "   Always There (1991)",
    artist: "Incognito",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Incognito - Always There.mp3",
    timeCategory: "nineties",
volumeBoost: 0.50,
  eq: { bass: 1, mid: 1, treble: +1 } 
},

{
    name: " Horny",
    artist: "Mouse T",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Mouse T - Horny.mp3",
      timeCategory: "nineties",
year: 1998
},

{
    name: "  Open Sesame",
    artist: "Leila K ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Leila K - Open Sesame.mp3",
      timeCategory: "nineties",
year: 1992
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
     name: "  Windows ",
    artist: "SIL ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/SIL - Windows.mp3",
    timeCategory: "nineties"
},

{
     name: "   The House Of God ",
    artist: "DHS",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DHS - The House Of God.mp3",
    timeCategory: "nineties",
     isLoud: true,
loudnessValue: 0.90 
},

{
     name: "    I Want You ",
    artist: "DJ Carl Cox",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DJ Carl Cox - I Want You.mp3",
    timeCategory: "nineties"
},

{
     name: "   Compnded ",
    artist: "DJ Edge ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DJ Edge - Compnded.mp3",
    timeCategory: "nineties"
},

{
     name: "  Rubb It In ",
    artist: "Fierce Ruling Diva ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Fierce Ruling Diva - Rubb It In.mp3",
      playcount: 0,
timeCategory: "nineties",
volumeBoost: 0.20
},


{
     name: "   Searchin' (1990)",
    artist: "33 Queen ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/33 Queen - Searchin' (1990).mp3",
    timeCategory: "nineties"
},




{
     name: "  Raise Me",
    artist: "Bizarre Inc  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Bizarre Inc - Raise Me.mp3",
    timeCategory: "nineties",
    quickFade: true
},

{
     name: "  X Static",
    artist: "Bizarre Inc  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Bizarre Inc - X Static.mp3",
    timeCategory: "nineties",
  quickFade: true,
    volumeBoost: 0.30,
    playcount: 0
},


 {
     name: " Papua New Guinea ",
    artist: "FS Of London  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/FS Of London - Papua New Guinea.mp3",
    timeCategory: "nineties",
     isLoud: true,
loudnessValue: 0.90 
},

{
    name: "Time Problem",
    artist: "Alice D In Wonderland ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Alice D In Wonderland - Time Problem.mp3",
  timeCategory: "nineties",
     quickFade: true,
    volumeBoost: 0.55
},


{
    name: " DD ",
    artist: "DD House  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DD House - DD.mp3",
     timeCategory: "nineties"
},

{
    name: " Quadrophonia ",
    artist: "Quadrophonia",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Quadrophonia - Quadrophonia (original).mp3",
    timeCategory: "nineties",
volumeBoost: 1.0,
  playcount: 0
},

{
    name: "Energy Flash",
    artist: "Joey Beltram  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Joey Beltram - Energy Flash.mp3",
  
  timeCategory: "nineties"

},












{
    name: " Sun Is Shining ",
    artist: " Funkstar Deluxe ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Sun is shining - Funkstar deluxe.mp3",
    timeCategory: "nineties",
    volumeBoost: 0.40,
    playcount: 0
},




{
    name: " Open your mind",
    artist: "Usura ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Usura - Open your mind.mp3",
    timeCategory: "nineties",
year: 1993

},


{
    name: "The Power",
    artist: "Snap",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Snap - The Power (strict).mp3",
     year: 1990,
    timeCategory: "nineties",
    quickFade: true
    
},





{
    name: "Cassius 1999",
    artist: "Cassius",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Cassius - Cassius 1999.mp3",
    timeCategory: "nineties",
    volumeBoost: 0.70,
    playcount: 0
},

{
    name: "   The Love Parade  ",
    artist: "Da Hool ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Da Hool - Meet Her At The Love Parade.mp3",
    timeCategory: "nineties",
     quickFade: true,
    playcount: 0

},





{
    name: " Too Funky (12inch)",
    artist: "George Michael  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/George Michael - Too Funky.mp3",
    timeCategory: "nineties",
    volumeBoost: 0.85
  
},




{
  


  name: "Energy  52 (12inch)",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Cafe del Mar - Energy  52.mp3",
    timeCategory: "nineties"
},




{
    name: "Body Motion",
    artist: "Sadomasy  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Sadomasy - Body Motion.mp3",
       timeCategory: "nineties"
},




{
    name: "Hypnotize",
    artist: "The Notorious B.I.G  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Hypnotize--The Notorious B.I.G..mp3",
       timeCategory: "nineties"
},

{
    name: "Return Of The Mack (12inch) ",
    artist: "Mark Morrison",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mark Morrison - Return of the mack.mp3",
        year: 1996,
timeCategory: "nineties",
  volumeBoost: 0.10


},

{
    name: "You Are Not Alone",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Michael Jackson- You are not alone.mp3",
      timeCategory: "nineties"
},



{
    name: " Flawless",
    artist: "The Ones ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/The Ones - Flawless.mp3",
  timeCategory: "nineties",
 volumeBoost: 0.15
},


{
    name: " Don't Call  Me Baby",
    artist: "Madison Avenue  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Madison Avenue - Don't Call  Me Baby.mp3",
     year: 1999,
timeCategory: "nineties"

},

{
    name: "Gypsy Woman",
    artist: "Crystal Waters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Crystal Waters - Gypsy Woman.mp3",
     year: 1991,
   timeCategory: "nineties",
   volumeBoost: 0.70
  
},


{
    name: "  Rhythm Is A Dancer",
    artist: "Snap ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Snap - Rhythm Is A Dancer.mp3",
       year: 1997,
   timeCategory: "nineties"

  
},


{
     name: "U Can't Touch This (1990)",
    artist: "M.C. Hammer",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/M.C. Hammer - U Can't Touch This (1990).mp3",
    timeCategory: "nineties",
    quickFade: true,
volumeBoost:1.0,
year: 1990
},




{
    name: " Stella (1992) ",
    artist: "Jam & Spoon",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jam & Spoon - Stella (1992).mp3",
       timeCategory: "nineties",
  year: 1992,
volumeBoost: 2.0
},



{
    name: "Exterminate (maxi)",
    artist: "Snap",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Snap- Exterminate (maxi).mp3",
       timeCategory: "nineties",
volumeBoost: 1.50
}, 





//frankiebones











{
    name: "  DJ Frankie Bones (Live)",
    artist: "Escape ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Frankie Bones - Escape01.mp3",
         timeCategory: "frankiebones",
    quickFade: true,
    volumeBoost: 0.35,
part: 1

},


{
    name: "  DJ Frankie Bones (Live) ",
    artist: "Escape ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Frankie Bones - Escape02.mp3",
         timeCategory: "frankiebones",
    quickFade: true,
    volumeBoost: 0.35,
part: 2
},



{
    name: "  DJ Frankie Bones (Live)",
    artist: "Escape ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Frankie Bones - Escape03.mp3",
         timeCategory: "frankiebones",
    quickFade: true,
    volumeBoost: 0.35,
part: 3

},

//fat

{
     name: " (Live) From London ",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London01.mp3",
    timeCategory: "fat",
part: 1

},


{
     name: " (Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London02.mp3",
    timeCategory: "fat",
   part: 2


},



{
     name: "(Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London03.mp3",
    timeCategory: "fat",
part: 3

},



{
     name: " (Live) From London",
    artist: "Fat Tony",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://mixingg.netlify.app/Fat Tony - Live From London04.mp3",
    timeCategory: "fat",
part: 4

},

//monday
{
  name: "Mondays",
  artist: "Nona",
  image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
  path: "https://sunnyhotradio.com/audio/Nona - Mondays.mp3",
  timeCategory: "monday"
},




























//ministry of sound


{
     name: "  All This Time ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound01.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},






{
     name: " MinistryofSound",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound02.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},





{
     name: "  MinistryofSound ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound03.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},







{
     name: " MinistryofSound ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound04.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},





{
     name: " MinistryofSound ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound05.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},





{
     name: "  MinistryofSound ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound06.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},




{
     name: "  MinistryofSound ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound07.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},




{
     name: "  MinistryofSound ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/MinistryofSound08.mp3",
    timeCategory: "ministry",
  volumeBoost: 0.05,
  playcount: 0
},













//sunday


{
    name: "Sunday Night",
    artist: "Holy Molly x Lizot ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Holy Molly x Lizot - Sunday Night.mp3",
       timeCategory: "sunday",
quickFade: true
},




{
     name: "   My Forbidden Lover",
    artist: " Tapps ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Tapps - My Forbidden Lover.mp3",
       playcount: 0,
timeCategory: "sunday",
  volumeBoost: 0.40
},











//morning




{
    name: "  Born Slippy ",
    artist: "Underworld ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Underworld - born slippy2.mp3",
    timeCategory: "morning",
playcount: 0
},







{
    name: "    Do your dance",
    artist: "Rose Royce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Rose Royce - Do your dance.mp3",
year: 1977,
    timeCategory: "morning"
}, 









{
     name: "   Desire ",
    artist: "Sam Smith ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Sam Smith - Desire.mp3",
    timeCategory: "morning",
  year: 2023,
quickFade: true
},




{
  
    name: "Don't Be Shy",
    artist: "Dj Tiesto 7 Karol G",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dj Tiesto 7 Karol G - Don't be shy.mp3",
    year: 2025,
timeCategory: "morning"
},

{
    name: "  Don't Mess With My Man",
    artist: "Lucy Pearl ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Lucy Pearl - Don't Mess With My Man.mp3",
    timeCategory: "morning",
   year:2000
},
{
    name: "Shy",
    artist: "Kid Guente  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Kid Guente - Shy.mp3",
      year: 2025,
timeCategory: "morning"

},


{
    name: "Make Me Feel Good",
    artist: "Belters Only Feat. Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Belters only feat. Jazzy - make me feel good.mp3",
    year: 2025,
timeCategory: "morning"
},
{
     name:  "React ",
    artist: "Switch Disco ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Switch Disco - React.mp3",
      year: 2025,
isLoud: true,          
  loudnessValue: 0.70,
timeCategory: "morning"

},

{
     name: "  Houdini",
    artist: "Dua Lipa  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Dua Lipa - Houdini.mp3",
     timeCategory: "morning",
year: 2025,
isLoud: true,          
  loudnessValue: 0.80
},





{
     name: "Loving You",
    artist: "The Cannons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/The Cannons - Loving You.mp3",
       year: 2025,
 timeCategory: "morning"
},

{
    name: "Juice",
    artist: "Lizzo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Lizzo2 - Juice.mp3",
   timeCategory: "morning",
    year:  2019
},

{
    name: "Run",
    artist: "Becky Hill",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Becky Hill - Run.mp3",
  year: 2025,
timeCategory: "morning"
},


{
    name: "Miss A Thing",
    artist: "Kylie Minogue   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Kylie Minogue - Miss a thing.mp3",
    timeCategory: "morning",
  
 year: 2020
},






{
    name: "   Good Good",
    artist: "Usher ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Usher - Good Good.mp3",
  year: 2025,

timeCategory: "morning"
},



{
    name: "Real Groove",
    artist: "Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kylie Minogue -Real Groove.mp3",
  year: 2020,

    timeCategory: "morning"
},



{
    name: "A Long Walk ",
    artist: "Jill Scott  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jill Scott A Long Walk.mp3",
year:2000,
timeCategory: "morning",
volumeBoost: 2.00

},




















































































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
  playcount: 0,
timeCategory: "morning"

},


{
    name: "Too Hot (12inch)",
    artist: "Kool And The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kool and the gang - Too hot.mp3",
    playcount: 0,
timeCategory: "morning"


},
 




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  playcount: 0,
timeCategory: "morning"
},




{
     name: " House Tour",
    artist: "Sabrina Carpenter ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Sabrina Carpenter - House Tour (new).mp3",
 year: 2026,
 timeCategory: "morning"

},





{
    name: " Specialize In love ",
    artist: "Sharon Brown ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Sharon Brown Specialize in love.mp3",
     playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.40
},



{
    name: "   A hugh Pulsating Brain    ",
    artist: "The Orb ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/The Orb - A hugh pulsating brain Paradox mix.mp3",
   playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.30
},




{
    name: "  Thriller ",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Jackson Thriller.mp3",
    playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.40
},



{
    name: " Passion ",
    artist: "The Flirts ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/The Flirts - Passion.mp3",
timeCategory: "morning",
     isNew: true,
    newJingle: "track3",
 volumeBoost: 0.90
},










{
    name: "Love For Love ",
    artist: "Robin S ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Robin S - Love For Love.mp3",
     timeCategory: "morning",
    isNew: true,
    newJingle: "track4",
quickFade: true,
    volumeBoost: 0.25,
    playcount: 0

},


{
    name: "   Automatic",
    artist: "Pointer Sisters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Pointer Sisters - Automatic.mp3",
   timeCategory: "morning",
    playcount: 0,
volumeBoost: 0.30

},







{
    name: " Rockit",
    artist: "Herbie Hancock  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Herbie Hancock - Rockit.mp3",
  playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.10
},











{
    name: " All Fall Down",
    artist: "Five Star ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Five Star - All Fall Down.mp3",
timeCategory: "morning",
  volumeBoost: 0.20
},




{
    name: " Straight Ahead ",
    artist: "Kool & Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Kool & The Gang - Straight Ahead.mp3",
      timeCategory: "morning",
   year:1984,
 quickFade: true
 
},

{
    name: "  I Want Her",
    artist: "Keith Sweat ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Keith Sweat - I Want Her.mp3",
   timeCategory: "morning",
quickFade: true,
  playcount: 0,
  volumeBoost: 2.00
},




{
    name: "  Jump (for my love)",
    artist: "Pointer Sisters  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Pointer Sisters - Jump (for my love).mp3",
     eq: { bass: 1, mid: 1, treble: +1 } ,

playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.25

},





{
    name: "Pacific State (1989)",
    artist: "808 State  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/808 state - Pacific State.mp3",
     year: 1989,
timeCategory: "morning",
  volumeBoost: 0.30
 
},










 







{
    name: "West End Girls (1984) ",
    artist: "Pet Shop Boys ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Pet Shop Boys - West End Girls (10'' Mix).mp3",
   year: 1984,
timeCategory: "morning",
  volumeBoost: 0.35
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
         playcount: 0,
timeCategory: "morning"

 
},





{
    name: "Let's Go Together (12inch)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Change - Let's go together.mp3",
     playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.10,
 quickFade: true
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
  playcount: 0,
timeCategory: "morning"

 
 },



{
    name: "    Let It All Blow  ",
    artist: "Dazz Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Dazz Band Let It All Blow.mp3",
    playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.40

},
















{
     name: "   Number One (1985)",
    artist: "Princess  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Princess - Say I'm Your Number One.mp3",
     timeCategory: "morning",
 year: 1985
},




{
    name: "Taste Of You",
    artist: "Rezz",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Rezz - Taste of you.mp3",
      timeCategory: "morning",
year:2021
},












 
{
    name: " Da Ya Think I'm Sexy (1978) ",
    artist: "Rod Stewart  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Rod Stewarrt - Da Ya Think I'm Sexy.mp3",
year: 1978,
    isNew: true,
    newJingle: "track3",
timeCategory: "morning",
 volumeBoost: 0.50
},

















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
        timeCategory: "morning"
},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
       timeCategory: "morning"
 

},

/*

{
    name: "Dolce Vita (12inch)",
    artist: "Ryan Paris",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Ryan Paris - Dolce Vita.mp3",
  year: 1983,
timeCategory: "morning",
  volumeBoost: 0.10
},
*/



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "morning"
},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "morning"
},





{
    name: "Q & A",
    artist: "Nona  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Nona - Q & A.mp3",
      timeCategory: "morning",
year:2021
},






































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
       timeCategory: "morning"
},



 










{
    name: " You Are A Danger ",
    artist: "Gary Low ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Gary Low - You are a danger.mp3",
  timeCategory: "morning",
   volumeBoost:1.00
},




{
    name: " Black Sun 1978) ",
    artist: "The Far Out Orchestra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/The far out monster orchestra - Black sun.mp3",
      year: 1978,
timeCategory: "morning",
  volumeBoost: 0.15
},


{
    name: " Won't Forget You",
    artist: "Shouse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Shouse - won't forget you.mp3",
        timeCategory: "morning",
year:2025
},


{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "morning"
},











{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "morning"
},



















 

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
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
    name: "Hours and Hours",
    artist: "Muni Long ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Muni Long - Hours and Hours.mp3",
       timeCategory: "morning"
},












{
    name: "One Thing",
    artist: "Lola Young  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Lola Young - One Thing.mp3",
year: 2023,
   isNew: true,
    newJingle: "track5",
 timeCategory: "morning"
}, 






{
     name: "     Me So Horny (1989)",
    artist: "2 Live Crew  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/2 Live Crew - Me So H.mp3",
year: 1989,
timeCategory: "morning",
    isNew: true,
    newJingle: "track5",
 volumeBoost: 0.50


},





{
    name: "Make It Right",
    artist: "Donna Odain  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Donna Odain - Make it right.mp3",
          playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.10
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny dance jingle.mp3",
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
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
        timeCategory: "morning"
},






{
    name: "Stop To Love (1986) ",
    artist: "Luther Vandross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Luther Vandross - Stop To Love.mp3",
year: 1986,
timeCategory: "morning",
  volumeBoost: 0.30
},





{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "morning"
},











{
    name: " Love holds No limit",
    artist: "Full Flava  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Full Flava - Love holds no limit.mp3",
       playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.10,
year: 2006
},





















{
    name: " Don't Stop (1980)",
    artist: "Yarbrough & Peoples  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Yarbrough & Peoples - Don't Stop The Music.mp3",
   isNew: true,
    newJingle: "track3",
year: 1980,
timeCategory: "morning",
  volumeBoost: 3.90

},


 
































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
      timeCategory: "morning"
},



{
    name: "Break My Heart",
    artist: "Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Dua Lipa - Break My Heart.mp3",
      timeCategory: "morning",
    year: 2020
},


{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
       timeCategory: "morning"
},







{
    
    name: " I Wanna Give You Devotion",
    artist: "Nomad ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Nomad - I Wanna Give You Devotion.mp3",
timeCategory: "morning",
  volumeBoost: 0.25,
year: 1990
},










  

{
    name: " Betcha Would'nt Hurt Me",
    artist: "Donna Gardier  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Donna Gardier - Betcha would 'nt hurt me.mp3",
     playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.05

},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "morning"
},









































{
    name: "Sunny (ruud remix)",
    artist: "Boney M  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Boney M - Sunny.mp3",
           playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.16
},








{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
          timeCategory: "morning"
},















{
    name: " Bounce Skate Roll (12inch) ",
    artist: "Vaughan  Mason & Crew",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Vaughan  Mason & Crew - Bounce skate roll.mp3",
  playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.35
},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
       
   timeCategory: "morning"
},



















{
    name: "On The Beat (1980)",
    artist: "BB & Q Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/BB Q Band - On the Beat.mp3",
  timeCategory: "morning",
  volumeBoost: 1.30
},















{
    name: " Sunrise (12inch)",
    artist: "Simply Red   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Simply Red - Sunrise (Extended).mp3",
    timeCategory: "morning",
  year: 2003

},























{
    name: "  Playgirl (1979)  ",
    artist: "La Velle ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/La Velle - Playgirl.mp3",
    playcount: 0,
timeCategory: "morning",
  volumeBoost: 0.75,
     isNew: true,
    newJingle: "track3"
},

















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
       timeCategory: "morning"
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "morning"
},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
      timeCategory: "morning"
},

 




















{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
      timeCategory: "morning"
},















{
    name: " It's Like That (1997)",
    artist: "RUN DMC ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/RUN DMC - It's Like That.mp3",
   playcount: 0,
timeCategory: "morning",
     micIntro: true,
 volumeBoost: 0.40,
micDelay: 5000,
    jingleTiming: "delayed",
 isNew: true,
    newJingle: "track6",
year: 1997
},














{
    name: " Crazy In Love (2003)",
    artist: "Beyonce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
  path: "https://sunnyhotradio.com/muziek/oldies07/Beyonce - Crazy In Love.mp3",

timeCategory: "morning",
  volumeBoost: 0.10,
year: 2003

},






{
    name: "  Your Love (12inch)",
    artist: "Lime ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lime - Your Love.mp3",
   isNew: true,
    newJingle: "track3",
timeCategory: "morning",
  volumeBoost: 0.60

},




{
    name: "Return Of The Mack (12inch) ",
    artist: "Mark Morrison",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Mark Morrison - Return of the mack.mp3",
               year: 1996,
timeCategory: "morning",
  volumeBoost: 0.10


},
























{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "morning"


},


{
    name: "  Beat Dis (1987) ",
    artist: "Bomb The Base  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Bomb The Base - Beat Dis.mp3",
  year: 1987,
timeCategory: "morning"
 


},







{
    name: "Love Come Down (classic)",
    artist: "Evelyn King ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Evelyn King - Love come down.mp3",
     timeCategory: "morning",
    quickFade: true,
   playcount: 0,
   volumeBoost: 0.35
},




{
    name: " You Cant Hide ",
    artist: "David Joseph  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/David Joseph - You Cant Hide (Your Love From Me).mp3",
     timeCategory: "morning",
    quickFade: true,
  playcount: 0,
  volumeBoost: 0.35
},


 





 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
       timeCategory: "morning"


},



 {
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
       timeCategory: "morning"


},


























{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "morning"


},



























{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
       
   timeCategory: "morning"



},







 











{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "morning"


},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj6.mp3",
    
  timeCategory: "morning"


},

{
    name: "Drop It Like It's Hot",
    artist: "Snoop Dogg ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Snoop Dogg - Drop It Like It's Hot (Feat. Pharrell).mp3",
     timeCategory: "morning",
     isLoud: true,
loudnessValue: 0.80 

},












 
 

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you222.mp3",
       timeCategory: "morning"


},



{
     name: "Tell Me What We're Gonna Do",
    artist: "Joss Stone",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Tell Me What We're Gonna Do Now.mp3",
       timeCategory: "morning"


},



{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
        timeCategory: "morning"


},



{
    name: "   Un-break My Heart",
    artist: " Toni Braxton ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Toni Braxton - Un-break my heart.mp3",
    timeCategory: "morning",
volumeBoost: 0.80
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
    artist: " The Pasadenas  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/The pasadenas - Right on.mp3",
    timeCategory: "morning",
  eq: { bass: 0, mid: 1, treble: 0 } ,
    volumeBoost: 0.45
},



{
     name: "   Natural Thing  ",
    artist: "Innocence ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Innocence - Natural Thing.mp3",
      timeCategory: "morning"


},


{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
      timeCategory: "morning"


},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
     timeCategory: "morning"


},


{
    name: "Promised Land (12inch)",
    artist: "Joe Smooth",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Joe Smooth - Promised Land.mp3",
       
timeCategory: "morning"


},











{
    name: " Just An Illusion (12inch)",
    artist: "Imagination ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Imagination - Just an Illusion 1982.mp3",
     isNew: true,
    newJingle: "track3",
volumeBoost: 0.25,
      timeCategory: "morning"

},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "morning"


},







 





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "morning"
},


















 






































{
    name: "Machine Gun (1974)",
    artist: "Commodores",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Commodores - Machine gun.mp3",
  volumeBoost: 0.45,


    timeCategory: "morning"


},







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you222.mp3",
    timeCategory: "morning"


},










{
    name:  "Good Morning",
    artist: "Neil Rodgers  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Neil Rodgers - Good Morning.mp3",
      timeCategory: "morning"


},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
   
timeCategory: "morning"


},









{
    name: " Big Fun",
    artist: "Inner City  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Inner City - Big Fun.mp3",
    timeCategory: "morning",
volumeBoost: 1.0

},




{
    name: "  Thinkin' About Your love",
    artist: "Skipworth & Turner ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Skipworth & Turner - Thinkin' about your love.mp3",
  timeCategory: "morning",
volumeBoost: 0.50,
playcount: 0,
quickFade: true
    


},










{
    name: " Like I like It (1985) ",
    artist: " Aurra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Aurra - Like I like It.mp3",
  


    timeCategory: "morning",
volumeBoost: 0.15

},



{
    name: " All Night Long ",
    artist: "Mary Jane Girls ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mary Jane Girls - All Night Long.mp3",
   volumeBoost: 3.0,
      timeCategory: "morning"


},























 




















{
    name: "Enjoy The Silence (1989)",
    artist: "Depeche Mode ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Depeche Mode - Enjoy The Silence.mp3",
    timeCategory: "morning",
volumeBoost: 0.10

},



{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "morning"


},









{
    name: "Love Foolosophy",
    artist: "Jamiroquaii",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Jamiroquaii - Love Foolosophy.mp3",
  


    timeCategory: "morning"


},










{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you222.mp3",
      timeCategory: "morning"


},






{
    name: "Bang Bang",
    artist: "The Knocks ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/The Knocks - Bang Bang.mp3",
     timeCategory: "morning",
year: 2022

},








{
    name: "Chillhouse Del Mar",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/chillhouse del mar01.mp3",
      timeCategory: "morning",


   isLoud: true,          
  loudnessValue: 0.80,    
     quickFade: true
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "morning"


},













 


{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
    timeCategory: "morning"


},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "morning"


},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
    timeCategory: "morning"


},







 
{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
    timeCategory: "morning"


},





{
     name: " Believ ",
    artist: "Acraze ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Acraze - Believe.mp3",
     timeCategory: "morning",
year:2023

},










{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female Dj4.mp3",
       
 timeCategory: "morning"
},





{
    name: " Fly Robin Fly (1975) ",
    artist: "Silver Convention",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Silver Convention - Fly Robin Fly.mp3",
     timeCategory: "morning",
volumeBoost: 0.95

},


{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
     timeCategory: "morning"


},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "morning"


},





{
    name: "No One Dies From Love",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Tove Lo - No one dies from love.mp3",
  
   timeCategory: "morning"


},



{
    name: "Little L",
    artist: "Jamiroquaii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Jamiroquaii - Little L.mp3",
    quickFade: true,
    timeCategory: "morning",
year:2001

},












































{
     name: " Handlebars",
    artist: "Jennie & Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jennie & Dua Lipa - Handlebars.mp3",
    timeCategory: "morning"
},
















{
    name: "Believe (1998)",
    artist: "Cher",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Cher - Believe.mp3",
        timeCategory: "morning",
volumeBoost: 0.35,
year: 1998
},










{
    name: "Stomp! (Album Version) ",
    artist: "The Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/THE BROTHERS JOHNSON - Stomp! (Album Version) HQ.mp3",
         timeCategory: "morning",
volumeBoost: 0.40
},







{
    name: "Masquerade",
    artist: "Bananarama ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bananarama - Masquerade.mp3",
         timeCategory: "morning"
},














{
    name: "Money's Too Tight (12inch)",
    artist: "Simply Red",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Simply Red - Money's too tight (to mention).mp3",
      timeCategory: "morning",
volumeBoost: 0.45,
playcount: 0
},




{
    name: "You Are Not Alone",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Michael Jackson- You are not alone.mp3",
      timeCategory: "morning"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female Dj6.mp3",
     
 timeCategory: "morning"
},






{
    name: "  Diamonds (12inch)",
    artist: "Herb  Alpert  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Herb  Alpert - Diamonds.mp3",
          timeCategory: "morning",
volumeBoost: 3.30
},












{
    name: "   Keep On Movin'",
    artist: "Soul II Soul ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Soul II Soul - Keep on movin'.mp3",
       timeCategory: "morning",
volumeBoost: 0.25
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female DJ1best.mp3",
          volumeBoost:0.30,
 timeCategory: "morning"
},






{
    name: "Just The Way You Like It (12inch)",
    artist: "Sos Band  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Sos Band Just the way youn like it.mp3",
        timeCategory: "morning",
volumeBoost: 0.30
},












{
    name: "Get Lucky (12inch)",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Get Lucky.mp3",
           timeCategory: "morning",
    quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},

{
    name: "Pineapple Slice",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Tove Lo - Pineapple Slice.mp3",
            timeCategory: "morning"
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
   timeCategory: "morning"


},


{
    name: " Risin To The Top (1982)",
    artist: "Kenny Burke  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Kenny Burke - Risin to the Top.mp3",
           timeCategory: "morning",
     quickFade: true,
    volumeBoost: 0.35,
    playcount: 0
},





{
    name: " Feed Them",
    artist: "Kelis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kelis - Feed Them.mp3",
 timeCategory: "morning",
year: 2022,
volumeBoost: 0.10
},



{
    name: "Across 110th Street (1973)",
    artist: "Bobby Womack ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Bobby Womack - Across 110th street.mp3",
           timeCategory: "morning",
     quickFade: true,
    volumeBoost: 0.25,
    playcount: 0
},



{
    name: "Alice",
    artist: "Lady Gaga   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Lady Gaga - Alice.mp3",
           timeCategory: "morning"
},


{
    name: "   ASMR Lover ",
    artist: "RuPaul ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/RuPaul - ASMR Lover.mp3",
            timeCategory: "morning"
},




{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
        timeCategory: "morning"
},


{
    name: "Groove Is In The Heart",
    artist: "Deee-Lite   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Deee-Lite - Groove Is In The Heart.mp3",
        timeCategory: "morning",
     quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},






{
    name: " Lose Yourself To Dance  ",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Lose Yourself To Dance.mp3",
        timeCategory: "morning",
     quickFade: true,
year:2013,
 volumeBoost: 0.25,
    playcount: 0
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
    name: " It's All The Way Live (1978)",
    artist: "Lakeside ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Lakeside - It's All The Way Live.mp3",
           isNew: true,
    newJingle: "track3",
  timeCategory: "morning",
volumeBoost: 0.95
},









{
    name: "  Sexy (12inch)",
    artist: "MFSB    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Sexy (12inch).mp3",
    timeCategory: "morning",
volumeBoost: 2.00,
year: 1975
},









{
    name: "Groovin' You (1979)",
    artist: "Harvey Mason",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Harvey Mason - Groovin' You.mp3",
  volumeBoost: 3.40,
  eq: { bass: 1, mid: 1, treble: +1 } ,
  timeCategory: "morning"


},












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female Dj2.mp3",
         
 timeCategory: "morning"
},






{
    name: "Right Here ",
    artist: "SWV ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SWV - Right Here.mp3",
        timeCategory: "morning",
volumeBoost: 0.45,
playcount: 0
},



{
    name: "   Lose Myself ",
    artist: "Post Malone  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Post Malone & The Weeknd - Lose Myself.mp3",
    timeCategory: "morning"


},






{
    name: "  Magic's Wand (1982) ",
    artist: "Whodini  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Whodini - Magic's Wand.mp3",
  timeCategory: "morning",
volumeBoost: 0.75

},



{
    name: " In The Forest (1980)",
    artist: " Baby O  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Baby O - In The Forest.mp3",
        timeCategory: "morning",
volumeBoost: 0.55



},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female Dj2.mp3",
        
 timeCategory: "morning"
},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you333.mp3",
    timeCategory: "morning"


},






{
    name: "  Sing It Back ",
    artist: "Moloko ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Moloko - Sing It Back.mp3",
    timeCategory: "morning",
volumeBoost: 0.25,
year: 1999
},



{
    name: "  When You touch me",
    artist: "Freemasons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - When You touch me.mp3",
    timeCategory: "morning",
   isLoud: true,          
  loudnessValue: 0.80,
   year:  2007

},




{
    name: "Stories",
    artist: "Carleen Anderson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Carleen Anderson - Stories.mp3",
          timeCategory: "morning"
},








{
    name: "Glow Of Love (1980)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Change - Glow Of Love.mp3",
     year: 1980,    
timeCategory: "morning",
volumeBoost: 0.40,
year: 1980
},























{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
     
timeCategory: "morning"
},









































{
    name: "Rasputin",
    artist: "Majestic  & Boney M ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/majestic  & Boney M - Rasputin.mp3",
  timeCategory: "morning"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
 timeCategory: "morning"
},
 






 


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
 timeCategory: "morning"
},







{
    name: "Unfinished Sympathy (1991)",
    artist: "Massive ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Massive Attack - Unfinished Sympathy.mp3",
 timeCategory: "morning",
year: 1991,
volumeBoost: 1.00
},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
timeCategory: "morning"
},






{
    name: "  Love Is Back",
    artist: "Celeste ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Celeste - Love Is Back.mp3",
timeCategory: "morning",
year: 2020
},






{
    name: "The Fall",
    artist: "Ship Wrek  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Ship Wrek - The Fall.mp3",
  timeCategory: "morning",
year: 2022
},


{
    name: "Just for You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you222.mp3",
timeCategory: "morning"
},






























{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny radio jingle3.mp3",
 timeCategory: "morning"
},








{
    name: " Let Me Show You (ruud remix)",
    artist: "Jacksons",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Jacksons - Let me show you (Ruud Remix).mp3",
timeCategory: "morning",
volumeBoost: 0.35
},


{
    name: "Spacer (1979)",
    artist: "Sheila B Devotion",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Sheila B Devotion - Spacer.mp3",
timeCategory: "morning",
volumeBoost: 0.35,
year: 1979
},
 



{
    name: " Win Or Lose",
    artist: "E W F ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/E W F - Win or lose.mp3",
  timeCategory: "morning",
     playcount: 0,
  volumeBoost: 2.00
},








{
    name: "Obsessed",
    artist: "Calvin Harris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Calvin Harris - Obsessed.mp3",
    timeCategory: "morning",
year: 2022

},




{
    name: "  She ",
    artist: "Elderbrook Cola    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Elderbrook Cola - She.mp3",
    timeCategory: "morning",
  isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",

micIntro: true,
micDelay: 2000,
year:2020

},

































 




















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
  timeCategory: "morning"
},









{
    name: " Pipeline (1977)",
    artist: "Bruce Johnston  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Bruce Johnston- Pipeline.mp3",
 timeCategory: "morning",
   isNew: true,
    newJingle: "track3",

micIntro: true,
micDelay: 4000,
year: 1977,
volumeBoost: 2.5,
   jingleTiming: "delayed"
},







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
timeCategory: "morning"
},














{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
  timeCategory: "morning"
},











{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
 timeCategory: "morning"
},















 

























{
    name: " All Around The World (1989)",
    artist: "Lisa Stansfield  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Lisa Stansfield - All Around the World.mp3",
 timeCategory: "morning",
volumeBoost: 0.25,
year: 1989
},















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
       timeCategory: "morning"
},






{
  
    name: "Joys ",
    artist: "Roberto Surace ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Roberto Surace - Joys.mp3",
      timeCategory: "morning"
},










{
  
    name: "Good Form",
    artist: "Nicki Minaj ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nicki Minaj - Good Form.mp3",
      timeCategory: "morning",
  year: 2018
},


















{
    name: " Poker Face",
    artist: "Lady Gaga  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Lady Gaga - Poker face.mp3",
       timeCategory: "morning"
},



 
{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
       timeCategory: "morning"
},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "morning"
},

 







{
    name: " Waterfall (1994)",
    artist: "Atlantic Ocean  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Atlantic Ocean - Waterfall.mp3",
     year: 1994,
 timeCategory: "morning"
},









{
    name: "What You Waiting For",
    artist: "Gwen Stefani ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Gwen Stefani - What you waiting for.mp3",
           timeCategory: "morning",
year: 2004
},




{
    name: " People Are People",
    artist: "Depeche Mode ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Depeche mode- People are people.mp3",
           timeCategory: "morning",
     quickFade: true,
    volumeBoost: 0.40,
    playcount: 0
},



{
    name: "Mesmerized (12inch)",
    artist: "Freemasons",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons  - Mesmerized.mp3",
           timeCategory: "morning",
  year: 2005
},


{
    name: "Best Of My Love",
    artist: "T-Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/T-Connection - Best of my Love.mp3",
           timeCategory: "morning",
quickFade: true,
volumeBoost: 0.40
},

























{
    name: "Radiation Level (12inch)",
    artist: "The Sun ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Sun - Radiation Level.mp3",
          timeCategory: "morning",
volumeBoost: 0.45
},



{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
          timeCategory: "morning"
},

 










{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
            timeCategory: "morning"
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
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
    name: "   Fake Love",
    artist: "Tink ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Fake Love.mp3",
      timeCategory: "morning",
 year: 2023
},




{
    name: "I Wanna Be Your Lover (12inch)",
    artist: "Prince",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Prince - I wanna be your lover.mp3",
  volumeBoost: 1.35,


      timeCategory: "morning"
},








{
    name: "   Just A Touch (1979) ",
    artist: "Slave ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Slave - Just A Touch (1979).mp3",
       timeCategory: "morning",
  isNew: true,
    
micIntro: true,
micDelay: 3000,
newJingle: "track9",
    jingleTiming: "delayed",
quickFade: true,
  year: 1979
},














{
    name: "Super Duper Love",
    artist: "Joss Stone",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Joss Stone - Super Duper Love.mp3",
         timeCategory: "morning"
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
         timeCategory: "morning"
},











{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
           timeCategory: "morning"
},




{
    name: "This Is It",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Michael Jackson - This is it.mp3",
        timeCategory: "morning"
},






{
     name: "Funky President (1974)",
    artist: "James Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/James Brown - Funky president.mp3",
         isNew: true,
    newJingle: "track3",  
timeCategory: "morning",
  volumeBoost: 0.45,
year: 1974
},















{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


      timeCategory: "morning"
 },


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "morning"
 },



 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you333.mp3",
        timeCategory: "morning"
 },






{
    name: "   Break My Soul  ",
    artist: "Beyonce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Beyoncé - Break My Soul.mp3",
      timeCategory: "morning",
     year: 2022

 },





 {
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "morning"
 },





























{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
       timeCategory: "morning"
 },

{
    name: "   Ease On Me",
    artist: "Adele & Beyonce   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Adele & Beyonce -  Ease On Me.mp3",
      timeCategory: "morning",
 year: 2021
},















































// afternoon






{
    name: "  Candy (1986)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Cameo - Candy (1986).mp3",
    timeCategory: "afternoon",
      isNew: true,
    newJingle: "track7",
    jingleTiming: "delayed",
 
micIntro: true,
micDelay: 2000,
year:1986
},






{
    name: "Double Dutch Bus",
    artist: " Frankie Smith ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Double Dutch Bus Frankie Smith.mp3",
        year: 1981,
        isNew: true,
    newJingle: "track7",
    jingleTiming: "delayed",

micIntro: true,
micDelay: 5000,
timeCategory: " afternoon"

  
},


{
     name: " More More More ",
    artist: "Andrea True ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Andrea True Connection - More More More.mp3",
      timeCategory: "afternoon",
 quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},




{
    name: "Spank 69",
    artist: "Jimmy Bo Horne",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Spank 69.mp3",
        timeCategory: " afternoon",
    quickFade: true,
        micIntro: true,
 micDelay: 4000,
 isLoud: true,          
  loudnessValue: 0.80,
year: 1981,
    isNew: true,
    newJingle: "track6"

},







{
     name: " Get Down Tonight",
    artist: "KC ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Get Down Tonight2.mp3",
   volumeBoost: 2.65,
 timeCategory: "afternoon",
 year: 1975

},



{
     name: " Shake Your Booty",
    artist: "KC ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Shake Your Booty2.mp3",
   volumeBoost: 2.65,
  year: 1976,
timeCategory: "afternoon"

},








{
    name: " Rhythm Of The Night",
    artist: "Corona ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Corona - Rhythm Of The Night.mp3",
       year: 1994,
    newJingle: "track9",
    jingleTiming: "delayed",

micIntro: true,
micDelay: 2000,
timeCategory: " afternoon"

  
},


{
    name: "You & Me",
    artist: "Disclosure ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Disclosure - You & Me.mp3",
   isLoud: true,          
  loudnessValue: 0.90,
 timeCategory: "afternoon"
},


{
    name: "Un Momento",
    artist: "Inna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Inna - Un Momento.mp3",
    timeCategory: "afternoon",
isLoud: true,          
  loudnessValue: 0.75,
  year: 2011
},




{
     name: " Dont Make Me Love U ",
    artist: "Lizzo  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Lizzo - Dont Make Me Love U (new).mp3",
 year: 2026,
timeCategory: "afternoon"

},


{
     name: "  Looking Lovely  ",
    artist: "Shaggy ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Shaggy - Looking Lovely (new).mp3",

year: 2026,
 timeCategory: "afternoon"

},

{
    name: "How Do I Make You Love Me ",
    artist: "The Weeknd",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/The Weeknd - How Do I make You love me (12inch).mp3",
      timeCategory: "afternoon",
year:2022,
quickFade: true
},


{
    name: " Best Friend ",
    artist: "Saweetie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Saweetie - Best Friend.mp3",
    timeCategory: "afternoon",
 year:2021,
 quickFade: true
},
{
    name: "Sacrifice",
    artist: "The Weeknd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/The weeknd - Sacrifice.mp3",
    timeCategory: "afternoon",
year:2022,
quickFade: true
},


{
    name: "Dancin' (single) ",
    artist: " Crown Heights Affair ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://jazzmusic04.netlify.app/Crown Heights Affair - Dancin' (single).mp3",
    timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 0.55,
      isNew: true,
    newJingle: "track8",
   
micIntro: true,
micDelay: 6000,
 jingleTiming: "delayed"
},

{
    name: "  Straight Ahead  (maxi)",
    artist: "Nick Straker band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Nick Straker bamd - Straight Ahead  (maxi).mp3",
year: 1982,
      micIntro: true,
 micDelay: 2000,
 timeCategory: "afternoon",
  isNew: true,
    newJingle: "track6"
}, 
{
  
    name: "1999",
    artist: "Troye Sivan ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Troye Sivan - 1999.mp3",
    timeCategory: "afternoon"
},



{
    name: "Aphrodite (new)",
    artist: "Tanner Adell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Tanner Adell - Aphrodite (new).mp3",
        timeCategory: "afternoon",
    dateAdded: "2026-25-10",
  isNew: true,
   jingleTiming: "delayed",
    newJingle: "track1"

},



{
    name: " Club To Your Arms (new)",
    artist: "Rose Gray",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Rose Gray - Club To Your Arms  (new).mp3",
        timeCategory: "afternoon",
          dateAdded: "2026-25-10",
  isNew: true,
year: 2026,
    newJingle: "track1"

},
 

{
    name: " Poker Face",
    artist: "Lady Gaga  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Lady Gaga - Poker face.mp3",
     timeCategory: "afternoon"
},

{
    name: "Fire For You",
    artist: "Cannons  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Cannons - Fire for You.mp3",
    timeCategory: "afternoon"
},

{
    name: "Switch",
    artist: "Iggy Azalea ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Iggy Azalea - Switch.mp3",
    timeCategory: "afternoon",
year: 2017

},
{
    name: " Hip Hop Lollipop",
    artist: "Bootsy Collins",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bootsy Collins, Fantaazma - Hip Hop Lollipop.mp3",
    timeCategory: "afternoon",
year: 2022
},

{
     name: " Free Yourself",
    artist: "Jessie Ware  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jessie Ware - Free Yourself.mp3",
      timeCategory: "afternoon",
      jingleTiming: "delayed",
micDelay: 3000,
isNew: true,
       micIntro: true,
 newJingle: "track6",
year:2023
},


{
    name: " Empty Promises",
    artist: "Jazzy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jazzy - Empty Promises.mp3",
    timeCategory: "afternoon"
},


{
    name: "Midnight Drif",
    artist: "Ariana Grande",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ariana Grande - Midnight Drif (new).mp3",
  timeCategory: "afternoon",
  isNew: true,
year: 2026,
       jingleTiming: "delayed",
newJingle: "track2"
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
   timeCategory: "afternoon"
},
{
    name: "Midnight Sky",
    artist: "Miley Cyrus ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Miley Cyrus - Midnight Sky.mp3",
   timeCategory: "afternoon"
},
{
    name: "   After Hours ",
    artist: "DVBBS   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/DVBBS - After Hours.mp3",
 timeCategory: "afternoon"
},

{
     name: " Don't Be Afraid",
    artist: "Diplo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Diplo & Damian Lazarus - Don't be afraid.mp3",
   timeCategory: "afternoon",
   year: 2017
},
{
    name: "    Lay Low",
    artist: "Tiesto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tiësto - Lay Low.mp3",
       timeCategory: "afternoon"
},

{
    name: "   Paradise",
    artist: "Sophie And The Giants   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Sophie And The Giants - Paradise.mp3",
  timeCategory: "afternoon"

},


{
    name: " Cry Baby",
    artist: "Clean Bandit  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Clean Bandit - Cry Baby.mp3",
   timeCategory: "afternoon",
  year: 2024


},

{
    name: "  Blessings ",
    artist: "Calvin Harris, Clementine Douglas ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Calvin Harris, Clementine Douglas - Blessings.mp3",
   timeCategory: "afternoon",
   playcount: 0
},

{
    name: " Back To You ",
    artist: "Lost Frequencies    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Lost Frequencies - Back To You.mp3",
    timeCategory: "afternoon",
  year:2023
},
{
    name: "Lifetimes ",
    artist: "Katy Perry ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic07.netlify.app/Katy Perry - Lifetimes.mp3",
    volumeBoost: 0.55,
  timeCategory: "afternoon",
year: 2024
},

{
    name: "Come Find Me ",
    artist: "Clementine Douglas ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Clementine Douglas - Come Find Me.mp3",
       timeCategory: "afternoon",
year: 2025
},

{
     name: " Don't Be Afraid",
    artist: "Diplo & Damian Lazarus ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Diplo & Damian Lazarus - Don't be afraid.mp3",
  timeCategory: "afternoon",
 year: 2017
},



{ 

    name: "  Blink Twice (new)",
    artist: "Rose Gray ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rose Gray - Blink Twice (new).mp3",
      timeCategory: "afternoon",
     dateAdded: "2026-25-10",
year: 2026,
    isNew: true,

    newJingle: "track1"
},

{ 

    name: "  If I let You (new)",
    artist: "The Womack Sisters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/The Womack Sisters - If I let You (new).mp3",
      timeCategory: "afternoon",
 dateAdded: "2026-25-10",
year: 2026,
 isNew: true,
  newJingle: "track1"
  
},






{
    name: " Blue",
    artist: "Miley Cyrus & Bebe Rexha  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Miley Cyrus & Bebe Rexha- Blue.mp3",
  timeCategory: "afternoon",
    volumeBoost: 0.65,
year:2024

},




{
     name:  "Fever ",
    artist: "Charlotte Day Wilson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Charlotte Day Wilson - Fever.mp3",
   timeCategory: "afternoon",
year: 2023,
     jingleTiming: "delayed",
 isNew: true,
    micDelay: 2000,
    micIntro: true,
newJingle: "track6"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "afternoon"



},


{
     name: "  All This Time ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera & Jazzy - All This Time.mp3",
    timeCategory: "afternoon",
  volumeBoost: 0.05

},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "afternoon"
},






{
     name: "   Toxic Love ",
    artist: "Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Dua Lipa - Toxic Love.mp3",
           timeCategory: "afternoon",
      quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},





{
     name: "   Faded",
    artist: "Hayla & Nelly Furtado",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Hayla & Nelly Furtado - Faded.mp3",
           timeCategory: "afternoon",
 year: 2025
},




{
     name: "   HAPPY",
    artist: "Jessie J ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jessie J -  HAPPY.mp3",
           timeCategory: "afternoon",
   quickFade: true,
    volumeBoost: 0.35,
      year: 2025
},





{
     name: "   Bandaids ",
    artist: "Katy Perry  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Katy Perry - Bandaids.mp3",
           timeCategory: "afternoon",
  playcount: 0,
volumeBoost: 0.30
},


{
     name: " I Like Ur Look    ",
    artist: "Kim Petras    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Kim Petras  - I LIke Ur Look.mp3",
           timeCategory: "afternoon",
  playcount: 0,
volumeBoost: 0.30
},




{
     name: " Think About Us   ",
    artist: "Poppy Baskcomb   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Poppy Baskcomb - Think About Us.mp3",
           timeCategory: "afternoon",
  volumeBoost: 0.20,
year: 2025


},






{
     name: "  Tears    ",
    artist: "Sabrina Carpenter",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sabrina Carpenter - Tears.mp3",
           timeCategory: "afternoon",
volumeBoost: 0.40,
    isNew: true,
    newJingle: "track8",
   
micIntro: true,
micDelay: 4000,
 jingleTiming: "delayed"
},

{
     name: "   In The Dark  ",
    artist: "Selena Gomez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Selena Gomez - In The Dark.mp3",
           timeCategory: "afternoon",
year: 2025,
volumeBoost: 0.60
},












{
    name: " No Broke Boys",
    artist: " Disco Lines & Tinashe ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Disco Lines & Tinashe - No Broke Boys.mp3",
       timeCategory: "afternoon",
  year:2024
},




{
    name: " Peggy Gou ",
    artist: "  D.A.N.C.E ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Peggy Gou- D.A.N.C.E.mp3",
       timeCategory: "afternoon",
year: 2025
},






{
    name: "Scandalous  ",
    artist: " Griffin Tinashe ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Griffin Tinashe - Scandalous.mp3",
       timeCategory: "afternoon",
  year:2022
},


{
    name: "I Can See The Future  ",
    artist: " Tinashe  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Tinashe - I Can See The Future.mp3",
       timeCategory: "afternoon"
},






{
    name: " Nasty",
    artist: "Tinashe ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Tinashe - Nasty.mp3",
          year: 2024,
 timeCategory: "afternoon"
},


{
    name: " Crazy",
    artist: "Seal ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Seal - Crazy.mp3",
      timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.35,
    playcount: 0
},


{
    name: " Killer",
    artist: "Seal ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Adamski, Seal- Killer (1990).mp3",
      timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},







{
    name: " Gliiter and Guillotines",
    artist: " Doechii ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Doechii - Gliiter and Guillotines.mp3",
    timeCategory: "afternoon"

},




{
    name: "Mau P ",
    artist: " Tesla",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Mau P - Tesla.mp3",
       timeCategory: "afternoon",
    quickFade: true,
year: 2025
},



{
    name: "James Hype ",
    artist: " Waterfalls",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/James Hype - Waterfalls.mp3",
     isLoud: true,
loudnessValue: 0.80 ,
       timeCategory: "afternoon"
},






{
    name: " Blackberries ",
    artist: "Fischer Bbyclose",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Fischer Bbyclose - Blackberries (maxi).mp3",
       timeCategory: "afternoon",
     isLoud: true,
loudnessValue: 0.85 ,
  year: 2025
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire04.mp3",
       timeCategory: "afternoon"
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire05.mp3",
       timeCategory: "afternoon"
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire06.mp3",
       timeCategory: "afternoon"
},




{
    name: " Starchild (maxi)",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Starchild (maxi).mp3",
    timeCategory: "afternoon"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "afternoon"
},






{
    name: "  Encore (maxi)  ",
    artist: "Cheryl Lynn ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Cheryl Lynn - Encore (maxi).mp3",
   timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.45,
     isNew: true,
    newJingle: "track6"
},


{
    name: "  Regulate ",
    artist: "Warren G",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Warren G - Regulate.mp3",
   timeCategory: "afternoon",
       jingleTiming: "delayed",
 isNew: true,
    newJingle: "track9",
  
micIntro: true,
micDelay: 2000,
  jingleTiming: "delayed",
year:1994

},


















































































































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female DJ1 dance.mp3",
          volumeBoost:0.60, 
timeCategory: "afternoon"
},







{
    name: " Kiss It Better (2016)",
    artist: "Rihanna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Rihanna - Kiss It Better (2016).mp3",
    year: 2016,
timeCategory: "afternoon"

},














{
    name: "    Mellow Mellow Right On  ",
    artist: "Lowrell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lowrell - Mellow Mellow Right On.mp3",
   timeCategory: "afternoon",
     isNew: true,
    newJingle: "track7",
     jingleTiming: "delayed",

micIntro: true,
micDelay: 6000,
quickfade:true
},













{
    name: "Kings & Queens",
    artist: "Ava Max  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Ava Max - Kings & Queens.mp3",
          timeCategory: "afternoon"
},







{
    name: "    Changes ",
    artist: "ZHU ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/ZHU - Changes.mp3",
    timeCategory: "afternoon",
     isLoud: true,
loudnessValue: 0.80,
year: 2023
},












{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
            timeCategory: "afternoon"
},

















{
     name: "   Just Be ",
    artist: "Tiesto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Tiesto - Just Be.mp3",
           timeCategory: "afternoon"
},










  
 













{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
          timeCategory: "afternoon"
},








{
    name: " Doing It Too  ",
    artist: "Rochelle Jordan  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rochelle Jordan - Doing It Too (new).mp3",
   timeCategory: "afternoon",
year:2025
},














 

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
          timeCategory: "afternoon"
},
























{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
           timeCategory: "afternoon"
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
          timeCategory: "afternoon"
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle11.mp3",
          timeCategory: "afternoon"
},







{
     name: "   Fresh",
    artist: " Kool & The Gang",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Kool & The Gang -  Fresh.mp3",
           timeCategory: "afternoon",
 micIntro: true,
micDelay: 4000,
  isNew: true,
    newJingle: "track5",
volumeBoost: 1.00
},








{
     name: "  1 Thing",
    artist: " Amerie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Amerie - 1 Thing.mp3",
           timeCategory: "afternoon",
     isNew: true,
    newJingle: "track7",
     jingleTiming: "delayed",

micIntro: true,
micDelay: 5000,
year:2005
},





{
     name: "  More! More! More",
    artist: " Becky Hill",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Becky Hill - More! More! More!.mp3",
     year: 2026,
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
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame.mp3",
          timeCategory: "afternoon"
},

{
     name: " Is It Over Now ",
    artist: " Elderbrook ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Elderbrook - Is It Over Now.mp3",
       year: 2026,
    timeCategory: "afternoon",
  isNew: true,

    newJingle: "track1"


},




{
     name: " Hot In Herre",
    artist: " Nelly  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nelly - Hot In Herre.mp3",
           timeCategory: "afternoon",
    isNew: true,
    newJingle: "track7",
      jingleTiming: "delayed",

micIntro: true,
micDelay: 2000,
year:2002
},








{
     name: "   Im Your Girl Right ",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Tove Lo - Im Your Girl Right (new).mp3",
    year: 2026,
       timeCategory: "afternoon"
},




{
    name: "Never Gonna Give ",
    artist: "Rick Astley ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rick Astley - Never Gonna Give.mp3",
        timeCategory: "afternoon",
        isNew: true,
    newJingle: "track4",
quickFade: false
 
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle11.mp3",
          timeCategory: "afternoon"
},








{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
          timeCategory: "afternoon"
},





 

{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_07.mp3",
    timeCategory: "afternoon",
    volumeBoost: 0.25,
    year: 2023
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
           
 timeCategory: "afternoon"
},




{
    name: "Hideaway",
    artist: "Kiesza  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Kiesza - Hideaway.mp3",
       timeCategory: "afternoon",
   year:2014,
volumeBoost: 0.45
},














{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
          timeCategory: "afternoon"
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
            timeCategory: "afternoon"
},





{
     name: " Ocean",
    artist: "Calvin Harris  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Calvin Harris -  Ocean1.mp3",
 timeCategory: "afternoon"
},




  



{
     name: "That Feels Good",
    artist: "Jesse Ware",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jesse Ware - That Feels Good.mp3",
  timeCategory: "afternoon",
year:2023
},
 

































{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
        
timeCategory: "afternoon"
},






{
    name: " Vertigo",
    artist: "Sophie Ellis Bextor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Sophie Ellis Bextor - Vertigo.mp3",
    timeCategory: "afternoon"
},

{
    name: " Everything She Wants",
    artist: "Wham  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Wham - Everything She Wants.mp3",
    timeCategory: "afternoon",
    isNew: true,
    newJingle: "track4"
},






{
    name: " Do What You Wanna Do ",
    artist: "T - Connection ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/T - Connection - Do What You Wanna Do.mp3",
    timeCategory: "afternoon"
},














{
    name: " Flawless",
    artist: "The Ones ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/The Ones - Flawless.mp3",
  timeCategory: "afternoon",
 volumeBoost: 0.15
},






{
    name: "Rain On Me",
    artist: "Gaga & Ariana  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Gaga & Ariana - Rain on me.mp3",
    timeCategory: "afternoon"
},






{
     name: "Todays News☀️",
       artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "afternoon",
playcount: 0
   


},




{
     name: "  Lost In The View (new)",
       artist: "Elderbrook",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Elderbrook - Lost In The View (new).mp3",
    timeCategory: "afternoon",
        dateAdded: "2026-25-10",
 isNew: true,
    newJingle: "track2"


},





{
     name: "  Tarantino (new)",
       artist: "Lisa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Lisa - Tarantino (new).mp3",
    timeCategory: "afternoon",
  isNew: true,
    dateAdded: "2026-25-10",
    newJingle: "track1"
   


},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
      
timeCategory: "afternoon"
},


































{
    name: " Stellar Funk (1978)",
    artist: "Slave  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Slave - Stellar Funk (1978).mp3",
      volumeBoost:1.50,
year: 1978,
   timeCategory: "afternoon",
quickFade: true
},




{
     name:  "Another Life",
    artist: "SG Lewis ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/SG Lewis - Another Life.mp3",
     timeCategory: "afternoon"
},



{
    name: " Don't Call  Me Baby",
    artist: "Madison Avenue  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Madison Avenue - Don't Call  Me Baby.mp3",
     year: 1999,
timeCategory: "afternoon"
},

{
    name: "Still In The Groove",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker Junior - Still in the groove.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 2.45
 

},





{
    name: "Sacrifice",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Bebe Rexha - Sacrifice.mp3",
         timeCategory: "afternoon",
    year: 2021

},





{
    name: "It's Your Night",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - It's your night.mp3",
       timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 4.5
    
},







{
    name: "MK  (12inch) ",
    artist: " Dior ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/MK - Dior (12inch).mp3",
       timeCategory: "afternoon",
  year: 2025
},






  


{
    name: "A Woman Needs Love",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - A woman needs love.mp3",
        timeCategory: "afternoon",
    quickFade: true,
  volumeBoost: 3.0

},







{
    name: "Honey I'm Rich",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -Honey I'm rich.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 1.75,
     isNew: true,
    newJingle: "track4"
},


{
    name: "Jack & Jill",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr - Jack & Jill.mp3",
        timeCategory: "afternoon",
    quickFade: true,
        volumeBoost: 3.00,
    playcount: 0
},




  
{
    name: "You Can t Change That",
    artist: "Ray Parker Junior",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Ray Parker jr -You can t change that.mp3",
        timeCategory: "afternoon",
    quickFade: true,
    volumeBoost: 1.75,
    playcount: 0
},

{
    name: " She's Gone Dance On",
    artist: "Disclosure  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Disclosure - She's Gone Dance On.mp3",
     year: 2024,
isLoud: true,          
  loudnessValue: 0.70,
timeCategory: "afternoon"
},

{
    name: "  Finish Line",
    artist: "Yasmin",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Yasmin- Finish Line.mp3",
    year: 2011,
    timeCategory: "afternoon"
},



{
    name: "   6 AM  ",
    artist: "Channel Tres    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Channel Tres - 6 AM.mp3",
     year: 2022,
  timeCategory: "afternoon"


},


{
    name: "Dirty Cash",
    artist: "Adventures Of Stevie V  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Adventures Of Stevie V - Dirty Cash.mp3",
      timeCategory: "afternoon",
     quickFade: true,
  year:1989,
volumeBoost:2.8
  
},


{
    name: " Honesty",
    artist:  "Nelly Furtado  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Nelly Furtado - Honesty.mp3",
     timeCategory: "afternoon",
   year:2024
},






{
    name: "  Watchin'(2011)",
    artist: "Freemasons  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - Watchin'.mp3",
   year: 2011,
   timeCategory: "afternoon"

},




{
    name: "A Walk In The Park ",
    artist: "Nick Straker ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Nick Straker Band - A walk in the park 7inch.mp3",
    timeCategory: "afternoon",
    quickFade: true,
    playcount: 0
},





















{
    name: "Sweet Baby",
    artist: "Macy Gray",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Macy Gray Sweet Baby.mp3",
    timeCategory: "afternoon",
quickFade: true,
volumeBoost: 0.25

},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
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
    name: "   Dopamine ",
    artist: "Purple Disco Machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Purple Disco Machine - Dopamine.mp3",
  timeCategory: "afternoon"

 },





{
    name: " Fast",
    artist: "Saweetie",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Saweetie - Fast.mp3",
   year: 2021,
 timeCategory: "afternoon"

 },








{
    name: " You Are The Universe",
    artist: "Full Flava",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Full Flava - You are the universe.mp3",
    timeCategory: "afternoon",
    volumeBoost: 0.50,
   year : 2006
},



 
{
    name: " Run On Love",
    artist: "Lucas Nord   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Lucas Nord - Run On Love.mp3",
   timeCategory: "afternoon",
     isLoud: true,
loudnessValue: 0.80 
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj5.mp3",
         
  timeCategory: "afternoon"
},









{
    name: "   Creep (1994)  ",
    artist: "TLC ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/TLC - Creep.mp3",
  timeCategory: "afternoon"
},





{
    name: "  Whatta Man (1993)  ",
    artist: "Salt N Pepa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Salt N Pepa - Whatta Man.mp3",
  timeCategory: "afternoon",
quickFade: true,
year: 1993
},










{
    name: "  Lucky Star (2000)  ",
    artist: "Superfunk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Superfunk - Lucky Star.mp3",
 timeCategory: "afternoon",
 year: 2000
},




{
    name: "   No Scrubs (1999)  ",
    artist: "TLC ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path:"https://sunnyhotradio.com/muziek/oldies07/TLC - No Scrubs.mp3",
  timeCategory: "afternoon",
year: 1999
},






{
    name: "Round Round (2002)",
    artist: "Sugababes",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Sugababes - Round Round.mp3",
     timeCategory: "afternoon",
    year: 2002
},
























































































































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
  timeCategory: "afternoon"

},

 

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "afternoon"
},





{
    name: "How We Do It",
    artist: "Sean Paul & Pia Mia",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sean Paul & Pia Mia - How do we do it.mp3",
    timeCategory: "afternoon"
},







































































































































{
    name: " Shy Guy (1995)",
    artist: "Diana King  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Diana King - Shy guy.mp3",
    timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.65,
year: 1995
},

{
    name: " Persuasive",
    artist: "Doechii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Doechii - Persuasive.mp3",
    timeCategory: "afternoon"
},





{
    name: "Gimme That Funk (1978)",
    artist: "Dennis Coffey  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Dennis Coffey - Gimme That Funk (1978).mp3",
    timeCategory: "afternoon",
year: 1978

},






{
    name: "Was That All That Was",
    artist: "Carleen Anderson",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Carleen Anderson - Was that all that was.mp3",
timeCategory: "afternoon",
  quickFade: true,
year: 2007
},



{
    name: " I Dont Wanna Hurt You ",
    artist: "Clean Bandit ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Clean Bandit - I Dont Wanna Hurt You.mp3",
            timeCategory: "afternoon",
volumeBoost: 0.10
},


{
    
    name: "Deephouse",
    artist: "Vibey",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Vibey03.mp3",
     timeCategory: "afternoon",
  quickFade: true,
  volumeBoost: 0.40,
     eq: { bass: 1, mid: 0, treble: +1 } ,
 playcount: 0

},




{
    name: "Never Can Say Goodbye (12inch)",
    artist: "Communards",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Communards - Never can say goodbye 12inch.mp3",
    timeCategory: "afternoon",
 volumeBoost: 0.70,
 quickFade: true

},




{
     name: " Missing  ",
    artist: "Everything But The Girl ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Everything But The Girl - Missing.mp3",
    timeCategory: "afternoon",
    volumeBoost: 2.45,
  year:1994,
    newJingle: "track4",
  isNew: true

},


{
    name: "  Rain Down Love",
    artist: "Siedah Garret ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Siedah Garret - Rain down Love.mp3",
    timeCategory: "afternoon",
year:2006
},


{
    name: "   The Finest   ",
    artist: "SOS Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - The Finest (DJ'S Remix).mp3",
    timeCategory: "afternoon",
   quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},


{
    name: " Oh Sheila",
    artist: "Ready For The World ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Ready For The World - Oh Sheila.mp3",
  
   timeCategory: "afternoon"
},



{
     name: "  Deephouse ",
    artist: "Vibey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Vibey02.mp3",
    timeCategory: "afternoon",
  volumeBoost: 1.0


},


{
     name: "  Deephouse ",
    artist: "Vibey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Vibey01.mp3",
     timeCategory: "afternoon",
 volumeBoost: 1.0
 

},















{
    name: "Better Than Ever",
    artist: "Nona",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Nona - Beter than ever.mp3",
  timeCategory: "afternoon"
},


{
    name: "  Slow Song",
    artist: "The Knocks",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/The Knocks - Slow Song.mp3",
    timeCategory: "afternoon"

},



{
    
    name: "Deephouse",
    artist: "Vibey",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Vibey04.mp3",
      timeCategory: "afternoon",
  volumeBoost: 0.40,
     eq: { bass: 1, mid: 0, treble: +1 } ,
 playcount: 0

},




{
    name: "  Love Me  ",
    artist: "Inna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Inna - Love Me.mp3",
    timeCategory: "afternoon",
    year: 2024
},





{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
   timeCategory: "afternoon"
 },








{
    name: " Fade To Grey",
    artist: "Visage ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Visage - Fade to Grey.mp3",
    timeCategory: "afternoon",
    quickFade: true
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "afternoon"
},







{
   name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
    timeCategory: "afternoon"
},



{
    name: "Girl Get Up ",
    artist: "Doechii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Doechii - Girl Get Up (new).mp3",
  timeCategory: "afternoon",
  year: 2026

},





{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
    timeCategory: "afternoon"


},





{
    name: "Nobody is There (new)",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - Nobody is There (new).mp3",
year: 2026,
    timeCategory: " afternoon",
  isNew: true,
    dateAdded: "2026-15-06",
    newJingle: "track2"

}, 






{
    name: "   Still Believe",
    artist: "Mary J. Blige ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Mary J. Blige - Still Believe In Love.mp3",
  


  timeCategory: "afternoon"
},




{
    name: "   Woman Of The Ghetto (1969) ",
    artist: "Marlena Shaw ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Marlena Shaw - Woman Of The Ghetto.mp3",
       timeCategory: "afternoon",
year: 1969,
  isNew: true,

    newJingle: "track3"

},








{
    name: " Closer",
    artist: "Saweetie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Saweetie - Closer.mp3",
  timeCategory: "afternoon"

},






{
     name: " Pearls ",
    artist: "Jesse Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jesse Ware - Pearls.mp3",
   timeCategory: "afternoon"
},




{
     name: "   Giving Me  ",
    artist: "Jazzy  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jazzy  - Giving Me.mp3",
  timeCategory: "afternoon"
},









{
    name: "  Drinkin'",
    artist: "JoelCorry & Rita Ora ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/JoelCorry & Rita Ora - Drinkin'.mp3",
  


     timeCategory: "afternoon"
},

{
    name: "  Past Life ",
    artist: "Jonas Blue ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jonas Blue - Past Life.mp3",
  


     timeCategory: "afternoon"
},



{
    name: "Hollywood  ",
    artist: "Miami Funk Machine ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Miami Funk Machine - Hollywood.mp3",
     timeCategory: "afternoon"


},


{
     name: " Pure Love",
    artist: "Crystal Waters  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Crystal Waters - Pure Love.mp3",
    timeCategory: "afternoon",
  volumeBoost: 0.25

},

{
     name: "  Music Sounds Better With You",
    artist: "Stardust ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stardust - Music Sounds Better With You.mp3",
    timeCategory: "afternoon",
  volumeBoost: 2.0,
quickFade: true,
  isNew: true,

    newJingle: "track4",
},



{
    name: "  AM-FM",
    artist: "Natasha King",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Natasha King - AM-FM.mp3",
         timeCategory: "afternoon"

}, 


{
    name: "    Starboy ",
    artist: "The Weeknd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/The Weeknd - Starboy.mp3",
     timeCategory: "afternoon",
quickFade: true
},


{
    name: " Ti Sento (maxi single)",
    artist: "Matia Bazar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Matia Bazar - Ti Sento (maxi single).mp3",
         timeCategory: "afternoon"
}, 

{
    name: "Deep In Your Love",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha & Alok - Deep In Your Love.mp3",
         timeCategory: "afternoon",
 year: 2024
}, 

{
    name: " One In A Million",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - One In A Million.mp3",
         timeCategory: "afternoon"
}, 


{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
    timeCategory: "afternoon"


},








{
    name: "Follow Me",
    artist: "Pabllo Vittar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Pabllo Vittar - Follow Me.mp3",
     timeCategory: "afternoon",
 isLoud: true,          
  loudnessValue: 0.80,
    year: 2022
},






{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "afternoon"
},













{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "afternoon"
 },




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
   timeCategory: "afternoon"
 },




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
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
    name: "In The Mix",
    artist: "Mix Masters Feat. Mc Action",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Mix masters feat. Mc Action - In the mix.mp3",
   timeCategory: "afternoon",
 quickFade: true
},



{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes2.mp3",
        timeCategory: "afternoon"
},


 



{
    name: " Another",
    artist: "Muni Long",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Muni Long - Another.mp3",
  year:2022,
   timeCategory: "afternoon"
 },







{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "afternoon"
},



{
    name: "Devils Gun (12inch)",
    artist: "CJ & Co  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/CJ & Co - Devils Gun.mp3",
     timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.25,
    year:1977
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
   timeCategory: "afternoon"
 },

 
















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "afternoon"
 },


















{
    name: " Scream",
    artist: "Michael Jackson & Janet Jackson  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Michael Jackson , Janet Jackson -  Scream.mp3",
   timeCategory: "afternoon"
 },






{
     name: "  Take Over ",
    artist: "Rihanna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rihanna - Take Over.mp3",
    timeCategory: "afternoon",
 year: 2026

   


},










{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
   timeCategory: "afternoon"
 },












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
     timeCategory: "afternoon"
 },

 


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
    timeCategory: "afternoon"
 },

 

{
     name: " I Feel So Free",
    artist: " Madonna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Madonna - I Feel So Free (new).mp3",
    timeCategory: "afternoon",
     newJingle: "track2",
year: 2026,
isNew: true
},


{
     name: "  If Its Not Love ",
    artist: "Zerb & Rita Ora",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Zerb & Rita Ora - If Its Not Love.mp3",
    timeCategory: "afternoon",
 year: 2026,
isNew: true,
    newJingle: "track1"


},



{
     name: "  The Funk Phenomena",
    artist: "Armand Van Helden ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Armand Van Helden - The Funk Phenomena.mp3",
    timeCategory: "afternoon",
volumeBoost: 1.5
},


{
     name: " RunWay",
    artist: "Lady Gaga  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Lady Gaga - RunWay (new).mp3",
    timeCategory: "afternoon",
 year: 2026,
isNew: true,
    newJingle: "track1"
},

{
     name: "  Carousel ",
    artist: "Cannons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Carousel (new).mp3",
   timeCategory: "afternoon",
 year: 2026,
isNew: true,
    newJingle: "track2"
},


















{
     name: " Better Of Alone (1998) ",
    artist: "Alice Deejay ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Alice Deejay - Better Of Alone (1998).mp3",
    timeCategory: "afternoon",
  year:1998,
   quickfade: true
   

},






{
     name: " Insomnia (1995) ",
    artist: "Faithless ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Faithless - Insomnia (1995).mp3",
    timeCategory: "afternoon",
   quickfade: true,
   year:1995
   


},


{
     name: " Chained To The Rhythm  ",
    artist: "Katy Perry ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Katy Perry - Chained To The Rhythm.mp3",
    timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 0.55,
  year: 2017
},






{
     name: "  Nobody's Girl ",
    artist: "Tate McRae ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Tate McRae - Nobody's Girl.mp3",
    timeCategory: "afternoon",
       year: 2025
   


},


{
     name: "  Bring Me To Life ",
    artist: "Tiesto  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Tiesto - Bring Me To Life.mp3",
    timeCategory: "afternoon",
   year: 2025
   


},



{
    name: "   Feel So Real (maxi)",
    artist: " Steve Arrington",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Steve Arrington - Feel So Real (maxi).mp3",
    timeCategory: "afternoon",
       volumeBoost:3.00
},


{
     name: "  In Your Eyes",
    artist: "The Weeknd  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/The Weeknd - In Your Eyes.mp3",
    timeCategory: "afternoon",
   year:2020
   


},






{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "afternoon"
  
},





{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "afternoon"
  
},











{
     name: "Sunny  ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
   timeCategory: "afternoon"
  
},


{
    name: "  Keep On Dancin' ",
    artist: "Garys Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Garys Gang - Keep on dancin'.mp3",
      timeCategory: "afternoon",
volumeBoost: 2.0,
  year: 1979
},




{
    name: "  Talk It Over (new)",
    artist: "Leon Bridges ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Leon Bridges - Talk It Over (new).mp3",
      timeCategory: "afternoon",
year:2026,
    dateAdded: "2026-25-08",
  isNew: true,

    newJingle: "track2"  
},




{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
   timeCategory: "afternoon"
  
},











{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
    timeCategory: "afternoon"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
    timeCategory: "afternoon"
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "afternoon"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
   timeCategory: "afternoon"
},































{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
   timeCategory: "afternoon"
 },




















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
    timeCategory: "afternoon"
 },






{
    name: " I Get Lonely",
    artist: "Janet Jackson  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Janet Jackson - I Get Lonely.mp3",
   timeCategory: "afternoon"
 },




















{
    name: "Booty Call",
    artist: "Aronchupa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Aronchupa - Booty Call.mp3",
   timeCategory: "afternoon"
 },


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire04.mp3",
       timeCategory: "afternoon"
},


{
    name: " All In Mix",
    artist: "KC Sunshine Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/KC - All In Mix.mp3",
year: 1975,
    timeCategory: " afternoon"
}, 

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire05.mp3",
       timeCategory: "afternoon"
},


{
    name: " Carwash",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Rose Royce - Carwash Crossfade.mp3",
year: 1976,
    timeCategory: " afternoon"
}, 



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire06.mp3",
       timeCategory: "afternoon"
},








{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
         
 timeCategory: "afternoon"
 },










{
    name: "  Crucify",
    artist: "Emma Hewitt ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Emma Hewitt - Crucify (Richi Remix).mp3",
    timeCategory: "afternoon",
year:2012
},

















{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
   timeCategory: "afternoon"
 },




{
     name: "  The Deep ",
    artist: "Donna Summer ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Donna Summer The Deep.mp3",
    volumeBoost: 2.00,
timeCategory: "afternoon"
},













{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "afternoon"
 },




{
    name: "Take My Breath",
    artist: "The Weeknd",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/The weeknd - Take my breath.mp3",
   timeCategory: "afternoon",
 quickFade: true,
  year: 2022
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "afternoon"
},



{
     name: "   Dream Of You",
    artist: "Stu Air ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Stu Air - Dream Of You.mp3",
     timeCategory: "afternoon"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "afternoon"
},




{
    name: "Satisfaction",
    artist: "Benny Benassi",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Benny Benassi - Satisfaction.mp3",
     timeCategory: "afternoon"
},







{
    name: "Nothing More To Say",
    artist: "Calvin Harris  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Calvin Harris - Nothing more to say.mp3",
       timeCategory: "afternoon"
},


















{
    name: "   Jenny",
    artist: "Bandit & Belfort   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Bandit & Belfort - Jenny.mp3",
       timeCategory: "afternoon",
   isLoud: true,          
  loudnessValue: 0.75 
},








{
    name: " Closer To The Floor ",
    artist: "Jazzy & Ankhoï ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jazzy & Ankhoï - Closer To The Floor.mp3",
  timeCategory: "afternoon"
},



{
    name: "  A little Bit Wild ",
    artist: "Sophie And The Giants  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Sophie And The Giants - A little Bit Wild.mp3",
  timeCategory: "afternoon",
  year:2025
},










{
    name: "No One's Gonna Love You (1984)",
    artist: "SOS Band ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/SOS Band - No One's Gonna Love You (1984).mp3",
    timeCategory: "afternoon",
year:1984
},

{
     name: " Take Me To The Top",
    artist: "Advance ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Advance - Take me to the top.mp3",
   timeCategory: "afternoon",
volumeBoost: 2.70,
year: 1982
},

{
     name: "Oh My",
    artist: "Moby ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Moby - Oh my.mp3",
    timeCategory: "afternoon",
   year:1999
},




 {
     name: "  Patient Zero (new) ",
    artist: "Taylor Swift ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Taylor Swift - Patient Zero (new).mp3",
       dateAdded: "2026-25-10",
  isNew: true,
    newJingle: "track2",
   timeCategory: "afternoon"

},


 {
     name: "Giant In My Heart ",
    artist: "Kiesza  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - Giant In My Heart.mp3",
 volumeBoost: 1.5,
    timeCategory: "afternoon",
year: 2014
},


 {
     name: " Sound Of A Woman ",
    artist: "Kiesza ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - Sound Of A Woman.mp3",
 year: 2014,
 timeCategory: "afternoon"

},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
   timeCategory: "afternoon"
},










{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "afternoon"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "afternoon"
},


{
     name: " I Can't Wait",
    artist: "Solardo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Solardo - I Can't Wait.mp3",
    timeCategory: "afternoon",
  year:2022
},

{
     name: " Walking On Sunshine ",
    artist: "Rockers Revenge ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Rockers Revenge - Walking On Sunshine (12inch).mp3",
   timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 2.55,
    playcount: 0,
  eq: { bass: 2, mid: 1, treble: +1 }
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "afternoon"
},



 












{
    name: " Cold Heart",
    artist: "Elton John & Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Elton & Dua - Cold Heart.mp3",
   timeCategory: "afternoon",
year: 2021
},







{
    name: " Is This The Future (1985)",
    artist: "Fatback ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Fatback - Is This the Future.mp3",
    timeCategory: "afternoon",
     quickFade: true,
    volumeBoost: 2.5,
 year: 1985
},



 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
   timeCategory: "afternoon"
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  

   timeCategory: "afternoon"
},
{
    name: "Break The Rules",
    artist: "Charli XCX",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Charli XCX - Break the Rules.mp3",
   isLoud: true,          
  loudnessValue: 0.55,  
  year:2022,
   timeCategory: "afternoon"

},

 







{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
     timeCategory: "afternoon"
},

{
  
    name: "A Second To Midnight",
    artist: "Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kylie Minogue &Years & Years  -A second to midnight.mp3",
     timeCategory: "afternoon",
  year: 2021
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
    name: "   Good Times  ",
    artist: "Chic vs Sugarhill Gang ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Chic vs Sugarhill Gang - Good Times.mp3",
  timeCategory: "afternoon",
     quickFade: true,
  volumeBoost: 0.10,
    playcount: 0,
  eq: { bass: 1, mid: 1, treble: +1 } 
},













 
{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
   timeCategory: "afternoon"
},
 







 {
     name: "The Crown",
    artist: "Gary Byrd   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Gary Byrd - The Crown.mp3",
 volumeBoost: 3.5,
 timeCategory: "afternoon"

},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "afternoon"
},












{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
   timeCategory: "afternoon"
},


{
    name: " I O U (1983) ",
    artist: "Freeez ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Freeez - IOU.mp3",
    timeCategory: "afternoon",
    year:1983

},





{
    name: "  You and I (1979)",
    artist: "Delegation   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Delegation - You and I.mp3",
    timeCategory: "afternoon",
    year:1979


},






 
{
     name: "  Don't Think Twice ",
    artist: "Rita Ora  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Rita Ora - Don't Think Twice.mp3",
   timeCategory: "afternoon",
year: 2023
},


{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
   timeCategory: "afternoon"
},





{
     name: " Time After Time",
    artist: "Pacal Letoublon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Pacal Letoublon - Time After Time.mp3",
   timeCategory: "afternoon",
   year: 2023
},

{
    name: " Pillow Fight (new)",
    artist: " Tinashe",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Tinashe - Pillow Fight (new).mp3",
       dateAdded: "2026-25-09",
 timeCategory: "afternoon",
    isNew: true,
    newJingle: "track2"
},



{
    name: " Satisfy (new)",
    artist: "Calvin Harris ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Calvin Harris - Satisfy (new).mp3",
            timeCategory: "afternoon",
    dateAdded: "2026-25-07",
year: 2026,
  isNew: true,
    newJingle: "track2"
},











{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
   timeCategory: "afternoon"
},



{
    name: "Love You Yes",
    artist: "Beverlei Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Love you yes- Beverlei Brown.mp3",
  year: 2001,
   timeCategory: "afternoon",
quickFade: true
},



{
     name: " In Your Head",
    artist: "Nicky Doll ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Nicky Doll - In Your Head.mp3",
        timeCategory: "afternoon",
year: 2026
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "afternoon"
},
















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
   timeCategory: "afternoon"
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
   timeCategory: "afternoon"
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
   timeCategory: "afternoon"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "afternoon",

},



{
    name: "Hallucinate",
    artist: "Dua Lipa  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Dua Lipa - Call my name.mp3",
   timeCategory: "afternoon",
volumeBoost: 0.10,
year:2020
},








{
    name: "We Got Our Own Thang",
    artist: "Heavy D & The Boyz ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Heavy D & The Boyz - We Got Our Own Thang.mp3",
      timeCategory: " afternoon",
    quickFade: true,
    playcount: 0,
    volumeBoost: 0.55
},





{
    name: "Show It To Me",
    artist: "Nightclub ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Nightclub - Show it to me.mp3",
     timeCategory: "afternoon",
year: 2016

},



{
    name: " Bottoms Up 2.0",
    artist: "Keke Palmer",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Keke Palmer - Bottoms up 2.0.mp3",
  


     timeCategory: "afternoon"
},











{
    name: "Hollywood",
    artist: "Madonna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Madonna - Hollywood.mp3",
       timeCategory: "afternoon",
volumeBoost: 070
},



{
    name: "To Be Loved",
    artist: "Lizzo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Lizzo - To be loved.mp3",
      timeCategory: "afternoon"
},


{
    name: "Chillhouse Del Mar",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/chillhouse del mar02.mp3",
      timeCategory: "afternoon",
   isLoud: true,          
  loudnessValue: 0.80,    
     quickFade: true
},

{
    name: "Chillhouse Del Mar",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/chillhouse del mar03.mp3",
      timeCategory: "afternoon",
   isLoud: true,          
  loudnessValue: 0.80,    
     quickFade: true
},



{
    name: "Chillhouse Del Mar",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/chillhouse del mar01.mp3",
      timeCategory: "afternoon",


   isLoud: true,          
  loudnessValue: 0.80,    
     quickFade: true
},







{
     name: "  When I'm Dancing ",
    artist: "Kiesza ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - When I'm Dancing (new).mp3",
      timeCategory: "afternoon",
 year: 2026,
    newJingle: "track2",
isNew: true
},











{
    name: " Good Luck",
    artist: "Mabel, Jack Jones , Galantis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Mabel, Jack Jones , Galantis - Good Luck.mp3",
       timeCategory: "afternoon",
year:2022
},















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  

      timeCategory: "afternoon"
},





{
     name: " Rock With You  ",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Michael Jackson - Rock With You (purrfection).mp3",
    timeCategory: "afternoon"
},











{
    name: "Seven Days ",
    artist: "Jamiroquaii",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Jamiroquaii - Seven Days in sunny  Junet.mp3",
  


      timeCategory: "afternoon"
},

























{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
        timeCategory: "afternoon"
},













{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
       timeCategory: "afternoon"
},
 




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
       timeCategory: "afternoon"
},




{
     name: "    Be My Lover (12inch) ",
    artist: "La Bouche",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/La Bouche - Be My Lover (12inch).mp3",
           timeCategory: "afternoon",
      quickFade: true
     
},


{
     name: "Dance Dance Dance",
    artist: "Chic  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Chic - Dance Dance Dance (maxi).mp3",
  volumeBoost: 0.80,
 timeCategory: "afternoon"

},



{
    name: " Corner Of The Earth",
    artist: "Jamiroquai ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Jamiroquai - Corner of the Earth.mp3",
       timeCategory: "afternoon"
},




{
    name: "  Ibiza (mini mix) ",
    artist: "  Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Ibiza mini mix - Ministry of Sound1.mp3",
   timeCategory: "afternoon",
  playcount: 0,
volumeBoost: 0.10
},


{
    name: "  Ibiza (mini mix) ",
    artist: "  Ministry Of Sound",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Ibiza mini mix - Ministry of Sound2.mp3",
   timeCategory: "afternoon",
  playcount: 0,
volumeBoost: 0.10
},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
   timeCategory: "afternoon"
},

























{
    name: "   Drifting",
    artist: "Tiesto",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Tiesto - Drifting.mp3",
    isLoud: true,
   loudnessValue: 0.90 ,
   timeCategory: "afternoon"
},


{
    name: "  Now U Do",
    artist: "DJ Seinfeld ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/DJ Seinfeld - Now U Do.mp3",
     timeCategory: "afternoon",
year:2024
},









{
    name: "  I Can t Wait ",
    artist: "Bob Sinclar & Kiesza  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Bob Sinclar & Kiesza - I Can t Wait.mp3",
       timeCategory: "afternoon",
 year: 2026,
isNew: true,
      newJingle: "track1"
},


{
    name: "Obsessed",
    artist: "Calvin Harris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Calvin Harris - Obsessed.mp3",
    timeCategory: "afternoon",
year: 2022

},







{
    name: "  Hot Water",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Hot Water.mp3",
timeCategory: "afternoon",
year: 1984,
quickfade: true
},



{
     name: "Only You",
    artist: "Alesso & Sentinel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Alesso & Sentinel - Only You.mp3",
        timeCategory: "afternoon"
},


{
    name: "How Long",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Tove Lo - How Long.mp3",
      timeCategory: "afternoon",
volumeBoost: 0.40
},




{
    name: " Sex Lies",
    artist: "Latto ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Latto - Sex Lies.mp3",
       timeCategory: "afternoon",
year:2020

},


{
    name: "Autonomy",
    artist: "Bob Harsher ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Bob Harsher - Autonomy.mp3",
          volumeBoost:0.30,  
timeCategory: "afternoon",
  year: 2022

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
          
timeCategory: "afternoon"


},



{
    name: " Loose My Mind (new)",
    artist: "Babel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Babel - Loose My Mind (new).mp3",
          volumeBoost:0.30,  
timeCategory: "afternoon",
    isNew: true,
        jingleTiming: "delayed",
newJingle: "track2",
year:2026

},



 
{
    name: " Say Something (new) ",
    artist: "Becky Hill ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Becky Hill - Say Something (new).mp3",
     volumeBoost:0.70,  
   timeCategory: "afternoon",
   
    isNew: true,
    newJingle: "track2",
year:2026

},





{
    name: "  Touch Touch (new)",
    artist: "Haute & Freddy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Haute & Freddy - Touch Touch (new).mp3",
    volumeBoost:1.50,  
   timeCategory: "afternoon",
   year:2026,
    isNew: true,
   volumeBoost: 1.00,
 newJingle: "track1"
},


{
    name: "  Come Back To Me (new) ",
    artist: "Jungle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jungle - Come Back To Me .mp3",
          volumeBoost:0.30,  
timeCategory: "afternoon",
     isNew: true,
    newJingle: "track1",
dateAdded: "2026-25-11",
year:2026

},

{
    name: "  Bass Persuades (new)",
    artist: "Miley Cyrus",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Miley Cirus - Bass Persuades (new).mp3",
          volumeBoost:0.30,  
timeCategory: "afternoon",
       jingleTiming: "delayed",
    isNew: true,
    newJingle: "track1",
year:2026

},







{
    name: "Doing It",
    artist: "Rita Ora",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Rita Ora - Doing It.mp3",
       timeCategory: "afternoon",
quickFade: true,
  year: 2014
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle11.mp3",
     timeCategory: "afternoon"


},

{
    name: "  Whatever",
    artist: "Kygo & Ava Max ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Kygo & Ava Max - Whatever.mp3",
       timeCategory: "afternoon",
 isLoud: true,          
  loudnessValue: 0.80,
year: 2024


},

{
    name: " You Ain't The Only One",
    artist: "Mary J. Blige  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Mary J. Blige - You Ain't The Only One.mp3",
    timeCategory: "afternoon",
   quickFade: true,
   year:2024,
   isLoud: true,          
    loudnessValue: 0.65
},

{
    name: "Baby",
    artist: "Charli XCX",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Charli XCX - Baby.mp3",
   isLoud: true,          
  loudnessValue: 0.80,  
  year:2022,
   timeCategory: "afternoon"


},

{
    name: " Moth To A Flame",
    artist: "The Weeknd",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/The weeknd - Moth to a flame2.mp3",
        timeCategory: "afternoon"



},






{
     name: "Todays News☀️",
        artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "afternoon"

   
},



















{
    name: "  All Nighter",
    artist: "Tiesto  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Tiesto - All Nighter.mp3",
     timeCategory: "afternoon"



},

{
  
    name: "Apologize",
    artist: "Timbaland",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Timbaland - Apologize.mp3",
     timeCategory: "afternoon",
year:2007


},






{
    name: "   True Colors   ",
    artist: "Jalisa Rey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jalisa Rey - True Colors.mp3",
    timeCategory: "afternoon"
},









{
    name: " Gonna Get Over You",
    artist: "Full Flava  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Full Flava - Gonna get over you.mp3",
   timeCategory: "afternoon",
year: 2011,
quickFade: true
},


{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
    timeCategory: "afternoon"
},


{
    name: " Magic",
    artist: "Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Kylie Minogue - Magic.mp3",
   timeCategory: "afternoon"
},



{
     name: " Cherie ",
    artist: "Darius",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Darius - Cherie.mp3",
    timeCategory: "afternoon",
   year:2022
},



{
     name: "  In Love ",
    artist: "Minellli & Inna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Minellli & Inna - In Love.mp3",
    timeCategory: "afternoon"
},





{
     name: "Believe In Magic  ",
    artist: "Jessie J",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jessie J - Believe In Magic.mp3",
    timeCategory: "afternoon",
year: 2025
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
     name: "The Dead Dance  ",
    artist: "Lady Gaga ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Lady Gaga - The Dead Dance.mp3",
    timeCategory: "afternoon",
  year:2025
},


{
     name: "  Obsessed ",
    artist: "Calvin Harris ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Calvin Harris - Obsessed.mp3",
  timeCategory: "afternoon",
year: 2022
},







{
     name: " Don t Stop Till",
    artist: "Michael Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Michael Jackson - Don t Stop Till.mp3",
    timeCategory: "afternoon",
   quickFade: true,
   playcount: 0,
 eq: { bass:1, mid: 1, treble: 0 } ,
volumeBoost:1.30
},





{
     name: "Todays News☀️",
        artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "afternoon"

   


},







{
    name: "Calabria",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bebe Rexha - Calabria.mp3",
   timeCategory: "afternoon",
   isLoud: true,
  loudnessValue: 0.80 
},






{
  name: " One In A Million",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - One In  a cross religio.mp3",
year: 2023,
    timeCategory: "afternoon"
}, 






































































//evening





















{
    name: "    End Of An Era  ",
    artist: "Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Dua Lipa - End Of An Era.mp3",
    timeCategory: "evening",
year: 2024
},






























{
    name: " Better",
    artist: "MK, Burns  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/MK, Burns - Better.mp3",
    timeCategory: "evening",
     isNew: true,
    newJingle: "track7",
   
micIntro: true,
micDelay: 3000,
  jingleTiming: "delayed",
year: 2022
},





{
    name: "Blinding Lights",
    artist: "The Weeknd  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/The weeknd - Blinding Lights.mp3", 
    timeCategory: "evening",
  quickFade: true,
year: 2020

},














































{
    name: "Big Energy",
    artist: "Latto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Latto - Big Energy.mp3",
    timeCategory: "evening",
  quickFade: true
},


{
    name: " Chain My Heart",
    artist: "Topic & Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Topic & Bebe Rexha - Chain my heart.mp3",
     timeCategory: "evening",
  quickFade: true
},






{
  
    name: "Family",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Bebe Rexha - Family.mp3",
     timeCategory: "evening",
volumeBoost: 0.50,
year: 2021
},



{
    name: "Classic",
    artist: "The Knocks",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/The Knocks - Classic.mp3",
    timeCategory: "evening",
volumeBoost: 0.50,
    isNew: true,
    newJingle: "track7",
    jingleTiming: "delayed",

micIntro: true,
micDelay: 4000,
year:2016
},








{
    name: "Good Ones",
    artist: "Charli XCX ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Charli XCX - Good Ones.mp3",
     timeCategory: "evening",
  quickFade: true,
year: 2021
},


















{
    name: "  Stay On Me  ",
    artist: "Sophie Ellis Bextor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sophie Ellis Bextor -  Stay On Me.mp3",
   timeCategory: "evening",
   year:2025
},


{
    name: " Freed From Desire (1996)  ",
    artist: "Gala  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gala - Freed From Desire (1996).mp3",
   timeCategory: "evening",
   playcount: 0,
   year:1996,
   volumeBoost: 0.40,
  isNew: true,
    jingleTiming: "delayed",
   
micIntro: true,
micDelay: 2000,
 newJingle: "track7"
},



{
    name: "Touch Me ",
    artist: "Rui Da Silva (2007)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Rui da Silva - Touch Me.mp3",
    year:2007,
    timeCategory: "evening",
  quickFade: true
},





{
     name: "   Freak Me Now ",
    artist: "Jessie Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jessie Ware - Freak Me Now.mp3",
     timeCategory: "evening"
},




{
     name: "  Love On You",
    artist: "Jason Warrior  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jason Warrior - Love On You.mp3",
     timeCategory: "evening"
},










{
  
    name: "Good Form",
    artist: "Nicki Minaj ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nicki Minaj - Good Form.mp3",
     timeCategory: "evening",
  year: 2018
},








{
    name: "Beautiful",
    artist: "Snoop Dogg",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Snoop Dogg - Beautiful (Official Music Video) ft. Pharrell Williams.mp3",
     timeCategory: "evening"
},





{
    name: "Pretty Girls",
    artist: "Will Smith",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Will Smith - Pretty Girls.mp3",
    
   volumeBoost: 0.45,

 timeCategory: "evening"

},





{
    name: "Rumours",
    artist: "Lizzo",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Lizzo - Rumours.mp3",
     timeCategory: "evening",
volumeBoost: 0.10
},







{
    name: " Still Bad",
    artist: "Lizzo",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Lizzo - Still Bad.mp3",
     timeCategory: "evening"
},














{
    name: "Paradise",
    artist: "Medusa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Medusa - Paradise.mp3",
   timeCategory: "evening",
year: 2020
},










{
    name: "  Ask And You Shall Receive",
    artist: "Rita Ora ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Rita Ora - Ask And You Shall Receive.mp3",
      timeCategory: "evening"
},


{
    name: " Truth Or Dare",
    artist: "Tyla  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Tyla - Truth Or Dare.mp3",
    isNew: true,
     newJingle: "track8",
    jingleTiming: "delayed",
 
micIntro: true,
micDelay: 2000,
timeCategory: "evening"
},





























 









{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
   timeCategory: "evening"
},




{
    name: " Bring Your Love",
    artist: "Madonna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Madonna - Bring Your Love (new).mp3",
    year: 2026,
timeCategory: "evening"

},















{
     name: " Time After Time",
    artist: "Pacal Letoublon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Pacal Letoublon - Time After Time.mp3",
   timeCategory: "evening",
    year: 2023
},



{
    name: " Car Keys",
    artist: "Alok & Ava Max    ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Alok & Ava Max - Car Keys.mp3",
   timeCategory: "evening"
},




{
     name: "  Welcome To The Opera",
    artist: "Anyma  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Anyma & Grimes - Welcome To The Opera.mp3",
   timeCategory: "evening"
},





{
    name: " Stay With Me",
    artist: "Calvin Harris",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Calvin Harris - Stay with me.mp3",
     timeCategory: "evening"
},
























{
    name: "Booty Call",
    artist: "Aronchupa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Aronchupa - Booty Call.mp3",
 timeCategory: "evening"
},






{
    name: "  Swim ",
    artist: "Becky Hill ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Becky Hill - Swim.mp3",
 timeCategory: "evening",
     isLoud: true,
loudnessValue: 0.80 ,
year: 2024
},

{
    name: "  Work With You Love ",
    artist: "Alok    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Alok - Work With You Love.mp3",
   timeCategory: "evening",
   isLoud: true,
loudnessValue: 0.90
},
























{
     name: "  Tension ",
    artist: "Kylie Minogue  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Kylie Minogue - Tension.mp3",
  timeCategory: "evening",
year: 2023
},





{
    name: "   The One ",
    artist: "Inji   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Inji - The One.mp3",
   timeCategory: "evening"
},



{
    name: "Psychofreak",
    artist: "Camila Cabello ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Camila Cabello - Psychofreak.mp3",
      timeCategory: "evening"
},


{
    name: "     Trick Me ",
    artist: "Kelis ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Kelis - Trick Me.mp3",
      timeCategory: "evening",
     year: 2017
},



{
    name: "New To You",
    artist: "Calvin Harris",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Calvin Harris - New to you.mp3",
        timeCategory: "evening"
},







































{
    name: "I Wish",
    artist: "Joel Corry",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Joel Corry - I wish.mp3",
  timeCategory: "evening",
year: 2021
},












{
     name: "Experience",
    artist: "Victoria Monet ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Victoria Monet - Experience.mp3",
    timeCategory: "evening"
},







 {
     name: "  Promise Me",
    artist: "Rose Gray  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Rose Gray - Promise Me.mp3",
    isNew: true,
micDelay: 3000,
    newJingle: "track7",
    jingleTiming: "delayed",
 timeCategory: "evening"
},







{
    name: "  Mural  ",
    artist: "Swae Lee  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Swae Lee - Mural (new).mp3",
   timeCategory: "evening",
 year: 2026,
isNew: true,
    newJingle: "track2"
},










{
    name: "  Somedays ",
    artist: "Sonny Fodera & Jazzy  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Sonny Fodera & Jazzy - Somedays.mp3",
   timeCategory: "evening",
    year: 2024
},



{
    name: "   Allright",
    artist: "Victoria Monet",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Victoria - Monet - Alright.mp3",
    year: 2024,
timeCategory: "evening"

},




{
    name: "Midnight Sun",
    artist: "Zara Larsson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Zara Larsson - Midnight Sun.mp3",
    timeCategory: "evening",
isLoud: true,          
  loudnessValue: 0.80,
  isNew: true,

micIntro: true,
micDelay: 7000,
    newJingle: "track8",
    jingleTiming: "delayed",
year: 2025
},


{
    name: "I fell In Love",
    artist: "Alok & Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Alok & Kylie Minogue- I fell In Love.mp3",
    timeCategory: "evening"
},




{
    name: "Looking Now",
    artist: "Bebe Rexha   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bebe Rexha - Looking now.mp3",
   isNew: true,
    
micIntro: true,
micDelay: 5000,
jingleTiming: "delayed",
    newJingle: "track9",
 timeCategory: "evening"
},










{
    name: "Praising You",
    artist: "Rita Ora ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Rita Ora - Praising You.mp3",
  year: 2023,


  timeCategory: "evening"

},







{
    name: "  Confused ",
    artist: "Minelli ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Minelli - Confused.mp3",
  timeCategory: "evening",
 year: 2022
},



{
    name: "Die In The Disco",
    artist: "Nightclub",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nightclub - Die in the Disco.mp3",
  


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
    isNew: true,
    newJingle: "track6",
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
    isNew: true,
      
micIntro: true,
micDelay: 2000,
 newJingle: "track7",
    jingleTiming: "delayed",
  timeCategory: "evening"
}, 




{
    name: "  You Only Love Me",
    artist: "Rita Ora ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Rita Ora - You Only Love Me.mp3",

  timeCategory: "evening"
}, 



{
    name: "  Loveher",
    artist: "Romy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Romy - Loveher.mp3",
    isNew: true,
      
micIntro: true,
micDelay: 4000,
jingleTiming: "delayed",
 newJingle: "track8",
  timeCategory: "evening"
}, 









{
    name: " Caution To The Wind",
    artist: "Everything But The Girl  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Everything But The Girl - Caution To The Wind.mp3",
  timeCategory: "evening",
  isNew: true,
    
micIntro: true,
micDelay: 2000,
jingleTiming: "delayed",
    newJingle: "track9",
year: 2023
},
 
{
    name: "   Love Is My Drug ",
    artist: "Post Malone   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Post Malone - Love Is My Drug.mp3",
  timeCategory: "evening"
},


























{
    name: "  Cuff It  ",
    artist: "Beyonce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Beyoncé - Cuff It.mp3",
     timeCategory: "evening",
 quickFade: true
},













{
     name: " We Connect  ",
    artist: "Snoop Dogg ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Snoop Dogg - We Connect (new).mp3",
    timeCategory: "evening",
  volumeBoost: 0.05,
  year: 2026,
isNew: true,
    newJingle: "track2"
},


{
    name: "Damiano David & Tyla ",
    artist: "  Talk To Me ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Damiano David & Tyla - Talk To Me.mp3",
       timeCategory: "evening"
},


{
    name: " Gorgeous ",
    artist: "  Doja Cat ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Doja Cat - Gorgeous.mp3",
       timeCategory: " evening",
year:2025
},



{
    name: "All Natural ",
    artist: " Rita Ora  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rita Ora - All Natural.mp3",
       timeCategory: "evening",
  year: 2025
},



{
     name: "Boogie s In My Soul",
    artist: "Chaka Kahn",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/Chaka Kahn - Boogie s In My Soul (new).mp3",
  year: 2026,
timeCategory: "evening"

},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "evening"
},



 
{
    name: "Try",
    artist: "Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dua Lipa - Try.mp3",
      timeCategory: "evening"
},


{
    name: " Rock It (12inch)",
    artist: "Lipps Inc ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lipps Inc - Rock It (12inch).mp3",
    timeCategory: "evening",
 volumeBoost: 4.00
},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "evening"
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
       
 timeCategory: "evening"
},
















{
     name: " Best Love",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Rose Royce - Best Love (single).mp3",
         timeCategory: "evening",
  year:1982,
   isNew: true,

    newJingle: "track5",
volumeBoost:2.00
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "evening"
},







{
     name: "   Padam Padam ",
    artist: "Kylie Minogue ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Kylie Minogue - Padam Padam.mp3",
     year:2023,
timeCategory: "evening"
},



{
    name: "   Vibe Like This",
    artist: "SG Lewis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/SG Lewis - Vibe Like Thiss.mp3",
   isNew: true,
quickFade: true,
    newJingle: "track5",
 timeCategory: "evening"
}, 





{
     name: "  In Love ",
    artist: "Minellli & Inna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Minellli & Inna - In Love.mp3",
     year:2025,
timeCategory: "evening"

},




{
     name: "  Pretty Please ",
    artist: "Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Dua Lipa - Hands On Me.mp3",
    timeCategory: "evening",
    volumeBoost: 0.15,
      year:2021,
playcount: 0
},


{
     name: "  In Love Again ",
    artist: "Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Dua Lipa - In Love Again.mp3",
    timeCategory: "evening",
      
micIntro: true,
micDelay: 3000,
  isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",
volumeBoost: 1.15,
year: 2020
},


{
     name: "   Pour Toi",
    artist: "Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Dua Lipa - Pour Toi.mp3",
    timeCategory: "evening",
    volumeBoost: 0.15,
    playcount: 0
},










{
     name: "The Dead Dance",
    artist: "Lady Gaga ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Lady Gaga - The Dead Dance.mp3",
    timeCategory: "evening",
  year:2025

},








{
     name: "  Untz Untz ",
    artist: "Inji ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Inji - Untz Untz.mp3",
    timeCategory: "evening",
year: 2023
},





{
     name: "   Starlette (extended version) ",
    artist: "BB & Q Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/B B & Q Band - Starlette (extended version).mp3",
    timeCategory: "evening",
  
micIntro: true,
micDelay: 2000,
  isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed"
},


































































{
    name: "Touch Me ",
    artist: "Rui Da Silva (2007)",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "evening",
  year:2007,
 volumeBoost: 0.10
},

























































{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "evening"
},
















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
      timeCategory: "evening"
},

{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "evening"
},


{
    name: " Just got paid",
    artist: "Sigala   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sigala - Just got paid.mp3",
    timeCategory: "evening"
},

































{
    name: " Into My Body",
    artist: "Upsahl  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Upsahl - Into my body.mp3",
      timeCategory: "evening"
},









































{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
      timeCategory: "evening"
},













{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
     timeCategory: "evening"
},

 






















{
     name: "(Don't) Give Hate A Chance ",
    artist: "Jamiroquai ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jamiroquai - (Don't) give hate a chance.mp3",
     timeCategory: "evening"
},














{
    name: "Love On My Mind (2005) ",
    artist: "Freemasons",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Freemasons - Love on my mind.mp3",
     timeCategory: "evening",
   year:2005,
  isNew: true,

    newJingle: "track5",
volumeBoost: 0.10
},










{
    name: " Dance (1978)",
    artist: "Sylvester",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Sylvester- Dance 1978.mp3",
   timeCategory: "evening",
   year:1978,
volumeBoost: 0.60,
    isNew: true,
    newJingle: "track3"

},






{
    name: " On How Life Is",
    artist: "Macy Gray  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Macy Gray - On how life is.mp3",
      timeCategory: "evening"
},




{
    name: "  Satellite",
    artist: " Khalid  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Khalid - Satellite.mp3",
     timeCategory: "evening"
},




{
    name: "   Lifetime ",
    artist: "SG Lewis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/SG Lewis - Lifetime.mp3",
     
 timeCategory: "evening"
},































{
    name: "Music (12inch)",
    artist: "D Train   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/D Train - Music (12inch).mp3",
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
    name: "I Wanna Feel",
    artist: "Second City ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Second City - I wanna feel.mp3",
      timeCategory: "evening",
    isNew: true,

    newJingle: "track5",
volumeBoost: 0.10
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
       
timeCategory: "evening"
},























 




{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_05.mp3",
    timeCategory: "evening",
         year:2023,
volumeBoost: 0.25
},


{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_06.mp3",
    timeCategory: "evening",
     year:2023,
volumeBoost: 0.25
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "evening"
},
















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny dance jingle.mp3",
      timeCategory: "evening"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
       timeCategory: "evening"
},









{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
       timeCategory: "evening"
},











{
    name: "Goosebumps",
    artist: "MO",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/MO - Goosebumps.mp3",
       timeCategory: "evening",
year:2021
},



























{
    name: "No Diggity",
    artist: "Blackstreet ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Blackstreet - No Diggity ft. Dr. Dre, Queen Pen.mp3",
    timeCategory: "evening",
  volumeBoost: 0.45
},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "evening"
},
 


















{
    name: " Sweetest Pie",
    artist: "Stallion & Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Stallion & Dua Lipa - Sweetest Pie.mp3",
       timeCategory: "evening",
   year: 2022
},





{
    name: "I Need You",
    artist: "Dua Lipa  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Dua Lipa - I need you.mp3",
      timeCategory: "evening",
year: 2020
},









 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle11.mp3",
      timeCategory: "evening"
},










{
    name: "I Like It (Blowout dub)",
    artist: "Landlord",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Landlord - I like it (Blowout dub).mp3",
  

        timeCategory: "evening"
},

{
    name: "K-Jee",
    artist: "MFSB  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/MFSB - K-Jee.mp3",
         timeCategory: "evening",
    micIntro: true,
micDelay: 4000,
isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed"
},




{
    name: " Dancer (1979) ",
    artist: "Gino Soccio ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Gino Soccio - Dancer (1979).mp3",
     timeCategory: "evening",
     year:1979,
  isNew: true,

    newJingle: "track5",
volumeBoost: 0.70
},





{
    
    name: "Chillhouse Del Mar",
    artist: "Chillhouse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/chillhouse del mar05.mp3",
     timeCategory: "evening",
     isLoud: true,

loudnessValue: 0.80 
},



 
{
    
    name: "Chillhouse Del Mar",
    artist: "Chillhouse",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/chillhouse del mar06.mp3",
       timeCategory: "evening",
     isLoud: true,

loudnessValue: 0.80 
},







{
    name: " Megamix 2023",
    artist:  "Purple Disco Machine  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://purplediscomachine2023.netlify.app/Purple Disco Machine - Megamix 2023_08.mp3",
     timeCategory: "evening",
     year: 2023
},


{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
      timeCategory: "evening"
},










 





 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
       timeCategory: "evening"
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
        timeCategory: "evening"
},




   {
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "evening"
},
 


{
     name: "    Desire ",
    artist: "Cannons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Cannons - Desire.mp3",
       timeCategory: "evening",
   isNew: true,

    newJingle: "track5",
year:2023,
 isLoud: true,          
  loudnessValue: 0.80, 
quickFade: true
},















{
    name: "  Hitler Rap",
    artist: "Mel Brooks   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Mel Brooks - Hitler Rap.mp3",
    timeCategory: "evening",
volumeBoost: 1.00

},










{
    name: "No Bad Vibes",
    artist: "Jazzy   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic07.netlify.app/Jazzy feat. Kilimanjaro - No Bad Vibes.mp3",
     timeCategory: "evening",
quickFade: true,
year: 2025
},






{
    name: "DNA",
    artist: "Sophie And The Giants ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic07.netlify.app/Sophie AndThe Giants - DNA (feat. MEARSY).mp3",
     timeCategory: "evening"
},


{
    name: " SevenStars (Dragonfighters)",
    artist: "Quazar  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Quazar - SevenStars (Dragonfighters).mp3",
      timeCategory: "evening",
   quickFade: true,
   isNew: true,

    newJingle: "track5",
eq: { bass: 1, mid: 2, treble: +1 } ,
volumeBoost: 3.30
},


{
    name: "  Don't Look Any Further",
    artist: "Dennis Edwards        ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies07.netlify.app/Dennis Edwards - Don't Look Any Further.mp3",
timeCategory: "evening",
isLoud: true,          
  loudnessValue: 0.80

},

{
    name: " I Am The Drama  ",
    artist: "Bebe Rexha  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Bebe Rexha - I Am The Drama.mp3",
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
    name: " Fantastic Voyage",
    artist: "Lakeside  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lakeside - Fantastic Voyage.mp3",
    timeCategory: " evening",
    quickFade: true,
 volumeBoost:3.00

},




{
    name: "Loving You",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Loving You - Michael Jackson.mp3",
          timeCategory: " evening"

},












































{
    name: "   Golden",
    artist: "Cannons",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cannons - Golden.mp3",
year: 2023,
    timeCategory: "evening"
}, 



{
    name: "  The Music s No Good (new)",
    artist: "Cher",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cher - The Music s No Good (new).mp3",
year: 2026,
    timeCategory: "evening",
  isNew: true,

    newJingle: "track1"

}, 



{
    name: "   Tell Me",
    artist: "Clementine Douglas",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Clementine Douglas  Tell Me.mp3",
year: 2023,
    timeCategory: "evening"
}, 


{
    name: "  Feedback",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Janet Jackson - Feedback.mp3",
year: 2023,
    timeCategory: "evening"
}, 



{
    name: " With You",
    artist: "Kiesza  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Kiesza - With You.mp3",
year: 2023,
    timeCategory: "evening"
}, 


{
    name: " Lottery ",
    artist: "Latto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Latto - Lottery.mp3",
year: 2023,
    timeCategory: "evening"
}, 




{
    name: "   Blurred Lines ",
    artist: "Pharelll ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Pharelll - Blurred Lines.mp3",
year: 2023,
    timeCategory: "evening"
}, 


{
    name: "  Thorn ",
    artist: "The Knocks and Dragonette  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/The Knocks and Dragonette - Thorn.mp3",
year: 2025,
    timeCategory: "evening"
}, 






{
    name: " Miss You much",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Janet Jackson - Miss you much.mp3",
        timeCategory: " evening",
    quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},

{
    name: "Best Things (classic) ",
    artist: " Janet Jackson  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Luther Vandross & Janet Jackson - Best things in life are free.mp3",
    timeCategory: "evening",
  volumeBoost: 0.60
},





{
    name: "  Spot A Fake    ",
    artist: "AvA Max",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/AvA Max - Spot A Fake.mp3",
     timeCategory: "evening"
},






{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "evening"
  
},





{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "evening"
  
},




{
     name: "  Purple Sun  ",
    artist: "Cannons   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Purple Sun.mp3",
           timeCategory: "evening"

},

{
     name: " Light As A Feather ",
    artist: "Cannons   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Light As A Feather (new).mp3",
           timeCategory: " evening",
 year: 2026,
isNew: true,
    newJingle: "track1"
},



{
     name: " Umbrella ",
    artist: "Rihanna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rihanna - Umbrella.mp3",
           timeCategory: "evening",
year:2007
},



{
     name: " Carousel ",
    artist: "Cannons  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Carousel (new).mp3",
           timeCategory: " evening",
 year: 2026,
isNew: true,
    newJingle: "track1"
},


{
    name: "Turn The Music Up!",
    artist: "Players Association ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Players Association - Turn The Music Up!.mp3",
    timeCategory: "evening",
    quickFade: true,
      isNew: true,

    newJingle: "track5",
volumeBoost: 4.55
    },



{
     name: "Sunny  ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening"
  
},







{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
  timeCategory: "evening"
  
},









{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
    timeCategory: "evening"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
    timeCategory: "evening"
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "evening"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
  timeCategory: "evening"
},






{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
   timeCategory: "evening"
},


















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
   timeCategory: "evening"
},

{
    name: "Soul Insurance",
    artist: "Angie Stone ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Angie Stone  Soul Insurance.mp3",
   timeCategory: "evening"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj2.mp3",
          
timeCategory: "evening"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj4.mp3",
          volumeBoost:0.30,
 timeCategory: "evening"
},


{
     name: "A Pain That I'm Used To",
    artist: "Depeche Mode",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/A Pain That I'm Used To (Jacques Lu Cont Remix).mp3",
   timeCategory: "evening",
  isNew: true,

    newJingle: "track5",
quickFade: true,
  volumeBoost:2.0,
year: 2005
},




{
    name: "  Hear The Drummer ",
    artist: "Chad Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Chad Jackson - Hear The Drummer.mp3",
   timeCategory: "evening",
     quickFade: true,
  volumeBoost: 0.15,
    playcount: 0

},








{
    name: "Discoteka",
    artist: "Minelli x Inna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Minelli x Inna - Discoteka.mp3",
    timeCategory: "evening",
    isLoud: true,
    loudnessValue: 0.70

},




{
    name: "  Work It Out ",
    artist: "Miley Cyrus  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Miley Cyrus - Work It Out.mp3",
        timeCategory: "evening"
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
           
 timeCategory: "evening"
},







 {
     name: "  Gangsta's Paradise",
    artist: "Tink  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Gangsta's Paradise.mp3",
         timeCategory: "evening",
  year: 2023
},


{
     name: " Alarmschijf",
    artist: "Sunny ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Calvin Harris -  Ocean1.mp3",
 timeCategory: "evening"
},




{
    name: "In The Dark",
    artist: "Purple Disco Machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Purple disco machine - in the Dark.mp3",
         timeCategory: "evening",
volumeBoost: 2.0
},



{
     name: "Ocean",
    artist: "Calvin Harris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Calvin Harris -  Ocean1.mp3",
 timeCategory: "evening"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
          timeCategory: "evening"
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj6.mp3",
        
 timeCategory: "evening"
},



































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj3.mp3",
        
 timeCategory: "evening"
},


{
    name: "Passion (1992)",
    artist: "Gat Decor",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Gat Decor - Passion.mp3",
    timeCategory: "evening",
       isNew: true,

    newJingle: "track5",
volumeBoost: 3.35,
   year:1992
 
},



{
    name: "  We Got A Love Thang",
    artist: "CC Peniston ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/CC Peniston - We Got A Love Thang.mp3",
      timeCategory: "evening",
quickFade: true,
volumeBoost: 1.00
},


{
     name: " High On Your Love",
    artist: "Debbie Jacobs",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Debbie Jacobs - High On Your Love.mp3",
 
 timeCategory: "evening"

},







{
  
    name: "Slide Away",
    artist: "Miley Cyrus",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Miley Cyrus - Slide Away.mp3",
            timeCategory: "evening",
quickFade: true
},


{
    name: "Mesmerized (12inch)",
    artist: "Freemasons",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/more music at the weekend.mp3",
          timeCategory: "evening",
  year: 2005
},




{
    name: "Grapefruit",
    artist: "Tove Lo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Tove Lo - Grapefruit.mp3",
          timeCategory: "evening",
 year: 2022
},





{
    name: "Golden",
    artist: "Jill Scott  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jill Scott  Golden.mp3",


          timeCategory: "evening"
},




{
    name: "Rainforest (12inch)",
    artist: "Paul Hardcastle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Paul Hardcastle - Rainforest.mp3",
        timeCategory: "evening"
},



























{
    name: "Tell Me Why",
    artist: "Supermode ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Supermode - Tell me why.mp3",
    timeCategory: "evening",
isLoud: true,          
  loudnessValue: 0.80 


},





 








 
 

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you222.mp3",
        timeCategory: "evening"
},









{
    name: " Sexy Thing",
    artist: "Hot Chocolate ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Hot Chocolate - Sexy Thing.mp3",
     timeCategory: "evening"
},


















{
    name: " I Feel It Comin' ",
    artist: "The Weeknd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/The Weeknd - I Feel It Comin'.mp3",
     timeCategory: "evening",
quickFade: true
},



{
    name: "   To Blind To See It",
    artist: "Kym Sims",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Kym Sims - To Blind To See It.mp3",
     timeCategory: "evening",
volumeBoost: 1.50
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening"
},











{
    name: "Personal Jesus ",
    artist: "Depeche Mode",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Depeche Mode - Personal Jesus.mp3",
      timeCategory: "evening",
year: 1990
},








{
     name: "Sacrifice",
    artist: "The Weeknd ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/The weeknd - Sacrifice.mp3",
     timeCategory: "evening",

quickFade: true
},





{
    name: "A Lovers Holiday",
    artist: "Change",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Change - A lovers Holiday.mp3",
    year: 1979,
   timeCategory: "evening",
volumeBoost: 2.5
  
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
      timeCategory: "evening"
},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "evening"
},




























































{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
           
 timeCategory: "evening"
},







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "evening"
},


 




{
    name: "  Open Sesame",
    artist: "Leila K ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Leila K - Open Sesame.mp3",
      timeCategory: "evening",
  isNew: true,

    newJingle: "track5",
year: 1992
},














{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "evening"
},










{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj5.mp3",
           
timeCategory: "evening"
},








{
    name: "My Love",
    artist: "Route 94 ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Route 94 - My Love.mp3",
    timeCategory: "evening",
   year:  2014

},




{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
    timeCategory: "evening"
},







{
    name: " I Hear Music (1980)",
    artist: "Unlimited Touch ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Unlimited Touch - I hear music.mp3",
     timeCategory: "evening",
     year:1980

},





{
    name: "Ain't Got No Dished ",
    artist: "Purple Disco Machine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Purple Disco Machine - Ain't got no dished remix.mp3",
  

    timeCategory: "evening"
},



















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle11.mp3",
      timeCategory: "evening"
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
    timeCategory: "evening"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening"
},






 
{
    name: " Playbox",
    artist: "Purple Disco Machine  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Purple disco machine - Playbox.mp3",
    timeCategory: "evening"
},














{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "evening"
},

















{
    name: "    Baby Queen",
    artist: "Gorillaz ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Gorillaz - Baby Queen.mp3",
    year: 2023,
  isNew: true,

    newJingle: "track5",
 timeCategory: "evening",
     isLoud: true,
loudnessValue: 0.80

},



















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
    timeCategory: "evening"
},







{
    name: "   My oh My",
    artist: "Ava Max",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Ava Max - My oh My.mp3",
year: 1977,
    timeCategory: "evening"
}, 
























{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
     timeCategory: "evening"
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "evening"
},













{
     name: " Lady",
    artist: "Modjo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Modjo - Lady.mp3",
     timeCategory: "evening",
  volumeBoost: 0.30,
year: 2000
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance radio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
        
timeCategory: "evening"
},















































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "evening"
},

{
    name: "Soul Insurance",
    artist: "Angie Stone ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Angie Stone  Soul Insurance.mp3",
    timeCategory: "evening"
},





{
     name: "Todays News☀️",
    artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "evening",
playcount: 0
   


},


{
     name: "  Windows ",
    artist: "SIL ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/SIL - Windows.mp3",
    timeCategory: "evening"
},

{
     name: "   The House Of God ",
    artist: "DHS",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DHS - The House Of God.mp3",
    timeCategory: "evening",
     isLoud: true,
loudnessValue: 0.90
},

{
     name: "    I Want You ",
    artist: "DJ Carl Cox",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DJ Carl Cox - I Want You.mp3",
    timeCategory: "evening"
},

{
     name: "   Compnded ",
    artist: "DJ Edge ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DJ Edge - Compnded.mp3",
    timeCategory: "evening"
},

{
     name: "  Rubb It In ",
    artist: "Fierce Ruling Diva ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Fierce Ruling Diva - Rubb It In.mp3",
      playcount: 0,
timeCategory: "evening",
volumeBoost: 0.20
},


{
     name: "   Searchin' (1990)",
    artist: "33 Queen ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/33 Queen - Searchin' (1990).mp3",
    year:1990,
timeCategory: "evening"

},




{
     name: "    Paris Latino",
    artist: "Bandolero ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Bandolero - Paris Latino.mp3",
    timeCategory: "evening",
  volumeBoost: 0.20,
year: 1983
},


{
     name: "    Street Dance ",
    artist: "Break Machine",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Break Machine - Street Dance.mp3",
    timeCategory: "evening",
  volumeBoost: 0.20
},





{
     name: "  Raise Me",
    artist: "Bizarre Inc  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Bizarre Inc - Raise Me.mp3",
    timeCategory: "evening",
    quickFade: true
},



{
     name: "  Borderline ",
    artist: "Madonna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Madonna - Borderline.mp3",
    timeCategory: "evening",
     quickFade: true,
    volumeBoost: 0.15,
    playcount: 0
},





{
     name: "  X Static",
    artist: "Bizarre Inc  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Bizarre Inc - X Static.mp3",
    timeCategory: "evening",
  quickFade: true,
    volumeBoost: 0.30,
    playcount: 0
},

{
    name: "Todays News☀️",
    artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "evening",
playcount: 0
   


},



 {
     name: " Papua New Guinea ",
    artist: "FS Of London  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/FS Of London - Papua New Guinea.mp3",
    timeCategory: "evening",
       isLoud: true,
loudnessValue: 0.90 
},




















{
     name: "Jazz Carnaval",
    artist: "Azymuth",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunnydanceoldies08.netlify.app/Azymuth - Jazz carnaval.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost: 1.40,
playcount: 0
},


{
     name: "Todays News☀️",
       artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "evening"

   


},

{
    name: " Forever ",
    artist: "A Van Buuren & Goodboys ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/A Van Buuren & Goodboys - Forever.mp3",
            timeCategory: "evening"
},


{
    name: " Daddy Cool",
    artist: "Boney M ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Boney M - Daddy Cool.mp3",
            timeCategory: "evening",
volumeBoost: 0.10
},








{
    name: "Bond Theme 77",
    artist: "James Bond",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/James Bond - Bond theme 77.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost: 0.50,
    eq: { bass: 1, mid: 2, treble: +1 } ,
playcount: 0
},



 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
             timeCategory: "evening"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
             timeCategory: "evening"
},
 

{
    name: "    Dance Dance   ",
    artist: "Gabry Ponte ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Gabry Ponte - Dance Dance.mp3",
             timeCategory: "evening",
year: 2023
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you222.mp3",
            timeCategory: "evening"
},






{
    name: " Fantasy",
    artist: "Mariah Carey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mariah Carey - Fantasy.mp3",
    year: 2021,
timeCategory: "evening",
volumeBoost: 2.5
},













{
    name: "   Control ",
    artist: "Janet Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Janet Jackson - Control.mp3",
             timeCategory: "evening",
volumeBoost: 0.10
},



















{
    name: "   On My Love",
    artist: "Zara Larsson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Zara Larsson - On My Love.mp3",
  isLoud: true,
loudnessValue: 0.70, 
 timeCategory: "evening"
 },





{
    name: "Todays News☀️",
    artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "evening"

   


},




{
    name: "  Keep The Fire Burnin'",
    artist: "Freemasons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - Keep the fire burnin'.mp3",
    timeCategory: "evening",
  year: 2008
},


{
     name: " Don t You Want Me",
    artist: "Human League  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Human League - Don t You Want Me.mp3",
    timeCategory: "evening"
},




{
    name: "  Come and Get It",
    artist: "Ceranda ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Ceranda - Come and Get It.mp3",
      timeCategory: "evening",
year: 2022
},





{
    name: "Funky Sensation",
    artist: "Gwen McCrae  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Gwen McCrae - Funky Sensation.mp3",
  timeCategory: "evening"

},



{
    name: "Time Problem",
    artist: "Alice D In Wonderland ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Alice D In Wonderland - Time Problem.mp3",
  timeCategory: "evening",
       isNew: true,

    newJingle: "track5",
quickFade: true,
    volumeBoost: 0.55
},





{
    name: "  Mural (new) ",
    artist: "Swae Lee  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Swae Lee - Mural (new).mp3",
   timeCategory: "evening",
 year: 2026,
isNew: true
},

{
    name: "Illusion",
    artist: "Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Dua Lipa - Illusion.mp3",
       timeCategory: "evening",
year: 2024
},


{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
      timeCategory: "evening"
},
{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
        timeCategory: "evening"
},




{
    name: " The Age Of Love",
    artist: "Jam & Spoon  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Jam & Spoon - The Age of Love.mp3",
     isNew: true,

    newJingle: "track5",
timeCategory: "evening",
 volumeBoost: 0.45,

},




{
    name: "Do It  (Boosted)",
    artist: "Peoples Choice",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Peoples choice Do it anyway you wanna boosted.mp3",
     isNew: true,

    newJingle: "track5",
timeCategory: "evening"
},























{
    name: " Sunglasses",
    artist: "Heidi Klum ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening"

},










{
    name: "Mesmerized (12inch)",
    artist: "Freemasons",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
       
 timeCategory: "evening"
},

 







{
    name: "   I'm Gonna Get You",
    artist: "Bizarre Inc. ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Bizarre Inc. - I'm Gonna Get You.mp3",
      quickFade: true,
playcount: 0,
timeCategory: "evening",
 volumeBoost: 0.15,

},


{
     name: "  Diferente",
    artist: "Steve Aoki  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Steve Aoki - Diferente.mp3",
   year:2023,
  timeCategory: "evening"
},





{
    name: " DD ",
    artist: "DD House  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/DD House - DD.mp3",
     timeCategory: "evening"
},












{
    name: "Better Days",
    artist: "Craig David  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Craig David2 - Better Days.mp3",
     timeCategory: "evening"
},







{
    name: "The Message (1982)",
    artist: "Grandmaster Flash ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Grandmaster Flash & The Furious Five - The Message.mp3",
     timeCategory: "evening",
    quickFade: true,
volumeBoost: 1.10,
     year:1982
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
     timeCategory: "evening"
},




{
     name: "Coastin' ",
    artist: "Victoria Monet ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Victoria Monet - Coastin'.mp3",
      timeCategory: "evening",
volumeBoost: 0.10
},






{
    name: "Seven Nation Army",
    artist: " Julian Perreta",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Gaulin & Julian Perreta - Seven nation army.mp3",
      timeCategory: "evening",
isLoud: true,          
  loudnessValue: 0.80 


},































{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
        timeCategory: "evening"
},
 






















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
  timeCategory: "evening"
 },






 

{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
  timeCategory: "evening"
 },
 
















{
    name: "Hours and Hours",
    artist: "Muni Long ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Muni Long - Hours and Hours.mp3",
  timeCategory: "evening"
 },




{
     name: "   Showtime  mix ",
    artist: "Gary s Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gary s Gang - Showtimemix.mp3",
           timeCategory: "evening",
      isNew: true,
    newJingle: "track8",
  volumeBoost: 2.0
},







{
    name: "Dancin' (maxi)",
    artist: "Crown Heights Affair ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Crown Heights Affair - Dancin' (maxi).mp3",
     year: 1976,
     isNew: true,

    newJingle: "track5",
timeCategory: "evening",
volumeBoost: 4.0
  
},







{
    name: "  Shaft In Africa (1973)",
    artist: "Johnny Pate ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Johnny Pate - Shaft In Africa.mp3",
  year: 1973,
 timeCategory: "evening",
volumeBoost: 0.20
},



























/*

{
    name: " Summer",
    artist: "Calvin Harris  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Calvin Harris - Summer.mp3",
     timeCategory: "evening",
year: 2014
},

*/

{
    name: " Sunglasses",
    artist: "Heidi Klum ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
        timeCategory: "evening"
},








{
     name: " Ice Ice Baby (1990)",
    artist: "Vanilla Ice ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Vanilla Ice - Ice Ice Baby (1990).mp3",
    timeCategory: "evening",
volumeBoost: 0.20,
     year:1990
},


{
     name: " Push It (1987)",
    artist: "Salt n Pepa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Salt n Pepa - Push It (1987).mp3",
    timeCategory: "evening",
volumeBoost: 1.0

},




{
     name: "U Can't Touch This (1990)",
    artist: "M.C. Hammer",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/M.C. Hammer - U Can't Touch This (1990).mp3",
    timeCategory: "evening",
    quickFade: true,
volumeBoost: 0.20,
year: 1990
},




{
    name: "Mesmerized (12inch)",
    artist: "Freemasons",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
          
 timeCategory: "evening"
},


{
     name: " Funkin For Jamaica",
    artist: "Tom Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Tom Brown Funkin For Jamaica.mp3",
    timeCategory: "evening",
volumeBoost: 0.30,
  eq: { bass: 2, mid: 2, treble: +2 } 
},


{
     name: " Right In The Socket",
    artist: "Shalamar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Shalamar - Right In The Socket.mp3",
    timeCategory: "evening",
volumeBoost: 0.25,
year: 1979
},
































{
    name: " Me & You ",
    artist: "Tems",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Tems - Me & You.mp3",
     timeCategory: "evening"

},


{
    name: "The Power",
    artist: "Snap ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Snap - The Power.mp3",
      timeCategory: "evening",
     quickFade: true,
    volumeBoost: 0.35,
    playcount: 0
},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


    timeCategory: "evening"
}, 










{
    name: " Freaky Deaky",
    artist: "Tyga & Doja Cat ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Tyga & Doja Cat - Freaky Deaky.mp3",
     timeCategory: "evening"
}, 











{
    name: "   Could Be Something",
    artist: "Minelli  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Minelli - Could be Something.mp3",
   timeCategory: "evening"
},

{
    name: "When I'm Gone",
    artist: "Alesso & Kathy Perry",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Alesso & Kathy Perry - When I'm gone.mp3",
  timeCategory: "evening"

 },

{
     name: " Used To Know Me",
    artist: "Charli XCX ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Charli XCX - Used to know me.mp3",
   timeCategory: "evening"
},






{
    name: "Too Much Too Late",
    artist: "Full Flava ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Full Flava - Too much too late.mp3",
   timeCategory: "evening"
},










{
    name: " My Head My Heart",
    artist: "Ava Max ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Ava Max - My head my heart.mp3",
    timeCategory: "evening"


},














{

    name: " Are You With Me",
    artist: "Lost Frequencies",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Lost Frequencies - Are You With Me.mp3",
                timeCategory: "evening"
}, 




{
    name: "Playing With Knives",
    artist: "Bizarre Inc ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bizarre Inc - Playing With Knives.mp3",
         timeCategory: "evening"
}, 





{
    name: "  Watermelon Man",
    artist: " Mongo Santamaria ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Mongo Santamaria - Watermelon Man.mp3",
    timeCategory: "evening",
volumeBoost:  3.0
},


















































































































{
     name: " She Can't Love You",
    artist: "Chemise ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Chemise - She Can't Love You.mp3",
    timeCategory: "evening",
    quickFade: true,
    volumeBoost:1.15

},












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening"


},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj4.mp3",
        
   timeCategory: "evening"
},






 {
     name: "  Echo",
    artist: "The Chainsmokers ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/The Chainsmokers - Echo (new).mp3",
     newJingle: "track1",
  timeCategory: "evening",
 year: 2026,
isNew: true
},







{
    name: "    She 's On My Mind",
    artist: "Romy  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Romy - She 's On My Mind.mp3",
      timeCategory: "evening"

},



{
  name: " One In A Million",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - One In A Million insomnia.mp3",
year: 2023,
        timeCategory: "evening"
}, 


{
    name: "Keep On Moving",
    artist: "Kastuvas",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/kastuvas - Keep on moving.mp3",
       timeCategory: "evening",
year: 2021
},






{
    name: " Feed Them",
    artist: "Kelis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kelis - Feed Them.mp3",
        timeCategory: "evening",
volumeBoost: 0.20,
year: 2022
},



{
    name: " Feed Them",
    artist: "Kelis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Kelis - Feed Them Forever.mp3",
        timeCategory: "evening",
volumeBoost: 0.20,
year: 2022
},



{
    name: "   Changes (acoustic)",
    artist: "Becky Hill  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Becky Hill - Changes (acoustic).mp3",
    timeCategory: "evening",
   year:2026
},


{
    name: " Just An Illusion (12inch)",
    artist: "Imagination ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Imagination - Just an Illusion 1982.mp3",
   timeCategory: "evening",
  volumeBoost: 0.25
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
          timeCategory: "evening"
},



{
    name: "What You Waiting For",
    artist: "Gwen Stefani ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://Sunnydanceoldies04.netlify.app/Gwen Stefani - What you waiting for.mp3",
           timeCategory: "evening",
year: 2004
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
   timeCategory: "evening"


},


{
    name: "   Fever   ",
    artist: "Charlotte Day Wilson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Charlotte D. Wilson - Fever (12inch).mp3",
    timeCategory: "evening",
   year: 2023

},





 {
    name: " Stars",
    artist: "Pnau & Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Pnau & Bebe Rexha - Stars.mp3",
   timeCategory: "evening"


},


{
    
    name: "  All Night Long ",
    artist: "Izzy Bizu",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Izzy Bizu - All Night Long.mp3",
     timeCategory: "evening"


},


{
    name: "   Fool  ",
    artist: "Mr Belt ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Mr Belt - Fool.mp3",
     timeCategory: "evening"


},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
     timeCategory: "evening"


},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
    timeCategory: "evening"


},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
       timeCategory: "evening"
},



{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame.mp3",
         timeCategory: "evening"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
     timeCategory: "evening"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening"
},




{
    name: " Daisies ",
    artist: "Katy Perry  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Katy Perry - Daisies.mp3",
    timeCategory: "evening"
},













 
{
    name: " Quadrophonia ",
    artist: "Quadrophonia",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Quadrophonia - Quadrophonia (original).mp3",
    timeCategory: "evening",
volumeBoost: 1.0,
  playcount: 0
},






 












{
    name: " Dance The Night",
    artist: "Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Dua Lipa - Dance The Night.mp3",
       timeCategory: "evening"
},







{
    name: " Move Like You Do ",
    artist: "Jungle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Jungle - Move Like You Do.mp3",
    isNew: true,

    newJingle: "track5", 
timeCategory: "evening"

},



{
    name: " RunWay  ",
    artist: "Lady Gaga ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Lady Gaga - RunWay (new).mp3",
   timeCategory: "evening",
isNew: true,
    newJingle: "track2"
},

 



{
    name: "  Juicy (new) ",
    artist: "Victoria Monet",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Victoria Monet - Juicy (new).mp3",
       isNew: true,
    newJingle: "track1",
timeCategory: "evening"

},


{
    name: "So Good (new)",
    artist: "Jhene Aiko ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Jhene Aiko - So Good (new).mp3",
  isNew: true,
    newJingle: "track2",
 timeCategory: "evening"

},




{
    name: " This It What You ",
    artist: "Calvin Harris    ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Calvin Harris - This it what you came for.mp3",
    timeCategory: "evening"
},



{
    name: "Tiktok Remix ",
    artist: "Prada & Cola  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Prada & Cola - Tiktok Remix.mp3",
    timeCategory: "evening"
},




{
    name: "Can't Get Over You",
    artist: "Yuna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Yuna - Can't get over you.mp3",
    timeCategory: "evening",
 year: 2022
},






{
    name: " Ghetto Feeling  ",
    artist: "Man Go Funk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Man Go Funk - Ghetto Feeling.mp3",
   year:2018,
 isNew: true,
    newJingle: "track5",
timeCategory: "evening"
},
 














{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
     timeCategory: "evening"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "evening"
},












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "evening"
},










{
    name: "Let The Music Play",
    artist: "Shannon",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Shannon - Let The Music Play.mp3",
        timeCategory: "evening",
isNew: true,
    newJingle: "track5",
year:1983,
volumeBoost: 0.15
},
























{
     name: "Told You So",
    artist: "Martin Garrix & Jex ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Martin Garrix & Jex - Told You So.mp3",
    timeCategory: "evening"
},





  
{
    name: "Don't Stop",
    artist: "KID",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/KID - Don't Stop.mp3",
   timeCategory: "evening",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},





{
    name: "Gorgeous",
    artist: "Snoop Dogg, Dr Dre",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Snoop Dogg, Dr Dre - Gorgeous.mp3",
    timeCategory: "evening",
  isLoud: true,          
  loudnessValue: 0.90
},

{
    name: "I Like It",
    artist: "Alesso, Nate Smith",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Alesso, Nate Smith - I Like It.mp3",
    timeCategory: "evening",
   isLoud: true,          
  loudnessValue: 0.80
},







{
    name: "Chillhouse Del Mar",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/chillhouse del mar04.mp3",
    timeCategory: "evening",
     
   isLoud: true,          
  loudnessValue: 0.80,    
     quickFade: true
},





{
    name: "Chillhouse Del Mar",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/chillhouse del mar04.mp3",
    timeCategory: "evening",
         isLoud: true,          
  loudnessValue: 0.80,    
     quickFade: true
},


{
    name: "Turn On Tune In",
    artist: "Freak Power ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Freak Power - Turn On Tune In Cop Out.mp3",
   timeCategory: "evening"
},










{
    name: "Fake",
    artist: "Alexander O Neal",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Alexander O Neal - Fake.mp3",
   timeCategory: "evening",
volumeBoost: 3.0,
  playcount: 0
},





{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj6.mp3",
      
timeCategory: "evening"
},





{
    name: "Shoot Your Shot (1982)",
    artist: "Divine   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Divine - Shoot Your Shot (1982).mp3",
      isLoud: true,          
  loudnessValue: 0.82,    
     year:1982,
quickFade: true,
timeCategory: "evening",
isNew: true,
    newJingle: "track6"
},


{
    name: "Go (1991)",
    artist: "Moby",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Moby - Go 1991.mp3",
    timeCategory: "evening",
volumeBoost: 0.25,
year: 1991
},




{
    name: "Murphys Law (1982)",
    artist: "Cheri",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Cheri -Murphys Law.mp3",
    timeCategory: "evening",
    quickFade: true,
     volumeBoost: 0.25,
  year: 1982
},

{
    name: "Popcorn Makers (1969)",
    artist: "Popcorn ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Popcorn - Popcorn Makers.mp3",
    timeCategory: "evening",
year: 1969

},


{
    name: "Energy Flash",
    artist: "Joey Beltram  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Joey Beltram - Energy Flash.mp3",
  
  timeCategory: "evening"

},


{
    name: " Sun Is Shining ",
    artist: " Funkstar Deluxe ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Sun is shining - Funkstar deluxe.mp3",
    timeCategory: "evening",
    volumeBoost: 0.40,
    playcount: 0
},




{
    name: " Open your mind",
    artist: "Usura ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Usura - Open your mind.mp3",
    timeCategory: "evening",
year: 1993


},




{
  


  name: "Saltwater (12inch)",
    artist: "Chicane  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Chicane - Saltwater.mp3",
     volumeBoost: 0.80,
timeCategory: "evening",
year: 2008
},



{
    name: " Miracles (12inch)",
    artist: "Change ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Change - Miracles.mp3",
      timeCategory: "evening",
     quickFade: true,
    volumeBoost: 0.75,
    playcount: 0
},



{
    name: "  Believer",
    artist: "Freemasons  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Freemasons - Believer.mp3",
     timeCategory: "evening",
  quickFade: true
},






{
     name: "Polarised",
    artist: "Cosmos Midnight  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cosmos Midnight - Polarised.mp3",
    timeCategory: "evening"
},






{
     name: "  The Boss",
    artist: "Diana Ross  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Diana Ross - The Boss.mp3",
           volumeBoost: 2,
  timeCategory: " evening"
  
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "evening"
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
       timeCategory: "evening"
},
 


{
    name: "Human Beings",
    artist: "Seal",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Seal - Human Beings (2005).mp3",
     year: 1998,
    timeCategory: "evening",
    quickFade: true
    
},




















{
    name: "Word Up ",
    artist: "Cameo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Word up cameo.mp3",
        timeCategory: "evening"

},






























































































  {
     name: " Get Down Tonight",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Get Down Tonight strictly.mp3",
 year: 1975,
 timeCategory: "evening"

},



{
     name: "  Shake Your Booty",
    artist: "KC & Sunshine Band ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/KC - Shake Your Booty strictly.mp3",
 year: 1976,
 timeCategory: "evening"

},





{
     name: " Disco Inferno",
    artist: "The Trammps  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/The Trammps - Disco Inferno.mp3",
  volumeBoost: 0.90,
 timeCategory: "evening"

},


















 





//evening-late



{
    name: "Phases ",
    artist: " Joel Corry & Abi Flynn",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Joel Corry & Abi Flynn- Phases.mp3",
    timeCategory: "evening-late",
   year: 2025
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
          
 timeCategory: "evening-late"
},





{
     name: " Change Of Heart ",
    artist: "Change",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Change Change Of Heart.mp3",
      timeCategory: "evening-late"
},







{
    name: " Allright",
    artist: " Jennifer Lopez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jennifer Lopez - Allright.mp3",
       timeCategory: "evening-late",
year:2004
},



{
    name: "   You Got The Love (1997)",
    artist: "Candi Station ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Candi Station - You Got The Love (1997).mp3",
    timeCategory: "evening-late",
    year: 1997

},




{
    name: "   My Oh My",
    artist: " Kylie Minogue",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Kylie Minogue - My Oh My (new).mp3",
       timeCategory: "evening-late",
 year: 2026

},



{
    name: "   My Love Is Like",
    artist: " Mya ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Mya - My Love Is Like.mp3",
       timeCategory: "evening-late"
},

{
    name: "   Gettin' Jiggy Wit It",
    artist: "Will Smith  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Will Smith - Gettin'Jiggy Wit It.mp3",
       timeCategory: "evening-late",
 year: 1997
},



{
    name: "   One More Time (2001)",
    artist: "Daft Punk  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - One More Time.mp3",
    year:2001,
 timeCategory: "evening-late",
  quickFade: true,
  volumeBoost: 0.40
},


{
    name: " I Didn't Mean To Turn ",
    artist: "Cherelle ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Cherelle - I didn't mean to turn you on.mp3",
    isLoud: true,          
  loudnessValue: 0.80, 
timeCategory: "evening-late"

},


{
    name: "The Amsterdam IT",
    artist: "90 s House",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/House07.mp3",
   timeCategory: "evening-late",
volumeBoost:0.30
},


{
    name: "The Amsterdam IT",
    artist: "90 s House",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/House08.mp3",
    timeCategory: "evening-late",
  volumeBoost:0.30

},

{
    name: "The Amsterdam IT (classic)",
    artist: "90 s House",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/House03.mp3",
  timeCategory: "evening-late",
volumeBoost:0.30

},



 
{
    name: "The Amsterdam IT (classic)",
    artist: "90 s House",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/House02.mp3",
      timeCategory: "evening-late",
 volumeBoost:0.30

},




















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
    timeCategory: "evening-late"
},



{
     name: "I Can Make You Feel Good ",
    artist: "Shalamar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Shalamar - I can make you feel good.mp3",
    timeCategory: "evening-late",
    volumeBoost: 0.10

},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "evening-late"
},







{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "evening-late"
},





{
     name: " Ice Ice Baby (1990)",
    artist: "Vanilla Ice ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Vanilla Ice - Ice Ice Baby (1990).mp3",
   timeCategory: "evening-late",
  volumeBoost: 0.20

},





















































































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
      timeCategory: "evening-late"
},

























{
    name: "Cassius 1999",
    artist: "Cassius",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Cassius - Cassius 1999.mp3",
    timeCategory: "evening-late",
    volumeBoost: 0.70,
    playcount: 0
},






{
     name: " Lady",
    artist: "Modjo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Modjo - Lady.mp3",
 timeCategory: "evening-late",
volumeBoost: 0.25,
quickFade: true,
year: 2000
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
     
timeCategory: "evening-late"
},




















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "evening-late"
},





















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
  timeCategory: "evening-late"
},






{
    name: "   Disconnect",
    artist: "Becky Hill ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Becky Hill - Disconnect.mp3",
   isLoud: true,          
  loudnessValue: 0.80, 
timeCategory: "evening-late"


},








{
    name: "I Feel Love (revisit mix)",
    artist: "Donna Summer ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Donna Summer - I Feel Love (revisit mix).mp3",
    timeCategory: "evening-late",
    quickFade: true,
volumeBoost: 1.0
  
},





 
{
     name: " Situation (1982) ",
    artist: "Yazoo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Yazoo - Situation (1982).mp3",
 timeCategory: " evening-late",
  isNew: true,
    newJingle: "track4"
},




{
    name: "  Giant In My Heart",
    artist: "Kiesza ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Kiesza - Giant In My Heart (crossfade).mp3",
 timeCategory: " evening-late",
 volumeBoost: 1.5,
  year: 2014
},





 
{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},
 


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         
 timeCategory: "evening-late"
},






{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame.mp3",
    timeCategory: "evening-late"
},





{
     name: "Todays News☀️",
     artist: "Bram Radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Broadcast Amsterdam2.mp3",
    timeCategory: "evening-late",
playcount: 0
   


},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},















{
     name: " I'm Ready",
    artist: "Kano ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Kano - I'm Ready.mp3",
     timeCategory: "evening-late",
  quickFade: true,
volumeBoost: 0.25
},






{
    name: "   The Love Parade  ",
    artist: "Da Hool ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Da Hool - Meet Her At The Love Parade.mp3",
    timeCategory: "evening-late",
     quickFade: true,
    playcount: 0

},


{
    name: "  The Music s No Good (new)",
    artist: "Cher",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cher - The Music s No Good (new).mp3",
year: 2026,
    timeCategory: "f evening-late",
  isNew: true,

    newJingle: "track1"
}, 

 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you333.mp3",
    timeCategory: "evening-late"
},




{
    name: "The Weekend",
    artist: "Michael Gray  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://Sunnydanceoldies04.netlify.app/Michael Gray - The weekend.mp3",
  eq: { bass: 1, mid: 2, treble: +1 } ,
volumeBoost: 1.35,
timeCategory: "evening-late",
year: 2004
},











{
    name: "  Theme From S Express",
    artist: "S Express ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/S Express - Theme From S Express.mp3",
     timeCategory: "evening-late",
    volumeBoost: 0.45,
  isNew: true,

    newJingle: "track3"
},















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening-late"
},















  
{
    name: "     Young Hearts  (classic)  ",
    artist: "Candi Station ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Candi Station - Young Hearts Run Free.mp3",
      timeCategory: "evening-late",
  isNew: true,

    newJingle: "track4"

},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
       timeCategory: "evening-late"
},


















{
    name: "  Paul Van Dyk",
    artist: "For An Angel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/For an Ange l- Paul van Dyk.mp3",
     year:2009,
timeCategory: "evening-late"
},





{
    name: " Too Funky (12inch)",
    artist: "George Michael  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/George Michael - Too Funky.mp3",
    timeCategory: "evening-late",
    volumeBoost: 0.85

},












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},






{
    name: " Des Fleurs x Stromae",
    artist: "Tove Lo ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Tove Lo - Des Fleurs x Stromae.mp3",
            timeCategory: "evening-late",
volumeBoost: 0.10,
year: 2026
},





































































































































{
  


  name: "Energy  52 (12inch)",
    artist: "Cafe Del Mar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Cafe del Mar - Energy  52.mp3",
    timeCategory: "evening-late"
},







{
     name: "   Showtime   ",
    artist: "Gary s Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gary s Gang - Showtime.mp3",
           timeCategory: " evening-late",
      volumeBoost: 2.0
},


{
     name: "   Showtime  mix ",
    artist: "Gary s Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gary s Gang - Showtimemix.mp3",
           timeCategory: "evening",
      isNew: true,
    newJingle: "track8",
  volumeBoost: 2.0
},


{
     name: "  The Boss",
    artist: "Diana Ross  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Diana Ross - The Boss.mp3",
           timeCategory: "evening-late",
  volumeBoost: 2.0
},





{
    name: " Straight Ahead ",
    artist: "Kool & The Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Kool & The Gang - Straight Ahead.mp3",
            timeCategory: "evening-late",
          micIntro: true,
 isNew: true,
    newJingle: "track8",
year:1984,
 micDelay: 7000,
quickFade: true
 
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "evening-late"
},







{
    name: " Good Life (12inch)",
    artist: "Inner City  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Inner City - Good Life.mp3",
     timeCategory: "evening-late"
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
    timeCategory: "evening-late"
},






















{
    name: " All For You",
    artist: "Janet Jackson  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Janet Jackson - All for you.mp3",
    timeCategory: "evening-late"
},





{
    name: "Body Motion",
    artist: "Sadomasy  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Sadomasy - Body Motion.mp3",
       timeCategory: "evening-late"
},




{
    name: "Hypnotize",
    artist: "The Notorious B.I.G  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Hypnotize--The Notorious B.I.G..mp3",
       timeCategory: "evening-late",
    isNew: true,
    newJingle: "track8"
},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
          
timeCategory: "evening-late"
},






{
    name: "Takes A Little Time",
    artist: "Total Contrast ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Total Contrast - Takes a little time.mp3",
      timeCategory: "evening-late",
volumeBoost: 0.25
},







{
    name: " Hey Hey Original",
    artist: "Dennis Ferrer",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Dennis Ferrer- Hey Hey original.mp3",
    timeCategory: "evening-late",
    volumeBoost: 0.15,
quickFade: true,
year: 2010
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
       
 timeCategory: "evening-late"
},






{
    name: " Ffun",
    artist: "Con Funk Shun",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Con Funk Shun- Ffun.mp3",
   timeCategory: "evening-late",
volumeBoost: 0.25,
quickFade: true,
year: 1977
},




{
    name: " New Moon",
    artist: "Mo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Mo - New Moon.mp3",
    timeCategory: "evening-late",
year: 2022
},





  

















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny radio jingle3.mp3",
      timeCategory: "evening-late"
},




{
  
    name: " Nouveau Disco",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 01.mp3",
  timeCategory: " evening-late",
volumeBoost: 0.25,
eq: { bass: 0, mid: 2, treble: +1 } 
},






{
  
    name: " Nouveau Disco  ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 02.mp3",
 timeCategory: " evening-late",
volumeBoost: 0.25,
eq: { bass: 0, mid: 2, treble: +1 } 
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
 
timeCategory: " evening-late"
},











{
  
    name: " Nouveau Disco  ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 03.mp3",
 timeCategory: " evening-late",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},




{
  
    name: " Nouveau Disco",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 04.mp3",
timeCategory: " evening-late",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},


{
  
    name: " Nouveau Disco  ",
    artist: "Mix Central  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mix Central - Nouveau Disco 05.mp3",
timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 

},





{
    name: "Use Me  (12inch)",
    artist: "Paul Simpson Connection",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Paul Simpson connection - Use me Loose.mp3",
  timeCategory: " evening-late",
volumeBoost: 1.05
},



{
     name: "Love Is The Message",
    artist: "MFSB ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/MFSB - Love Is The Message (12inch).mp3",
       timeCategory: "evening-late",
   eq: { bass: +1, mid: 2, treble: 0 } ,
playcount: 0,
volumeBoost: 0.65,
  quickFade: true
},





{
    name: " Too Much Too Late",
    artist: "Dee Johnson   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Dee Johnson - Too much too late.mp3",
  timeCategory: " evening-late",
volumeBoost: 0.25
},



{
     name: "Medicine Song (1984)",
    artist: " Stephanie Mills",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Stephanie Mills - The Medicine Song.mp3",
  timeCategory: " evening-late",
    micDelay: 4000,
isNew: true,
       micIntro: true,
 newJingle: "track8",
volumeBoost: 2.25,
year: 1984
},








{  
    name: "You Rock My World",
    artist: "Michael Jackson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Michael Jackson - You rock my world.mp3",
 timeCategory: "evening-late"
},




































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny radio jingle4.mp3",
 timeCategory: "evening-late"
},


{
    name: "    Dance (Do What You Wanna Do) ",
    artist: " The Sun  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Sun - Dance (Do What You Wanna Do).mp3",
 timeCategory: "evening-late",
   isLoud: true,          
  loudnessValue: 0.72,    
     quickFade: true,
        playcount: 0
},









 



































{
    name: "  Hear The Drummer ",
    artist: "Chad Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Chad Jackson - Hear The Drummer.mp3",
   timeCategory: "evening-late"
},

{
    name: "  Sweet",
    artist: "Sound of Legend",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Sound of Legend - Sweet.mp3",
year: 2023,
  timeCategory: "morning"
}, 





{
     name: "  It s A Man World",
    artist: "James Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/James Brown - Its A Man World.mp3",
    timeCategory: "evening-late",
   year: 1966
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
         
timeCategory: "evening-late"
},







 
{
  
    name: "Spank (1979) ",
    artist: "Jimmy Bo Horne  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Jimmy Bo Horne - Spank (1979).mp3",
timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.25,
  isNew: true,
    newJingle: "track7"


},




{
  
    name: " TSOP",
    artist: "MFSB  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/MFSB - TSOP.mp3",
timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},

{
    name: "   Give Me The Night",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/George Benson - Give Me The Night.mp3",

  timeCategory: "evening-late"
}, 




{
    name: "  Endless Summer",
    artist: "Sam Feldt",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Sam Feldt - Endless Summer.mp3",
year: 2023,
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
    name: "Ain't We Funkin' Now",
    artist: "Brothers Johnson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Brothers Johnson - Ain't We Funkin' Now!!2.mp3",
         timeCategory: "evening-late"
},



{
    name: " Girls On My Mind (1985) ",
    artist: "Fatback ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
   path: "https://sunnydanceoldies08.netlify.app/Fatback - Girls On My Mind.mp3",
   timeCategory: "evening-late",
    volumeBoost: 0.75,
   year:1985
 
},



{
    name: " Is This The Future (1985)",
    artist: "Fatback ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Fatback - Is This the Future.mp3",
    timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 2.5 
},


{
    name: " Backstrokin'(1980) ",
    artist: "Fatback ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Fatback - Backstrokin'.mp3",
  timeCategory: "evening-late",
  quickFade: true,
volumeBoost:1.3
},


{
    name: "Ain't Nothing Goin'  (1986)",
    artist: "Gwen Guthrie  ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Gwen Guthrie- Ain't Nothing Goin' On But The Rent.mp3",
  timeCategory: "evening-late",
  quickFade: true,
 year: 1986
},





{
    name: " Oh Yeah ",
    artist: "Yello ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Yello - Oh Yeah.mp3",
  timeCategory: "evening-late",
  quickFade: true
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
    name: " Free ",
    artist: "Ultra Nate ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Ultra Naté - Free.mp3",
   quickFade: true,
   timeCategory: "evening-late"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "evening-late"
},




{
    name: " All Night Long",
    artist: "Splendor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Splendor - All night long.mp3",
  volumeBoost:0.55,


      timeCategory: "evening-late"
},







{
    name: "    The Right Time  ",
    artist: "Lisa Stansfield ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Lisa Stansfield - This Is The Right Time (US Version).mp3",
      timeCategory: "evening-late"
},




























{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
       timeCategory: "evening-late"
},



{
  


  name: " Yaaah (12inch) ",
    artist: "D-Shake",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/D-Shake - Techno Trance Yaaah.mp3",
    timeCategory: "evening-late",
    volumeBoost: 0.60,
    playcount: 0
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
       timeCategory: "evening-late"
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
       timeCategory:  "evening-late"
},



{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame.mp3",
         timeCategory:  "evening-late"
},















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
       timeCategory: "evening-late"
},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
           
 timeCategory: "evening-late"
},

{
    name: "Nothing But You",
    artist: "Paul Van Dyk",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Paul van Dyk - Nothing but you.mp3",
   timeCategory: "evening-late",
year: 2003

},




{
    name: "Human League",
    artist: "Human",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Human - Human League.mp3",
    timeCategory: "evening-late",
    isLoud: true,          
    loudnessValue: 0.85 
},


{
    name: "Just Get Ready (12inch)",
    artist: "SOS Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Sos Band - Just get ready (Ben lIebrand remix).mp3",
      timeCategory: "evening-late"
},




{
  
    name: "Wake Me Up  ",
    artist: "Avicii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Avicii- Wake me up.mp3",
timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},


{
  
    name: " Killer (1990)  ",
    artist: "Adamski, Seal",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Adamski, Seal- Killer (1990).mp3",
year: 1990,
timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.25,
   eq: { bass: 0, mid: 2, treble: +1 } 
},



 
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny dance jingle.mp3",
     timeCategory: "evening-late"
},
 













{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "evening-late"
},



{
    name: "  Another Chance  ",
    artist: "Roger Sanchez  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Roger Sanchez - Another Chance.mp3",
      timeCategory: "evening-late",
year: 2001,
 volumeBoost: 0.35,
},



{
  name: " One In A Million",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - One In  a cross religio.mp3",
year: 2023,
    timeCategory: "afternoon"
}, 


{
     name: "Let's Start To Dance (12inch)",
    artist: "Hamilton Bohannon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Hamilton Bohannon - Let's Start To Dance 12 inch.mp3",
  eq: { bass: 2, mid: 3, treble: +1 } ,
volumeBoost: 2.00,
  timeCategory: "evening-late"

},




{
     name: "  Here Comes That Sound ",
    artist: "Lovedeluxe ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Lovedeluxe - Here Comes That Sound.mp3",
    timeCategory: "evening-late",
    quickFade: true,
      volumeBoost:2.0,
    playcount: 0
},







{
     name: "Deejay Take Control ",
    artist: "SL2  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/SL2 - DJ Take Control.mp3",
      isNew: true,
    newJingle: "track5",
 isLoud: true,          
  loudnessValue: 0.70,  
    timeCategory: "evening-late"


},











{
    name: " You Are My Melody  ",
    artist: "Change  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Change - You Are My Melody.mp3",
    timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.55,
    playcount: 0
},




{
    name: "  Thinkin' About Your love",
    artist: "Skipworth & Turner ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Skipworth & Turner - Thinkin' about your love.mp3",
  timeCategory: "evening-late",
volumeBoost: 0.50,
 playcount: 0,
quickFade: true
},



{
    name: "   Un-break my heart",
    artist: "Toni Braxton",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Toni Braxton - Un-break my heartlos.mp3",
year: 1980,
  timeCategory: "f evening-late"
}, 









{
    name: "   You're makin' me high",
    artist: "Toni Braxton",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Toni Braxton - You're makin' me high2.mp3",
  timeCategory: "evening-late"
}, 


 
{
    name: "     Groovejet ",
    artist: "Spiller ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Spiller - Groovejet.mp3",
      timeCategory: "evening-late",
quickFade: true
},






{
    name: "  La Raza ",
    artist: "Kid Frost",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Kid Frost - La Raza 1.mp3",
       timeCategory: "evening-late",
    isNew: true,
    newJingle: "track5",
year: 1990
},









{
    name: "  20 hz  ",
    artist: " Capricorn  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Capricorn - 20 hz.mp3",
    timeCategory: "evening-late",
    quickFade: true,
    playcount: 0,
   volumeBoost: 0.25
},

{
    name: " Favorite Sin",
    artist: "Post Malone ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Post Malone - Favorite Sin.mp3",
year: 2025,
    timeCategory: "evening-late"
}, 
 





{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening-late"
  
},





{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "evening-late"
  
},




{
    name: "    Baby Queen",
    artist: "Gorillaz ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Gorillaz - Baby Queen.mp3",
    year: 2023,
 timeCategory: "evening-late",
     isLoud: true,
loudnessValue: 0.80
},



{
    name: " New Religion",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Bebe Rexha - New Religion (2026).mp3",
       timeCategory: "evening-late",
year: 2026
  
},



{
     name: "Sunny  ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
     timeCategory: "evening-late"
  
},







{
     name: " Sunny ",
    artist: "Jingle Time",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
  timeCategory: "evening-late"
  
},











{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "evening-late"
},



 
{
    name: "Just for You",
    artist: "Sunny Ship",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
      timeCategory: "evening-late"
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "evening-late"
},
{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "evening-late"
},




{
    name: "  Make Me ",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Janet Jackson - Make Me.mp3",
    year: 2009,
timeCategory: "evening-late"

},




  


{
    name: "  Brazil ",
    artist: "Spectrum ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Spectrum - Brazil.mp3",
    timeCategory: "evening-late"

},





{
    name: " French Kiss (1989)",
    artist: "Lil Louis   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Lil Louis - French Kiss.mp3",
    timeCategory: "evening-late",
     quickFade: true,
     
  isNew: true,
    newJingle: "track8",
 quickFade: true,
    volumeBoost: 0.25
},
















{
    name: "    Seven Stars (1990)",
    artist: "Quazar ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies08.netlify.app/Quazar - Seven Stars.mp3",
    timeCategory: "evening-late",
       year: 1990,
 quickFade: true,
       isNew: true,
    newJingle: "track3",
volumeBoost: 2.0
},




{
    name: "   Yeke Yeke (Hardfloor Remix)",
    artist: "Mory Kante ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Mory Kante - Yeke Yeke (Hardfloor Remix).mp3",
   eq: { bass: 0, mid: 0, treble: +1 } ,

  timeCategory: "evening-late"
},


{
    name: "  Lfo",
    artist: "Lfo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Lfo - Lfo.mp3",
  volumeBoost: 0.25,
    isNew: true,
    newJingle: "track3",
 year: 1990,
  timeCategory: "evening-late"
},



{
    name: " Right Here",
    artist: "Jesse Glyne ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Jesse Glyne - right here.mp3",
     isNew: true,
    newJingle: "track8",
 timeCategory: "evening-late",
year: 2014
},




{
    name: "The Motto",
    artist: "Tiesto & Ava Max",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Tiesto & Ava Max - the Motto.mp3",
  timeCategory: "evening-late"
},










{
    name: " Like I like It (1985)",
    artist: " Aurra ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Aurra - Like I like It.mp3",
  timeCategory: "evening-late",
    isNew: true,
    newJingle: "track3",
 year: 1985,
volumeBoost: 0.15

},

{
    name: " 19 ",
    artist: " Paul Hardcastle ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/19 - Paul Hardcastle.mp3",
    timeCategory: "evening-late",
     isNew: true,
    newJingle: "track3",
year: 1985

},






 

{
     name: " Jingo (single)",
    artist: "Candido ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Candido - Jingo (single).mp3",
 timeCategory: "evening-late",
volumeBoost: 2.5
},



{
     name: " Megamix Kool",
    artist: "Kool & The Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Kool & The Gang - Megamix soulshow!.mp3",
 timeCategory: "evening-late"


},


{
    name: " Searchin' (1984) ",
    artist: "Hazel Dean ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Hazel Dean - Searchin'.mp3",
    timeCategory: "evening-late",
  year: 1984,
quickFade: true

},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female DJ1 dance.mp3",
        
 timeCategory: "evening-late"
},



{
    name: "Polynomial C",
    artist: "Aphex Twin ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Aphex Twin - Polynomial C.mp3",
   timeCategory: "evening-late",
      year: 1995,
isLoud: true,          
  loudnessValue: 0.75,    
     quickFade: true,
        playcount: 0
},








{
    name: "  Hangin' On A String (classic)  ",
    artist: "Loose Ends  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Loose Ends - Hangin' On A String (12inch).mp3",
      year: 1985,
timeCategory: "evening-late"

},




{
     name: "Freak Of Nature",
    artist: "Amir",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Amir - Freak of Nature.mp3",
  timeCategory: "evening-late",
   quickFade: true,
volumeBoost: 0.30
},




{
    name: "   Ugly Ego (classic)",
    artist: "Cameo  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Cameo - Ugly Ego.mp3",
   timeCategory: "evening-late",
        isNew: true,
    newJingle: "track3",
year: 1978,
quickFade: true,
volumeBoost:1.10
},




{
    name: "Fall",
    artist: "Full Flava",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Full Flava - Fall.mp3",
       quickFade: true,
    volumeBoost: 0.15,
    playcount: 0,
  timeCategory: "evening-late"
},




{
    name: "   Murder On The Dancefloor  ",
    artist: "Sophie Bextor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Sophie Ellis-Bextor - Murder On The Dancefloor.mp3",
   timeCategory: "evening-late"
},



{
     name: " Still",
    artist: "Dr Dre feat. Snoop Dogg  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Dr Dre feat. Snoop Dogg - Still.mp3",
      year: 1999,
timeCategory: "evening-late"
},



{
    name: " You See The Trouble  ",
    artist: "Black Legend ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/You see the trouble with me - Black Legend.mp3",
    timeCategory: "evening-late",
  year: 2000
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
  timeCategory: "evening-late"
},








{
    name: "Marss (12inch, 1987)",
    artist: "Pump Up The Volume",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/Marss Pump up the volume.mp3",
   timeCategory: "evening-late"
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
   timeCategory: "evening-late"
},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  timeCategory: "evening-late"
}, 









{
    name: "Luniz ",
    artist: "I Got 5 On It  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/I Got 5 On It - Luniz.mp3",
   year:1995,
       isNew: true,
    newJingle: "track8",
 timeCategory: "evening-late"

},











{
    name: " Boombastic  ",
    artist: "Shaggy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Shaggy - Boombastic.mp3",
   timeCategory: "evening-late",
   quickFade: true,
     year:1995,
volumeBoost: 1.0,
    playcount: 0
},









{
     name: " Cybersonic",
    artist: "Technarchy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Technarchy - Cybersonic.mp3",
    year:1995,
    timeCategory: "evening-late"

},



{
     name: "   My House Is Your",
    artist: "The Break Boys",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/The Break Boys - My House Is Your House.mp3",
   year:1990,
timeCategory: "evening-late"

},


{
     name: "  Android",
    artist: "The Prodigy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/The Prodigy - Android.mp3",
    timeCategory: "evening-late",
year:1991,
volumeBoost: 0.15
},


{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
   timeCategory: "evening-late"
},



{
     name: " The Art Of ",
    artist: "The Suburban Knight  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/The Suburban Knight - The Art Of Stalking.mp3",
    year:1990,
timeCategory: "evening-late"
},








{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "evening-late"
},
 










































































































{
    name: " Dancin' Down The Street",
    artist: "Peter Jacques Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Peter Jacques Band - Dancin' Down The Street.mp3",
    timeCategory: "evening-late",
    year:1985,
    volumeBoost: 0.20,
quickFade: true
},








































































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj3.mp3",
       
timeCategory: "evening-late"
},







































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},














 
{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj2.mp3",
     
 timeCategory: "evening-late"
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you333.mp3",
     timeCategory: "evening-late"
},













{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/voiceover/Latest Hits Of Dance Area22222.mp3",
  timeCategory: "evening-late"
},
















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


    timeCategory: "evening-late"
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
         volumeBoost:0.30,
timeCategory: "evening-late"
},













{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "evening-late"
},






 {
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "evening-late"
},





















 
{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "evening-late"
},






























{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
     timeCategory: "evening-late"
},



































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle11.mp3",
     timeCategory: "evening-late"
},

{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
    timeCategory: "evening-late"
},








{
    name: " Lighter ",
    artist: "Paris Hilton   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Paris Hilton - Lighter.mp3",

 timeCategory: " evening-late"
},

















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
     timeCategory: "evening-late"
},













{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
     timeCategory: "evening-late"
},
















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "evening-late"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "evening-late"
},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
     timeCategory: "evening-late"
},






{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
     timeCategory: "evening-late"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},


  





{
    name: "  Nights Over Egypt ",
    artist: "Jones Girls ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Jones Girls - Nights Over Egypt.mp3",
    timeCategory: "evening-late",
volumeBoost:0.65
},




{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you22.mp3",
    timeCategory: "evening-late"
},






































{
    name: "Just for You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "evening-late"
},



 















{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


    timeCategory: "evening-late"
},






 























{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
       timeCategory: "evening-late"
},











{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
      timeCategory: "evening-late"
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "evening-late"
},




{
    name: " Like That",
    artist: "Doja Cat",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Doja Cat - Like That.mp3",
      timeCategory: "evening-late",
quickFade: true,
 playcount: 0
},







{
    name: "  Fineshyt",
    artist: "Amaarrae",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Amaarrae- Fineshyt.mp3",
  timeCategory: "evening-late"
}, 



{
    name: "Darlin' Think About You",
    artist: "Delegation ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Darlin' Think About You.mp3",
  timeCategory: "evening-late"
}, 





{
    name: "  Not Giving up on us (new)",
    artist: "Martin Garrix",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Martin Garrix - Not Giving up on us (new).mp3",
  timeCategory: "evening-late",
  dateAdded: "2026-10-08",
    isNew: true,
    newJingle: "track2"
}, 




{
    name: " Borderline",
    artist: "Tove Lo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Tove Lo - Borderline.mp3",
  timeCategory: "evening-late"
}, 

















   












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
    timeCategory: "evening-late"
},


















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
       
 timeCategory: "evening-late"
},














 


 
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
      timeCategory: "evening-late"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "evening-late"
},






{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
    timeCategory: "evening-late"
},

 {
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj4.mp3",
       
 timeCategory: "evening-late"
},

























{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "evening-late"
},


































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
      timeCategory: "evening-late"
},





{
    name: " Make Luv",
    artist: "Room 5  feat. Oliver Cheatham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Room 5 - Make Luv feat. Oliver Cheatham.mp3",

  timeCategory: "evening"
}, 












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "evening-late"
},















{
     name: " Let Us Groove",
    artist: "EWF",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/EWF Let's us groove.mp3",
 timeCategory: "evening-late",
  quickFade: true,
    volumeBoost: 2.35


},










{
    name: " Music Is My Way Of Life",
    artist: "Full Flava ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Music is my way of life - Full flava.mp3",
  timeCategory: "evening-late",
     quickFade: true,
  volumeBoost: 0.50,
  year: 2007
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
 timeCategory: "evening-late"
},


{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
  timeCategory: "evening-late"
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny dance jingle.mp3",
  timeCategory: "evening-late"
},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
      
timeCategory: "evening-late"
},




{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


 timeCategory: "evening-late"
},
































{
    name: "If You Don't Wanna Leave Me",
    artist: "Dua Lipa",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dua Lipa - If you don't wanna leave me.mp3",
   timeCategory: "evening-late"
},










{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
   timeCategory: "evening-late"
},

































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
 timeCategory: "evening-late"
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
 timeCategory: "evening-late"
},











{
    name: "   You And I ",
    artist: "Rick James ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Rick James - You and I.mp3",
   timeCategory: "evening-late",
   volumeBoost: 0.55,
   quickFade: true,
   playcount: 0
},










{
    name: "Your Addiction",
    artist: "Nightclub ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Nightclub - Your Addiction.mp3",
      timeCategory: "afternoon",
    year: 2018
},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
      timeCategory: "evening-late"
},












{
    name: "    Nanana   ",
    artist: "Peggy Gou  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Peggy Gou - Nanana.mp3",
       timeCategory: "evening-late",
  year:2023,
   isLoud: true,
  loudnessValue: 0.80
},




{
    name: "  The Lost Room  ",
    artist: "Pet Shop Boys  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Pet Shop Boys - The Lost Room.mp3",
      timeCategory: "evening-late",
year:2023
},





{
    name: " Michael Jackson (maxi)",
    artist: "Bad",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bad Michael Jackson.mp3",
       timeCategory: "eighties"
}, 












 


 








{
     name: " Do It To It",
    artist: "Acraze",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Acraze - Do it to it.mp3",
    timeCategory: "evening-late",
   isLoud: true,
  loudnessValue: 0.80,
  year: 2021
},


















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "evening-late"
},










{
    name: "   All Nite",
    artist: "Janet Jackson  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Janet Jackson - All Nite.mp3",
       timeCategory: "evening-late"
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "evening-late"
},
{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
      timeCategory: "evening-late"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "evening-late"
},









{
     name: "Be The One ",
    artist: "Dua Lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dua Lipa - Be the One.mp3",
 timeCategory: "evening-late",
year:2017
},
























{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle22.mp3",
   timeCategory: "evening-late"
},























{
    name: "It's Allright (12inch)",
    artist: "NV",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies01.netlify.app/NV- it's allright.mp3",
  timeCategory: "evening-late",
volumeBoost: 0.80
},










{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
    timeCategory: "evening-late"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
  timeCategory: "evening-late"
},






{
    name: "  Right My Wrongs",
    artist: "Jastin Martin ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Jastin Martin - Right My Wrongs.mp3",
   timeCategory: "evening-late"
},





 
{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
   timeCategory: "evening-late"
},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
   timeCategory: "evening-late"
},





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
   timeCategory: "evening-late"
},




{
    name: "  Stakker Humanoid (1988) ",
    artist: "Humanoid",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/Humanoid - Stakker Humanoid.mp3",
   timeCategory: "evening-late",
isLoud: true,          
  loudnessValue: 0.80
},





 

{
    name: "  Contact  ",
    artist: "Kelela  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Kelela - Contact.mp3",
   timeCategory: "evening-late"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
    timeCategory: "evening-late"
},
{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
  


  timeCategory: "evening-late"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
   timeCategory: "evening-late"
},








{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
   timeCategory: "evening-late"
},









{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
      
timeCategory: "evening-late"
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj3.mp3",
      
timeCategory: "evening-late"
},


{
    name: " 10 35",
    artist: "Tate McRae ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tate McRae - 10 35.mp3",
  timeCategory: "evening-late"
},


{
    name: "Rise",
    artist: "Purple disco machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Purple disco machine - Rise.mp3",
  timeCategory: "evening-late",
volumeBoost: 2.5
},


{
     name: "  All By Myself",
    artist: "Ellie Goulding  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Ellie Goulding - All By Myself.mp3",
  year: 2022,
     isLoud: true,
loudnessValue: 0.75, 
timeCategory: "evening-late"

},







{
    name: " Why Can't We Start Again",
    artist: "How & Little ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies06.netlify.app/How & Little - Why Can't We Start Again.mp3",
   timeCategory: "evening-late",
    volumeBoost: 0.25,
    playcount: 0
},








{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
      
timeCategory: "evening-late"
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
  timeCategory: "evening-late"
},

















{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
   timeCategory: "evening-late"
},

















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
   timeCategory: "evening-late"
},
 







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
   timeCategory: "evening-late"
},












{
    name: "One Kiss",
    artist: "Dua lipa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Dua lipa - One Kiss.mp3",
   timeCategory: "evening-late",
   year: 2018
},


{
    name: "Allright",
    artist: "Jamiroquaii",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Jamiroquaii - Allright.mp3",
   timeCategory: "evening-late",
     quickFade: true,
    volumeBoost: 0.45,
    playcount: 0
},





{
    
    name: "Lady Bug",
    artist: "Bumblebee Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bumblebee Unlimited - Lady Bug.mp3",
      timeCategory: "evening-late",
volumeBoost: 1.50
},





{
    
    name: " Changes (new)",
    artist: "Becky Hill",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Becky Hill - Changes (new).mp3",
      timeCategory: "evening-late",
    isNew: true,
    newJingle: "track1"
},





{
    
    name: "Never Get Enough (new)",
    artist: "Elderbrook ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Elderbrook - Never Get Enough (new).mp3",
      timeCategory: "evening-late",
    isNew: true,
    newJingle: "track1"
},

 







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you33.mp3",
   timeCategory: "evening-late"
},







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you33.mp3",
   timeCategory: "evening-late"
},















{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "evening-late"
},
 





{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame.mp3",
   timeCategory: "evening-late"
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
    timeCategory: "evening-late"
},
 


{
     name: "Polarised",
    artist: "Cosmos Midnight  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cosmos Midnight - Polarised.mp3",
    timeCategory: "evening-late"
},

























{
     name: "  Happy",
    artist: " Pharell Williams",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Pharell Williams - Happy.mp3",
           timeCategory: "evening-late",
    volumeBoost:1.30,
   year: 2013
},




{
     name: "   Im Your Girl Right",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Tove Lo - Im Your Girl Right (new).mp3",
    year: 2026, 
      timeCategory: "evening-late"
},







{
    name: "   Save Your Soul",
    artist: "Tink ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Save Your Soul.mp3",
  timeCategory: "evening-late"
},










{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
  timeCategory: "evening-late"
},
 










{
    name: " Get On Up (maxi) ",
    artist: " Jazzy Dee",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Jazzy Dee - Get On Up (maxi).mp3",
        timeCategory: "evening-late",
    quickFade: true
 
},





{
    name: "Save Me Tonight (new) ",
    artist: " Jennifer Lopez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Jennifer Lopez - Save Me Tonight (new).mp3",
        timeCategory: "evening-late",
    quickFade: true,
  year: 2026,

    isNew: true,
    newJingle: "track1"
},



{
    name: "Hung Up ",
    artist: " Madonna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Madonna Hung up.mp3",
        timeCategory: "evening-late",
    quickFade: true
 
},






{
    name: "Bad Company",
    artist: "Purple Disco Machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Purple Disco Machine - Bad Company.mp3",
  timeCategory: "evening-late",
   isLoud: true,
loudnessValue: 0.90
},



{
     name: " Don't Forget",
    artist: "Diplo & Miguel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Diplo & Miguel - Don't forget my love.mp3",
    timeCategory: "evening-late",
year: 2022
},















{
    name: " Grooveline",
    artist: "Heatwave",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Heatwave - Grooveline.mp3",
    timeCategory: "evening-late",
year: 1978
},








{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio snippet3.mp3",
     timeCategory: "evening-late"
},







{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
     timeCategory: "evening-late"
},






{
     name: "Favourite Type",
    artist: "Roxen ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Roxen - Favourite Type.mp3",
  year: 2025,
timeCategory: " evening-late"
},


























































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "evening-late"
},















{
     name: "  Gangsta's Paradise",
    artist: "Tink  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tink - Gangsta's Paradise.mp3",
      timeCategory: "evening-late",
  year: 2023
},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
      timeCategory: "evening-late"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny dance jingle.mp3",
    timeCategory: "evening-late"
},






{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "evening-late"
},











{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
     timeCategory: "evening-late"
},


  



































{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/40 in jingle.mp3",
        timeCategory: "evening-late"
},


{
    name: "Suburbia",
    artist: "Tove Lo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Tove Lo - Suburbia.mp3",
       timeCategory: "evening-late"
},
{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
  


      timeCategory: "evening-late"
},



{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
      timeCategory: "evening-late"
},















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj2.mp3",
          
 timeCategory: "evening-late"
},


















{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
      timeCategory: "evening-late"
},

















  





























































































































































































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
  timeCategory: "evening-late"


},





{
     name: "    Water Slide",
    artist: "Janelle Monae",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Janelle Monae - Water Slide.mp3",
     timeCategory: "evening-late",
year:2023
},


{
    name: " Who Is She 2 U",
    artist: "Brandy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Brandy - Who is she 2 U.mp3",
    year: 2004,
  timeCategory: "evening-late"

},

{
    name: " Happy Ending",
    artist: "Kelela ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Kelela - Happy Ending.mp3",
    year: 2022,
      timeCategory: "evening-late"
 },


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj5.mp3",
        
 timeCategory: "evening-late"
},

{
    name: "  Sandstorm",
    artist: "Darude",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Darude - Sandstorm.mp3",
  timeCategory: "evening-late",
year: 2000
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj5.mp3",
        
timeCategory: "evening-late"
},










{
     name: " Gone",
    artist: "Noa Kirel  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Noa Korel - Gone.mp3",
  timeCategory: "evening-late"

},

{
    name: "   The Launch (2000) ",
    artist: "DJ Jean",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/DJ Jean - The Launch (2000).mp3",
 timeCategory: "evening-late",
   year:2000
},




{
    name: "   God Is A DJ (2000) ",
    artist: "Faithless",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Faithless - God Is A DJ (2000).mp3",
 timeCategory: "evening-late",
   year:2000,
volumeBoost: 1.0
},







{
    name: "    Something (2001)",
    artist: "Lasgo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Lasgo - Something (2001).mp3",
    timeCategory: "evening-late",
   year:2001
},

{
    name: "  Turn Around (2000)",
    artist: "Phats & Small",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Phats & Small - Turn Around (2000).mp3",
 timeCategory: "evening-late",
   year:2000
},


{
    name: " The Bongo Song (2000)",
    artist: "Safri Duo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Safri Duo - The Bongo Song (2000).mp3",
 timeCategory: "evening-late",
   year:2000
},

{
    name: " U Sure Do (2000)",
    artist: "Strike  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Strike - U Sure Do (2000).mp3",
 timeCategory: "evening-late",
   year:2000
},




{
    name: "Game Of Life (12inch)",
    artist: "Sugar Rainbow",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Sugar rainbow - Game of life.mp3",
    timeCategory: "evening-late",
    year: 2021
},


{
    name: " Get Lucky",
    artist: " Daft Punk",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Daft Punk - Get Lucky2.mp3",
    timeCategory: "evening-late"

},



{
    name: " Horny",
    artist: "Mouse T",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Mouse T - Horny.mp3",
    timeCategory: "evening-late",
year: 1998
},



{
    name: "Hit 'n Run Lover",
    artist: " Carol Jiani",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Carol Jiani - Hit 'n run lover.mp3",
    isLoud: true,          
  loudnessValue: 0.80, 
timeCategory: "evening-late"

},


{
    name: "  Keep The Fire Burning",
    artist: " Gwen McCrae",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Gwen McCrae - Keep the fire Burning.mp3",
    timeCategory: "evening-late"

},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "evening-late"
},





















 







{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you33.mp3",
    timeCategory: "evening-late"
},










































//f afternoon











{
     name: "  Nobody's Girl ",
    artist: "Tate McRae ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Tate McRae - Nobody's Girl.mp3",
    timeCategory: "f afternoon",
   year: 2025
   


},






{
    name: "  Madwoman",
    artist: "Laufey  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Laufey - Madwoman.mp3",
    year: 2026,
    timeCategory: "f afternoon",
   micIntro: true,
micDelay: 2000,
 isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed"
},


{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you333.mp3",
   timeCategory: "f afternoon"
},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "f afternoon"
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "f afternoon"
},


/*


{
    name: " Billie Jean (1982)",
    artist: "Michael Jackson   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Michael Jackson - Billy Jean (1982).mp3",
      timeCategory: "f afternoon",
volumeBoost: 0.65

},



*/







{
     name: "  Lost In The View (new)",
       artist: "Elderbrook",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Elderbrook - Lost In The View (new).mp3",
    timeCategory: "f afternoon",


      isNew: true,
    micIntro: true,
micDelay: 5000,
newJingle: "track2",
    jingleTiming: "delayed"
   


},





{
     name: "  Tarantino (new)",
       artist: "Lisa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Lisa - Tarantino (new).mp3",
    timeCategory: "f afternoon",
  isNew: true,

    newJingle: "track1"
   


},












{
    name: "  Talk It Over (new)",
    artist: "Leon Bridges ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Leon Bridges - Talk It Over (new).mp3",
      timeCategory: "f afternoon",
year:2026,



      isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track2",
    jingleTiming: "delayed"
},
  



{ 

    name: "  Blink Twice (new)",
    artist: "Rose Gray ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rose Gray - Blink Twice (new).mp3",
    timeCategory: "f afternoon",
   year: 2026,
     dateAdded: "2026-25-10",
    isNew: true,

    newJingle: "track1"

},








{
    name: " Closer To The Floor ",
    artist: "Jazzy & Ankhoï ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Jazzy & Ankhoï - Closer To The Floor.mp3",
  timeCategory: "f afternoon"
},



{
    name: "Never Gonna Give ",
    artist: "Rick Astley ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Rick Astley - Never Gonna Give.mp3",
        timeCategory: "f afternoon",


      isNew: true,
    micIntro: true,
micDelay: 5000,
newJingle: "track9",
    jingleTiming: "delayed",
quickFade: true


},






{    
 name: "Damiano David & Tyla  ",
   artist: "  Talk To Me ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Damiano David & Tyla - Talk To Me.mp3",
       timeCategory: "f afternoon"

},





{
     name: "Ocean  ",
    artist: "Calvin Harris ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Calvin Harris -  Ocean1.mp3",
 timeCategory: "f afternoon"
},





{
     name: "This Time Baby",
    artist: "Jackie Moore",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jackie Moore - This Time Baby (1979).mp3",
    year: 1979,
timeCategory: "f afternoon"
},




//hier gebleven




/*

{
    name: " Bounce Skate Roll (12inch) ",
    artist: "Vaughan  Mason & Crew",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies02.netlify.app/Vaughan  Mason & Crew - Bounce skate roll.mp3",
       timeCategory: "f afternoon",
  volumeBoost: 0.35
},

*/


{
    name: "Pump Up The Jam (1989)",
    artist: "Technotronic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/Technotronic - Pump Up The Jam.mp3",
     timeCategory: "f afternoon",
volumeBoost: 0.55,
quickFade: true,
year: 1989
},
















{
     name: "Believe In Magic ",
    artist: "Jessie J",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jessie J - Believe In Magic.mp3",
    timeCategory: "f afternoon",
year: 2025
},






{
     name: "  In Love ",
    artist: "Minellli & Inna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Minellli & Inna - In Love.mp3",
    timeCategory: "f afternoon"

},






{
    name: "Free love",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Bebe Rexha - Free love.mp3",
         timeCategory: "f afternoon",
       micIntro: true,
micDelay: 2000,
  isNew: true,
    newJingle: "track7",
jingleTiming: "delayed",
year: 2020

},


{
    name: "Nobody is There (new)",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - Nobody is There (new).mp3",
year: 2026,
    timeCategory: " f afternoon",


      isNew: true,
    micIntro: true,
micDelay: 6000,
newJingle: "track2",
    jingleTiming: "delayed"
}, 



{
    name: "One Thing",
    artist: "Lola Young  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Lola Young - One Thing.mp3",
year: 2023,
    timeCategory: " f afternoon",
micIntro: true,
micDelay: 2000,

isNew: true,
newJingle: "track8",
jingleTiming: "delayed"


}, 



{
    name: " Riptide ",
    artist: "Vance Joy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Vance Joy - Riptide vlboost.mp3",
year: 2023,
    timeCategory: " f afternoon",
micIntro: true,
micDelay: 2000,
isNew: true,
newJingle: "track7",
jingleTiming: "delayed"
}, 





{
    name: "Rise",
    artist: "Purple disco machine ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Purple disco machine - Rise.mp3",
     timeCategory: "f afternoon",
volumeBoost: 2.5
},






















{
    name: " Gliiter and Guillotines",
    artist: " Doechii ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Doechii - Gliiter and Guillotines.mp3",
    timeCategory: "f afternoon"

},




{
    name: " Get Together",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Bebe Rexha - Get together.mp3",
         timeCategory: "f afternoon",
year: 2021

},











 
{
    name: "Gimme Gimme Gimme",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bebe Rexha - Gimme gimme gimme.mp3",
    timeCategory: "f afternoon"
},














{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
    timeCategory: "f afternoon"
},


{
    name: "Aphrodite (new)",
    artist: "Tanner Adell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Tanner Adell - Aphrodite (new).mp3",
        timeCategory: "f afternoon",
        dateAdded: "2026-25-10",
  isNew: true,

    newJingle: "track1",
year: 2026
},



{
    name: " Club To Your Arms (new)",
    artist: "Rose Gray",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Rose Gray - Club To Your Arms  (new).mp3",
        timeCategory: "f afternoon",
          dateAdded: "2026-25-10",
 micIntro: true,
micDelay: 2000,

 isNew: true,
jingleTiming: "delayed",
year: 2026,
    newJingle: "track1"

},
 


{
     name: "Loving You",
    artist: "The Cannons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/The Cannons - Loving You.mp3",
       year: 2025,
      micIntro: true,
micDelay: 5000,
   isNew: true,
    newJingle: "track9",
    jingleTiming: "delayed",
timeCategory: "f afternoon"
},

{
    name: " All In Mix",
    artist: "KC Sunshine Band ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/KC - All In Mix.mp3",
year: 1975,
    timeCategory: "f afternoon"
}, 

{
    name: " Happy Ending",
    artist: "Kelela ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Kelela - Happy Ending.mp3",
    timeCategory: "f afternoon",
   year: 2022
},

{
    name: "Welcome!",
    artist: "Sunny Disco Machine☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/start the party.mp3",
    timeCategory: "f afternoon"
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
      timeCategory: "f afternoon"
},











{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "f afternoon"
},
 





























{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj44.mp3",
          
timeCategory: "f afternoon"
},










{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj22.mp3",
   
timeCategory: "f afternoon"
},




{
    name: "This Is What It Feels Like ",
    artist: " Armin Van Buuren ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Armin Van Buuren - This Is What It Feels Like (2013).mp3",
       timeCategory: "f afternoon",
  year: 2013,
micIntro: true,
micDelay: 2000,
isNew: true,
newJingle: "track7",
jingleTiming: "delayed"


},







{
    name: " Happiness just (1983) ",
    artist: " Cuba Cooding ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cuba Cooding - Happiness just (1983).mp3",
       timeCategory: "f afternoon",
          isNew: true,
    newJingle: "track3",
year: 1983
},





{
    name: "Music Is The Answer ",
    artist: " Celeda ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Celeda - Music Is The Answer (1998).mp3",
       timeCategory: "f afternoon",
  year: 1998,
micIntro: true,
micDelay: 3000,
isNew: true,
newJingle: "track8",
jingleTiming: "delayed"
},









{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "f afternoon"
},







{
     name: "  What s Happening",
    artist: "Ava Max ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Ava Max - What s Happening.mp3",
 timeCategory: "f afternoon",
year: 2020
},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
     timeCategory: "f afternoon"
},


  
{
     name: "  In Your Eyes",
    artist: "The Weeknd  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/The Weeknd - In Your Eyes.mp3",
    timeCategory: "f afternoon",
   year: 2020


},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
     timeCategory: "f afternoon"
},




{
    name: "  Loverboy (remix)",
    artist: "Mariah Carey",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Mariah Carey - Loverboy (remix).mp3",
     timeCategory: "f afternoon",
   year:2009
},



{
    name: "  The Bomb ",
    artist: "The Bucketheads",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/The Bucketheads - The Bomb (2013).mp3",
  timeCategory: "f afternoon",
   year:2013
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj22.mp3",
      
timeCategory: "f afternoon"
},




{
     name: "  1 Thing",
    artist: " Amerie ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Amerie - 1 Thing.mp3",
   timeCategory: "f afternoon",
year:2005
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj5.mp3",
        
timeCategory: "f afternoon"
},




{
    name: " Carwash",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Rose Royce - Carwash Crossfade.mp3",
year: 1976,
    timeCategory: "f afternoon"
}, 





{
    name: " Allright",
    artist: " Jennifer Lopez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jennifer Lopez - Allright.mp3",
       timeCategory: "f afternoon",
micIntro: true,
micDelay: 4000,
isNew: true,
newJingle: "track8",
jingleTiming: "delayed",
year:2004
},

{
    name: " Saturday Love ",
    artist: "Cherelle ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cherelle - Saturday Love crossfade nasty girl.mp3",
         timeCategory: "f afternoon",
year: 1982
},


{
    name: " Make Luv",
    artist: "Room 5  feat. Oliver Cheatham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Room 5 - Make Luv feat. Oliver Cheatham.mp3",
         timeCategory: "f afternoon"
}, 





{
    name: "Deep In Your Love",
    artist: "Bebe Rexha",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha & Alok - Deep In Your Love.mp3",
         timeCategory: "f afternoon",
 year: 2024
}, 


{
    name: " Are You With Me",
    artist: "Lost Frequencies",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Lost Frequencies - Are You With Me.mp3",
         timeCategory: "f afternoon"
}, 


{
    name: "  AM-FM",
    artist: "Natasha King",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Natasha King - AM-FM.mp3",
         timeCategory: "f afternoon",
    isNew: true,
    newJingle: "track7"
}, 

{
    name: "Exterminate (maxi)",
    artist: "Snap",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Snap- Exterminate (maxi).mp3",
         timeCategory: "f afternoon",
volumeBoost: 1.50
}, 


{
    name: "   My Love Is Like",
    artist: " Mya ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Mya - My Love Is Like.mp3",
       timeCategory: "f afternoon"
},


{
    name: "Sunglasses At Night",
    artist: "Heidi Klum ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Heidi Klum - Sunglasses At Nightcrossfade.mp3",
         timeCategory: "f afternoon"
}, 

{
    name: " Loose My Mind (new)",
    artist: "Babel ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Babel - Loose My Mind (new).mp3",
          volumeBoost:0.30,  
timeCategory: "f afternoon",
     isNew: true,
    newJingle: "track2",
 jingleTiming: "delayed",
year:2026

},


 
{
    name: " Say Something (new) ",
    artist: "Becky Hill ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Becky Hill - Say Something (new).mp3",
     volumeBoost:0.70,  
   timeCategory: "f afternoon",
       jingleTiming: "delayed",
    isNew: true,
    newJingle: "track2",
year:2026

},









{
    name: "  Touch Touch (new)",
    artist: "Haute & Freddy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Haute & Freddy - Touch Touch (new).mp3",
    volumeBoost:1.50,  
   timeCategory: "f afternoon",
   year:2026,
       jingleTiming: "delayed",
    isNew: true,
    newJingle: "track2"
},



{
    name: "  Come Back To Me (new) ",
    artist: "Jungle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jungle - Come Back To Me .mp3",
          volumeBoost:0.30,  
timeCategory: "f afternoon",
        jingleTiming: "delayed",
    isNew: true,
    newJingle: "track2",
dateAdded: "2026-25-11",
year:2026

},

{
    name: "  Bass Persuades (new)",
    artist: "Miley Cyrus",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Miley Cirus - Bass Persuades (new).mp3",
          volumeBoost:0.30,  
timeCategory: "f afternoon",
       jingleTiming: "delayed",
    isNew: true,
    newJingle: "track2",
year:2026

},


{
    name: "Sweet Lucy",
    artist: "Raoul de Souza ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Raoul de Souza - Sweet Lucy.mp3",
timeCategory: "f afternoon",
volumeBoost: 3.30,
year: 1977,

      isNew: true,
    micIntro: true,
micDelay: 4000,
newJingle: "track6",
    jingleTiming: "delayed"
},




{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
   timeCategory: "f afternoon"
},



{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame.mp3",
        timeCategory: "f afternoon"



},








































{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
     timeCategory: "f afternoon"
},











{
    name: "   On My Love",
    artist: "Zara Larsson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Zara Larsson - On My Love.mp3",
     isLoud: true,
loudnessValue: 0.70, 
 timeCategory: "f afternoon"
},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
      timeCategory: "f afternoon"
},




{
    name: "Take My Breath",
    artist: "The Weeknd",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/The weeknd - Take my breath.mp3",
    timeCategory: "f afternoon",
  year: 2022
},


{
     name: "Saltwater  ",
    artist: "Chicane ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Chicane - Saltwater (crossfade).mp3",
    timeCategory: "f afternoon",
volumeBoost: 0.80,
year: 2008


},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
      timeCategory: "f afternoon"

},



{
    name: "Lost In Music (maxi)",
    artist: "Sisters Sledge",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Sisters Sledge - Lost In Music (1984).mp3",
        timeCategory: "f afternoon",
year: 1984
},

{
     name: "   Cherry",
    artist: "Naomi Scott ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Naomi Scott - Cherry.mp3",
    timeCategory: "f afternoon",
 year: 2026
},

{
     name: " In Your Head",
    artist: "Nicky Doll ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Nicky Doll - In Your Head.mp3",
        timeCategory: "f afternoon",
year: 2026
},


{
     name: "  Carousel ",
    artist: "Cannons ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Carousel (new).mp3",
    timeCategory: "f afternoon",
  year: 2026,
isNew: true,
    newJingle: "track1"
},

{
     name: " Encore Une Fois  ",
    artist: "Sash! ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sash! - Encore Une Fois.mp3",
    timeCategory: "f afternoon"
},

{
     name: "  If Its Not Love ",
    artist: "Zerb & Rita Ora",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Zerb & Rita Ora - If Its Not Love.mp3",
    timeCategory: "f afternoon",
    year: 2026
},





{
     name: " RunWay",
    artist: "Lady Gaga  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Lady Gaga - RunWay (new).mp3",
    timeCategory: "f afternoon",
       jingleTiming: "delayed",
    isNew: true,
    newJingle: "track2",
year: 2026

},

{
     name: " I Feel So Free",
    artist: " Madonna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Madonna - I Feel So Free (new).mp3",
    timeCategory: "f afternoon",
 year: 2026

},




{
    name: " Doing It Too ",
    artist: "Rochelle Jordan  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rochelle Jordan - Doing It Too (new).mp3",
   timeCategory: "f afternoon",
  year: 2025

},

{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
     timeCategory: "f afternoon"

},



{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "f afternoon"
},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
     timeCategory: "f afternoon"

},


  






{
    name: "   Un-break My Heart",
    artist: " Toni Braxton ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Toni Braxton - Un-break my heart.mp3",
    timeCategory: "f afternoon",
volumeBoost: 0.80
},





{
    name: "Bang Bang",
    artist: "The Knocks ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/The Knocks - Bang Bang.mp3",
      timeCategory: "f afternoon",
year: 2022

},



{
    name: "Around The World ",
    artist: "Daft Punk ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Daft Punk - Around The World.mp3",
      timeCategory: "f afternoon",
     quickFade: true,
 volumeBoost: 0.45,
    isNew: true,
    newJingle: "track6"

},




{
    name: "No One Dies From Love",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Tove Lo - No one dies from love.mp3",
  
     timeCategory: "f afternoon"


},


{
    name: "  Sing It Back ",
    artist: "Moloko ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/Moloko - Sing It Back.mp3",
     timeCategory: "f afternoon",
volumeBoost: 0.25,
year: 1999
},




{
    name: "  Angels Cry",
    artist: "Snoop Dogg   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Snoop Dogg - Angels Cry (new).mp3",
   timeCategory: "f afternoon",
  year: 2026

},

















{
     name: " Is It Over Now ",
    artist: " Elderbrook ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
       path: "https://sunny-dancemusic03.netlify.app/Elderbrook - Is It Over Now.mp3",
       year: 2026,
    timeCategory: "f afternoon",
  isNew: true,

    newJingle: "track1"


},











{
     name: "   Im Your Girl Right ",
    artist: "Tove Lo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Tove Lo - Im Your Girl Right (new).mp3",
     year: 2026,
      timeCategory: "f afternoon"
},





















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
    timeCategory: "f afternoon"

},



{
    name: "Just For You ",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/reklame/reklame1.mp3",
      timeCategory: "f afternoon"

},

















{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj33.mp3",
        
 timeCategory: "f afternoon"

},

{
     name: " Free Yourself",
    artist: "Jessie Ware  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Jessie Ware - Free Yourself.mp3",
        timeCategory: "f afternoon",
       micIntro: true,
micDelay: 5000,
 isNew: true,
    newJingle: "track5",
year:2023
},





{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes3.mp3",
        timeCategory: "f afternoon"
},



























{
    name: "Looking Now",
    artist: "Bebe Rexha   ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Bebe Rexha - Looking now.mp3",
   timeCategory: "f afternoon",
    isNew: true,
      micIntro: true,
micDelay: 3000,
  newJingle: "track5"
},



{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes2.mp3",
        timeCategory: "f afternoon"
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
   timeCategory: "f afternoon"

},
 








{
    name: "Lifetimes ",
    artist: "Katy Perry ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic07.netlify.app/Katy Perry - Lifetimes.mp3",
  volumeBoost: 0.55,
year: 2024,
  timeCategory: "f afternoon"

},













{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "f afternoon"
},




 {
     name: "  Echo  ",
    artist: "The Chainsmokers ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/The Chainsmokers - Echo (new).mp3",
     newJingle: "track1",
timeCategory: "f afternoon",
  year: 2026,
isNew: true
},


































{
    name: "Running Up That Hill (12inch)",
    artist: "Kate Bush ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Kate Bush - Running up that hill (12inch).mp3",
   timeCategory: "f afternoon"

},








{
     name: "Polarised",
    artist: "Cosmos Midnight  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cosmos Midnight - Polarised.mp3",
    timeCategory: "f afternoon"
},










//f evening




{ 

    name: "  If I let You (new)",
    artist: "The Womack Sisters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/The Womack Sisters - If I let You (new).mp3",
      timeCategory: "f evening",
 dateAdded: "2026-25-10",
year: 2026,
 isNew: true,
  newJingle: "track1"
  
},

{ 

    name: " Teardrops (maxi)",
    artist: "Womack & Womack ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Womack & Womack - Teardrops (maxi).mp3",
      timeCategory: "f evening"

  
},








{
    name: "   My oh My",
    artist: "Ava Max",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Ava Max - My oh My.mp3",
year: 1977,
    timeCategory: "f evening"
}, 



{
    name: "    Baby Queen",
    artist: "Gorillaz ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Gorillaz - Baby Queen.mp3",
    year: 2023,
 timeCategory: "f evening",
     isLoud: true,
loudnessValue: 0.80,
     isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track7",
    jingleTiming: "delayed"
},



{
    name: " Love Games (maxi)",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Love Games (maxi).mp3",
    timeCategory: "f evening",


      isNew: true,
    micIntro: true,
micDelay: 7000,
newJingle: "track9",
    jingleTiming: "delayed",
year: 1981
},


{
    name: " Titanium feat. Sia (2001) ",
    artist: " David Guetta ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/David Guetta - Titanium feat. Sia (2001).mp3",
       timeCategory: "f evening",


      isNew: true,
    micIntro: true,
micDelay: 4000,
newJingle: "track8",
    jingleTiming: "delayed",
  isLoud: true,          
  loudnessValue: 0.80,
year: 2001
},




{
    name: " Stella (1992) ",
    artist: "Jam & Spoon",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Jam & Spoon - Stella (1992).mp3",
   

      isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track6",
    jingleTiming: "delayed",
    timeCategory: "f evening",
 volumeBoost: 2.0,
 year: 1992
},

{
    name: "   You Got The Love (1997)",
    artist: "Candi Station ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Candi Station - You Got The Love (1997).mp3",
    timeCategory: "f evening",
    year: 1997,
    micIntro: true,
micDelay: 3000,
    isNew: true,
    newJingle: "track5"
},




{
     name: "Down on the street",
    artist: "Shakatak ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Shakatak - Down on the street.mp3",
         timeCategory: "f evening",
volumeBoost:3.50
},





{
    name: "Gypsy Woman",
    artist: "Crystal Waters ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Crystal Waters - Gypsy Woman.mp3",
     year: 1991,
   timeCategory: "f evening",
   volumeBoost: 0.70
  
},
{
    
    name: " Don't You Want Me (1992)",
    artist: "Felix ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Felix - Don t You Want Me (1992).mp3",
      

      isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track9",
    jingleTiming: "delayed",
timeCategory: "f evening",
volumeBoost: 0.40 ,
year: 1992
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "f evening"
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "f evening"
},



{
    name: " New Religion",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Bebe Rexha - New Religion (2026).mp3",
       timeCategory: "f evening",
year: 2026
  
},



{
     name: " Instant Replay",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://soulfullforever.netlify.app/Dan Hartman - Instant replay.mp3",
        timeCategory: "f evening",
     quickFade: true,
    volumeBoost:4.50

},

{
    name: " No Broke Boys",
    artist: " Disco Lines & Tinashe ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Disco Lines & Tinashe - No Broke Boys.mp3",
       timeCategory: "f evening",
  year:2024
},


{
     name: " Cherie ",
    artist: "Darius",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Darius - Cherie.mp3",
    timeCategory: "f evening",
   year:2022,
      isNew: true,
    micIntro: true,
micDelay: 4000,
newJingle: "track6",
    jingleTiming: "delayed"

},


{
    name: "   Caution To The Wind ",
    artist: "Everything But The Girl  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Everything But The Girl - Caution To The Wind.mp3",
  timeCategory: "f evening",
year: 2023
},


{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes4.mp3",
        timeCategory: "f evening"
},




{
    name: "   Golden",
    artist: "Cannons",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cannons - Golden.mp3",
year: 2023,
    timeCategory: "f evening"
}, 



{
    name: "  The Music s No Good (new)",
    artist: "Cher",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Cher - The Music s No Good (new).mp3",
year: 2026,
    timeCategory: "f evening",


      isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track1",
    jingleTiming: "delayed"
}, 



{
    name: "   Tell Me",
    artist: "Clementine Douglas",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Clementine Douglas  Tell Me.mp3",
year: 2023,
    timeCategory: "f evening"
}, 


{
    name: "  Feedback",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Janet Jackson - Feedback.mp3",
year: 2023,
    timeCategory: "f evening"
}, 



{
    name: " With You",
    artist: "Kiesza  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Kiesza - With You.mp3",
year: 2023,
    timeCategory: "f evening"
}, 


{
    name: " Lottery ",
    artist: "Latto ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Latto - Lottery.mp3",
year: 2023,
    timeCategory: "f evening"
}, 





{
    name: "   Blurred Lines ",
    artist: "Pharelll ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Pharelll - Blurred Lines.mp3",
year: 2023,
    timeCategory: "f evening"
}, 


{
    name: "  Thorn ",
    artist: "The Knocks and Dragonette  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/The Knocks and Dragonette - Thorn.mp3",
year: 2025,
    timeCategory: "f evening"
}, 






{
     name: "The Dead Dance ",
    artist: "Lady Gaga ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Lady Gaga - The Dead Dance.mp3",
      year:2025,
timeCategory: "f evening"
},






{
  name: " One In A Million",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - One In A Million insomnia.mp3",
year: 2023,
    timeCategory: "f evening",
volumeBoost: 1.50
}, 


{
     name: "  In Love ",
    artist: "Minellli & Inna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Minellli & Inna - In Love.mp3",
    timeCategory: "f evening"

},




{
    name: "Damiano David & Tyla  ",
    artist: "  Talk To Me ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Damiano David & Tyla - Talk To Me.mp3",
       timeCategory: "f evening"
},





{
    name: " Des Fleurs x Stromae",
    artist: "Tove Lo ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Tove Lo - Des Fleurs x Stromae.mp3",
            timeCategory: "f evening",
volumeBoost: 0.10,
year: 2026
},

{
    name: "Scandalous   ",
    artist: " Griffin Tinashe ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Griffin Tinashe - Scandalous.mp3",
       timeCategory: "f evening",
  year:2022
},



{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes3.mp3",
        timeCategory: "f evening"
},



{
    name: "  La Raza ",
    artist: "Kid Frost",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Kid Frost - La Raza 1.mp3",
  

      isNew: true,
    micIntro: true,
micDelay: 4000,
newJingle: "track7",
    jingleTiming: "delayed",
timeCategory: "f evening",
year: 1990
},


{
     name: "  All This Time ",
    artist: "Sonny Fodera & Jazzy",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sonny Fodera & Jazzy - All This Time.mp3",
    timeCategory: "f evening",
  volumeBoost: 0,
  playcount: 0
},

{
    name: " Gorgeous ",
    artist: "  Doja Cat ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Doja Cat - Gorgeous.mp3",
       year:2025,
timeCategory: "f evening"

},

{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes2.mp3",
        timeCategory: "f evening"
},


{
    name: "Aphrodite (new)",
    artist: "Tanner Adell ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Tanner Adell - Aphrodite (new).mp3",
        timeCategory: "f evening",
    dateAdded: "2026-25-10",
  isNew: true,

    newJingle: "track1"

},



{
    name: " Club To Your Arms (new)",
    artist: "Rose Gray",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Rose Gray - Club To Your Arms  (new).mp3",
        timeCategory: "f evening",
     year: 2026,

    micIntro: true,

micDelay: 2000,
newJingle: "track1",
    jingleTiming: "delayed"

},


{
    name: "  Loveher",
    artist: "Romy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Romy - Loveher.mp3",

  timeCategory: "f evening"
}, 



{
     name: " One nation Under A Groove  ",
    artist: " Funkadelic ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/One nation under a groove -  Funkadelic.mp3",
    timeCategory: "f evening"
},
{
    name: " Diabla",
    artist: "  Izzy La Reina ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Izzy La Reina - Diabla.mp3",
      year: 2021,
  timeCategory: "f evening"
},



 {
     name: "  When I'm Dancing ",
    artist: "Kiesza ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - When I'm Dancing (new).mp3",
   isNew: true,
    newJingle: "track2",
timeCategory: "f evening",
     jingleTiming: "delayed",
year: 2026

},



 {
     name: " Sound Of A Woman ",
    artist: "Kiesza ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Kiesza - Sound Of A Woman.mp3",
 year: 2014,
timeCategory: "f evening"

},

{
    name: "All Natural ",
    artist: " Rita Ora  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rita Ora - All Natural.mp3",
       timeCategory: "f evening",
  year: 2025
},

{
    name: " Won't Forget You",
    artist: "Sunny",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/DJ Sapphire - Good Vibes.mp3",
        timeCategory: "f evening"
},















{
     name: "Relight My Fire",
    artist: "Dan Hartman",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Dan Hartman Relight My Fire.mp3",
 timeCategory: "f evening",
volumeBoost: 4.0

},











{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
timeCategory: "f evening"
},






{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
  timeCategory: "f evening"
},



{
    name: "  She ",
    artist: "Elderbrook Cola    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic05.netlify.app/Elderbrook Cola - She.mp3",
    timeCategory: "f evening",
year:2020

},

{
    name: "   Allright",
    artist: "Victoria Monet",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Victoria - Monet - Alright.mp3",
    year: 2024,
timeCategory: "f evening"

},





{
    name: " She's Gone Dance On",
    artist: "Disclosure  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Disclosure - She's Gone Dance On.mp3",
     year: 2024,
isLoud: true,          
  loudnessValue: 0.70,
timeCategory: "f evening"
},





{
     name: " Charlie Wilson  ",
    artist: "No Stoppin' Us    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Charlie Wilson - No stoppin' us.mp3",
    timeCategory: "f evening",
    year: 2022
},


 {
     name: "Tell Everybody",
    artist: "Herbie Hancock   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Herbie Hancock - Tell Everybody.mp3",
    timeCategory: "f evening"  

},


{
     name: " Te Felicito ",
    artist: "Shakira & Rauw Alejandro     ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Shakira & Rauw Alejandro - Te Felicito.mp3",
    timeCategory: "f evening",
    year: 2022
},



{
    name: "Hello Hello",
    artist: "Inna x Melon ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Inna x Melon - Hello Hello.mp3",
timeCategory: "f evening",
year:2022
},







{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
  timeCategory: "f evening"
},


{
    name: "Boogie2nite",
    artist: "Booty Luv",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies03.netlify.app/Booty luv - Boogie2nite.mp3",
  timeCategory: "f evening",
    isLoud: true,
loudnessValue: 0.90,
year: 2002
},


{
    name: " Move Like You Do ",
    artist: "Jungle",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Jungle - Move Like You Do.mp3",
   timeCategory: "f evening"

},



{
    name: " RunWay  ",
    artist: "Lady Gaga ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Lady Gaga - RunWay (new).mp3",
   timeCategory: "f evening",
isNew: true,
    newJingle: "track2"
},

 



{
    name: "  Juicy (new) ",
    artist: "Victoria Monet",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Victoria Monet - Juicy (new).mp3",
       isNew: true,
    newJingle: "track1",
timeCategory: "f evening",
    jingleTiming: "delayed"
},


{
    name: "So Good",
    artist: "Jhene Aiko ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Jhene Aiko - So Good (new).mp3",
   timeCategory: "f evening"

},












{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj55.mp3",
  
timeCategory: "f evening"
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj22.mp3",
    
timeCategory: "f evening"
},



{
     name: " We Connect ",
    artist: "Snoop Dogg ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Snoop Dogg - We Connect (new).mp3",
    timeCategory: "f evening",
  volumeBoost: 0.25,
   year: 2026, 
  jingleTiming: "delayed",
isNew: true,
    newJingle: "track2"
},








{
    name: " Fantasy",
    artist: "Mariah Carey ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Mariah Carey - Fantasy.mp3",
    year: 2021,
timeCategory: "f evening",
volumeBoost: 2.5
},


{
    name: "Blinding Lights",
    artist: "The Weeknd  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/The weeknd - Blinding Lights.mp3", 
  timeCategory: "f evening",
year: 2020
},




{
     name: "That Feels Good",
    artist: "Jesse Ware",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Jesse Ware - That Feels Good.mp3",
  timeCategory: "f evening",
year:2023
},








{
    name: " Bring Your Love",
    artist: "Madonna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Madonna - Bring Your Love (new).mp3",
    year: 2026,
timeCategory: "f evening"

},













{
    name: " I Dont Wanna Hurt You ",
    artist: "Clean Bandit ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Clean Bandit - I Dont Wanna Hurt You.mp3",
            timeCategory: "f evening",
volumeBoost: 0.10

},









{
    name: "  Blue Moon (new) ",
    artist: "Zara Larsson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Zara Larsson - Blue Moon (new).mp3",
    timeCategory: "f evening",
   year:2026,
    isNew: true,
    newJingle: "track1"


},












{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny dance jingle.mp3",
  timeCategory: "f evening"
},















{
     name: "Told You So",
    artist: "Martin Garrix & Jex",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Martin Garrix & Jex - Told You So.mp3",
    timeCategory: "f evening"
},




{
     name: "Follow",
    artist: "Martin Garrix & Zedd",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Martin Garrix & Zedd - Follow.mp3",
    timeCategory: "f evening",
isLoud: true,          
  loudnessValue: 0.62
},

  







{
    name: "Gorgeous",
    artist: "Snoop Dogg, Dr Dre",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Snoop Dogg, Dr Dre - Gorgeous.mp3",
    timeCategory: "f evening",
  isLoud: true,          
  loudnessValue: 0.90
},









{
     name: " Dont Make Me Love U ",
    artist: "Lizzo  ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Lizzo - Dont Make Me Love U (new).mp3",
  timeCategory: "f evening",
  year: 2026

},


{
     name: "  Looking Lovely  ",
    artist: "Shaggy ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Shaggy - Looking Lovely (new).mp3",
 
 timeCategory: "f evening"
 
},







{
    name: " Saturday Night (12inch)",
    artist: "Oliver Cheatham ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Oliver Cheatam - Saturday Night (maxi).mp3",
        timeCategory: "f evening",
volumeBoost:1.9

},


{
    name: " One In A Million",
    artist: "Bebe Rexha ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Bebe Rexha - One In  a cross religio.mp3",
year: 2023,
    timeCategory: "f evening"
}, 












{
  
    name: "Good Form",
    artist: "Nicki Minaj ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Nicki Minaj - Good Form.mp3",
     timeCategory: "f evening",
  year: 2018
},




{
    name: "  Somedays ",
    artist: "Sonny Fodera & Jazzy  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Sonny Fodera & Jazzy - Somedays.mp3",
   timeCategory: "f evening",
    year: 2024
},


{
    name: " Straight Ahead ",
    artist: "Kool & The Gang ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Kool & The Gang - Straight Ahead.mp3",
       timeCategory: "f evening",
   year:1984,
 quickFade: true
 
},



{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/discjockeys/Female dj33.mp3",
       
timeCategory: "f evening"
},
























































{
    name: "Just For You",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/sunny ship/radio dj - just for you.mp3",
            timeCategory: "f evening"
},




































{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire04.mp3",
       timeCategory: "f evening"
},








{
    name: "Life For The Weekend",
    artist: "Sunny Ship☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Life for the weekend- Jingle.mp3",
        timeCategory: "f evening"

},


{
    name: "  Blessings ",
    artist: "Calvin Harris, Clementine Douglas ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Calvin Harris, Clementine Douglas - Blessings.mp3",
   timeCategory: "f evening",
  playcount: 0
},











{
    name: "Discoteka",
    artist: "Minelli x Inna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Minelli x Inna - Discoteka.mp3",
    timeCategory: "f evening",
    isLoud: true,
    loudnessValue: 0.70

},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance Radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
      timeCategory: "f evening"

},

{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire05.mp3",
       timeCategory: "f evening"
},







{
     name: "Alf Naafish",
    artist: "Hashim ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Slf Naafish Hashim.mp3",
     isLoud: true,          
  loudnessValue: 0.80, 
   timeCategory: "f evening"

},


{
     name: "Hip Hop Be Bop",
    artist: "Man Parish  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Man Parish Hip Hop Be Bop.mp3",
     isLoud: true,          
  loudnessValue: 0.90, 
    
    isNew: true,
    newJingle: "track3",
 timeCategory: "f evening"

},










{
    name: "  Stay On Me ",
    artist: "Sophie Ellis Bextor ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sophie Ellis Bextor -  Stay On Me.mp3",
   timeCategory: "f evening",
  year:2025
},






{
    name: " Doing It Too  ",
    artist: "Rochelle Jordan  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rochelle Jordan - Doing It Too (new).mp3",
   timeCategory: "f evening",
  year: 2025


},




























{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle.mp3",
          timeCategory: "f evening"

},



{
    name: "Turn The Music Up!",
    artist: "Players Association ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies09.netlify.app/Players Association - Turn The Music Up!.mp3",
    timeCategory: "f evening",
    quickFade: true,
    volumeBoost: 4.55
    },






{
    name: "  You Only Love Me",
    artist: "Rita Ora ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Rita Ora - You Only Love Me.mp3",

  timeCategory: "f evening"
}, 









{
    name: "  16 Summers ",
    artist: "Jessie Ware ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Jessie Ware - 16 Summers.mp3",
   timeCategory: "f evening",
     quickFade: true,
   year: 2026

},


{
    name: " Stop To Love (instrumental)",
    artist: "Luther Vandross ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Luther Vandross - Stop To Love (instrumental).mp3",
   timeCategory: "f evening",
     quickFade: true,
 year: 1986
},



{
    name: " Crazy In Love (2003)",
    artist: "Beyonce",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Beyonce - Crazy In Love.mp3",
   timeCategory: "f evening",
     quickFade: true,
    volumeBoost: 0.15,
  year: 2003
},


{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path:"https://sunnyhotradio.com/muziek/discjockeys/Sapphire06.mp3",
       timeCategory: "f evening"
},




















{
    name: " Sex Lies",
    artist: "Latto ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Latto - Sex Lies.mp3",
       timeCategory: "f evening",
year:2020
},













{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "f evening"



},








{
    name: "  We Got A Love Thang",
    artist: "CC Peniston ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies05.netlify.app/CC Peniston - We Got A Love Thang.mp3",
      timeCategory: "f evening",
quickFade: true,
volumeBoost: 1.00
},


{
    name: " Let's Wait A While",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Janet Jackson - Let's wait a while.mp3",
        timeCategory: "f evening",
    quickFade: true,
    volumeBoost: 2.00,
    playcount: 0
},






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Female dj55.mp3",
         
timeCategory: "f evening"
},







{
     name: "    Be My Lover (12inch) ",
    artist: "La Bouche",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/La Bouche - Be My Lover (12inch).mp3",
           timeCategory: "f evening",
      quickFade: true

},




{
     name: "   Faded",
    artist: "Hayla & Nelly Furtado",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Hayla & Nelly Furtado - Faded.mp3",
           timeCategory: "f evening",
   year: 2025
},








{
     name: "  Purple Sun  ",
    artist: "Cannons   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Purple Sun.mp3",
           timeCategory: "f evening"

},

{
     name: " Umbrella ",
    artist: "Rihanna  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Rihanna - Umbrella.mp3",
           timeCategory: "f evening",
year:2007
},
{
     name: "Boogie s In My Soul ",
    artist: "Chaka Kahn",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://sunny-dancemusic03.netlify.app/Chaka Kahn - Boogie s In My Soul (new).mp3",
  year: 2026,
timeCategory: "f evening"

},


{
    name: " Pillow Fight (new)",
    artist: " Tinashe",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Tinashe - Pillow Fight (new).mp3",
    timeCategory: "f evening",
    isNew: true,
    newJingle: "track2"
},





{
     name: " Light As A Feather",
    artist: "Cannons   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Cannons - Light As A Feather (new).mp3",
           timeCategory: "f evening",
  year: 2026,
isNew: true,
    newJingle: "track2"
},


{
     name: " Think About Us   ",
    artist: "Poppy Baskcomb   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Poppy Baskcomb - Think About Us.mp3",
       year: 2025,    
timeCategory: "f evening"

},







{
     name: "  Tears    ",
    artist: "Sabrina Carpenter",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Sabrina Carpenter - Tears.mp3",
           timeCategory: "f evening",
  playcount: 0,
volumeBoost: 0.40
},

{
     name: "   In The Dark  ",
    artist: "Selena Gomez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Selena Gomez - In The Dark.mp3",
           timeCategory: "f evening",
  volumeBoost: 0.50,
year: 2025
},

 














{
     name: " Alarmschijf",
    artist: "Sunny ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Calvin Harris -  Ocean1.mp3",
 timeCategory: "f evening"
},





 



 {
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle4.mp3",
       timeCategory: "f evening"


},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "f evening"



},





{
     name: "Welcome!",
    artist: "Listen Live Sunny Dance radio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
      timeCategory: "f evening"



},






{
    name: "Save Me Tonight (new) ",
    artist: " Jennifer Lopez",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Jennifer Lopez - Save Me Tonight (new).mp3",
             timeCategory: "f evening",
    quickFade: true,
  year: 2026,
jingleTiming: "delayed",
    isNew: true,
    newJingle: "track2"
},


/*

{
    name: "  Lessons In Love",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Lessons In Love (maxi).mp3",
    timeCategory: "f evening"

},


*/









































































//test



{
    name: "    Something (2001)",
    artist: "Lasgo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Lasgo - Something (2001).mp3",
    timeCategory: "test",
       isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track7",
    jingleTiming: "delayed",
year:2001

},





{
    name: "   Vibe Like This",
    artist: "SG Lewis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/SG Lewis - Vibe Like Thiss.mp3",
  timeCategory: "test",
    isNew: true,
    micIntro: true,
micDelay: 3000,
newJingle: "track7",
    jingleTiming: "delayed",
quickFade: true

}, 

{
    name: "   High  Steppin Hip",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Love Unlimited - High  Steppin Hip.mp3",
    isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track8",
    jingleTiming: "delayed",
  timeCategory: "test"
}, 





{
    name: "    Put a little love on Me",
    artist: "Delegation",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Put a little love on Me (12inch).mp3",
      isNew: true,
    micIntro: true,
micDelay: 4000,

newJingle: "track8",
    jingleTiming: "delayed",
timeCategory: "test"


}, 







//f evening-late







{
    name: "Echo",
    artist: "The Chainsmokers",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/The Chainsmokers - Echo (new).mp3",
    timeCategory: "f evening-late",
    year: 2026,
    isNew: true,
    newJingle: "track2"
},






{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 timeCategory: "f evening-late"
},





{
    name: "  Expectations (new) ",
    artist: "Olivia Rodrigo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Olivia Rodrigo - Expectations (new) rework.mp3",
    timeCategory: "f evening-late",
   year:2026,
    isNew: true,
    newJingle: "track1"
},


{
    
    name: " Changes (new)",
    artist: "Becky Hill",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Becky Hill - Changes (new).mp3",
      timeCategory: "f evening",
    isNew: true,
    newJingle: "track1"
},





{
    
    name: "Never Get Enough (new)",
    artist: "Elderbrook ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Elderbrook - Never Get Enough (new).mp3",
      timeCategory: "f evening-late",
   isNew: true,
    newJingle: "track1"
},




{
     name: "  RR Express (maxi)",
    artist: "Rose Royce ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Rose Royce - RR Express (maxi).mp3",
     quickFade: true,
   volumeBoost: 3.5,
 timeCategory: "f evening-late"

},





{
     name: "  Wear It Out",
    artist: "Stargard ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Stargard - Wear It Out.mp3",
    year: 1979,
 timeCategory: "f evening-late"

},






{
    name: "You Make Me Feel",
    artist: "Sylvester ",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/audio/Sylvester You Make Me Feel.mp3",
 timeCategory: "f evening-late",
volumeBoost: 1.7
},









{
    name: " Hot Shot (maxi) ",
    artist: "Karen Young ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://jazzmusic05.netlify.app/Karen Young - Hot Shot (maxi).mp3",
       timeCategory: "f evening-late",
volumeBoost: 1.5
  
},









{
    name: " Favorite Sin",
    artist: "Post Malone ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Post Malone - Favorite Sin.mp3",
year: 2025,
    timeCategory: "f evening-late"
}, 





{
    name: "  Endless Summer",
    artist: "Sam Feldt",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Sam Feldt - Endless Summer.mp3",
year: 2023,
    timeCategory: "f evening-late"
}, 



{
     name: "  Looking Lovely ",
    artist: "Shaggy ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Shaggy - Looking Lovely (new).mp3",
     newJingle: "track2",
 timeCategory: "f evening-late",
 year: 2026,
 isNew: true
},














{
    name: "  Cry for You ",
    artist: " September  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydanceoldies04.netlify.app/September - Cry for You.mp3",
    timeCategory: " f evening-late",
  eq: { bass: 1, mid: 0, treble: 1 } ,
    volumeBoost: 0.45,
year: 2006

},




















































 {
     name: "  Patient Zero (new) ",
    artist: "Taylor Swift ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Taylor Swift - Patient Zero (new).mp3",
     isNew: true,
    newJingle: "track2",
timeCategory: "f evening-late"

},








{
     name: " I Feel So Free",
    artist: " Madonna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Madonna - I Feel So Free (new).mp3",
    timeCategory: "f evening-late",
  year: 2026,
isNew: true,
    newJingle: "track1"
},


{
     name: "  If Its Not Love ",
    artist: "Zerb & Rita Ora",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Zerb & Rita Ora - If Its Not Love.mp3",
    timeCategory: "f evening-late",
  year: 2026,
isNew: true,
    newJingle: "track2"
},





{
     name: " RunWay ",
    artist: "Lady Gaga  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Lady Gaga - RunWay (new).mp3",
    timeCategory: "f evening-late",
  year: 2026,
isNew: true,
    newJingle: "track2"
},









{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "f evening-late"
},




{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire02.mp3",
       timeCategory: "f evening-late"
},



{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire03.mp3",
       timeCategory: "f evening-late"
},


{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 timeCategory: "f evening-late"
},




{
    name: " Me & You ",
    artist: "Tems",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Tems - Me & You.mp3",
    timeCategory: "f evening-late"

},




{
    name: "Thats The Way",
    artist: "KC and The Sunshine Band",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/K C and The Sunshine Band - Thats The Way (1975).mp3",
       timeCategory: "f evening-late",
 year: 1975
  
},



{
  
    name: "Drive",
    artist: "Clean Bandit",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic02.netlify.app/Clean Bandit - Drive.mp3",
 timeCategory: "f evening-late",
 volumeBoost: 0.65
},




{
    name: "The Weekend",
    artist: "Michael Gray  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://Sunnydanceoldies04.netlify.app/Michael Gray - The weekend.mp3",
  eq: { bass: 1, mid: 2, treble: +1 } ,
volumeBoost: 1.35,
timeCategory: "f evening-late",
year: 2004
},





{
    name: " Nasty Girl (maxi)",
    artist: "Vanity Six",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Vanity Six - Nasty Girl (maxi).mp3",
     timeCategory: "f evening-late",
year: 1982
}, 








{
    name: "  Loveher",
    artist: "Romy ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Armin Van Buuren - On An On.mp3",

  timeCategory: "f evening-late"
}, 

{
    name: "   Give Me The Night",
    artist: "George Benson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/George Benson - Give Me The Night.mp3",

  timeCategory: "f evening-late"
}, 

{
    name: " Beg for You",
    artist: "Charli XCX  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Charli XCX - Beg for You.mp3",

  timeCategory: "f evening-late"
}, 

{
    name: " What have you done for me lately",
    artist: "Janet Jackson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Janet Jackson - What have you done for me lately.mp3",

  timeCategory: "f evening-late"
}, 

{
    name:   "Back To  The Streets",
    artist: "Saweetie",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Saweetie - Back To  The Streets.mp3",

  timeCategory: "f evening-late"
}, 



{
    name: "   High  Steppin Hip",
    artist: "Love Unlimited",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Love Unlimited - High  Steppin Hip.mp3",
    isNew: true,
    micIntro: true,
micDelay: 3000,
newJingle: "track8",
    jingleTiming: "delayed",
  timeCategory: "f evening-late"
}, 


{
    name: "   Flowers",
    artist: "Miley Cyrus ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Miley Cyrus - Flowers.mp3",

  timeCategory: "f evening-late"
}, 










{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle1.mp3",
 timeCategory: "f evening-late"
},

{
    name: "  Megamix",
    artist: "Janet Jackson   ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Janet Jackson - Megamix2 (Luke).mp3",
 timeCategory: "f evening-late"
},

{
    name: " Sunglasses",
    artist: "Heidi Klum ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Heidi Klum - Sunglasses At Night.mp3",
  year: 2024,
 timeCategory: "f evening-late",
    isLoud: true,          
  loudnessValue: 0.80

},







 {
     name: " Set Me Free (maxi)",
    artist: "Jaki Graham   ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/Jaki Graham - Set Me Free (maxi).mp3",
   volumeBoost:2.00,
  timeCategory: "f evening-late"

},

{
    name: "Save Your Tears",
    artist: "Ariane Grande ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Ariane Grande - Save your Tears.mp3",
  timeCategory: "f evening-late",
year:2020
},















{
    name: "Midnight Drif",
    artist: "Ariana Grande",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Ariana Grande - Midnight Drif (new).mp3",
  timeCategory: "f evening-late",
  year: 2026,
isNew: true,
    newJingle: "track2"
},


{
     name: "Night Fever",
    artist: "Beegees",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/Beegees Night fever.mp3",
    timeCategory: "f evening-late",
  quickFade: true,
volumeBoost: 0.90

},




{
    name: " About them time",
    artist: "Lizzo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Lizzo - About them time.mp3",
 timeCategory: "f evening-late"
},





 


















































{
  
    name: "Cloud 9",
    artist: "Jamiroquai",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunny-dancemusic03.netlify.app/Jamiroquai - Cloud 9.mp3",
     timeCategory: "f evening-late",
   year: 2017
},

















{
     name: " Is It Over Now ",
    artist: " Elderbrook ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
        path: "https://sunny-dancemusic03.netlify.app/Elderbrook - Is It Over Now.mp3",
       year: 2026,
      timeCategory: "f evening-late",
  isNew: true,

    newJingle: "track1"


},




















{
     name: " Anxiety ",
    artist: "Doechii ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Doechii - Anxiety.mp3",
    timeCategory: "f evening-late"
},







{
     name: "Call On Me",
    artist: "Eric Prydz",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Eric Prydz - Call On Me.mp3",
 timeCategory: "f evening-late",
year:2004
},



{
     name: " Alarmschijf",
    artist: "Sunny ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Calvin Harris -  Ocean1.mp3",
 timeCategory: "f evening-late"
},



{
     name: "Nirvana",
    artist: "Katy Perry ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Katy Perry - Nirvana.mp3",
    timeCategory: "f evening-late",
      year: 2024,
volumeBoost: 2.3
    
},


{
    name: "  Fineshyt",
    artist: "Amaarrae",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Amaarrae- Fineshyt.mp3",
  timeCategory: "f evening-late"
}, 



{
    name: "Darlin' Think About You",
    artist: "Delegation ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Darlin' Think About You.mp3",
  timeCategory: "f evening-late"
}, 



{
    name: "  Not Giving up on us (new)",
    artist: "Martin Garrix",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Martin Garrix - Not Giving up on us (new).mp3",
  timeCategory: "f evening-late",
  dateAdded: "2026-10-08",
    isNew: true,
    newJingle: "track2"
}, 



{
    name: " Borderline",
    artist: "Tove Lo ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Tove Lo - Borderline.mp3",
  timeCategory: "f evening-late"
}, 





{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 timeCategory: "f evening-late"
},










{
     name: " Beautiful People ",
    artist: "Sia & David Guetta ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic08.netlify.app/Sia David Guetta - Beautiful People.mp3",
 timeCategory: "f evening-late"
},











{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire05.mp3",
       timeCategory: "f evening-late"
},




{
     name: " We Connect  ",
    artist: "Snoop Dogg ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Snoop Dogg - We Connect (new).mp3",
    timeCategory: "f evening-late",
  volumeBoost: 0.25,
    year: 2026,
isNew: true,
    newJingle: "track2"
},


{
     name: " Missing  ",
    artist: "Everything But The Girl ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Everything But The Girl - Missing.mp3",
    timeCategory: "f evening-late",
  volumeBoost: 2.45,
  year:1994,
    newJingle: "track4",
  isNew: true

},




 {
     name: "  Echo ",
    artist: "The Chainsmokers ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://danceoldies10.netlify.app/The Chainsmokers - Echo (new).mp3",
 
 timeCategory: "f evening-late",
  year: 2026,
isNew: true,
    newJingle: "track1"
},







{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
 timeCategory: "f evening-late"
},




{
    name: " Something About You",
    artist: " Level 42",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies10.netlify.app/Level 42 - Something About You.mp3",
    timeCategory: "f evening-late",
volumeBoost: 1.5
},










{
    name: "Paradise",
    artist: "Medusa ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Medusa - Paradise.mp3",
   timeCategory: "f evening-late",
year: 2020
},















































{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio ☀️",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "muziek/discjockeys/Sapphire06.mp3",
       timeCategory: "f evening-late"
},













{
     name: "   Showtime  mix ",
    artist: "Gary s Gang  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Gary s Gang - Showtimemix.mp3",
           timeCategory: "f evening-late",
      volumeBoost: 2.0
},






{
     name: " I Like Ur Look    ",
    artist: "Kim Petras    ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Kim Petras  - I LIke Ur Look.mp3",
           timeCategory: "f evening-late",
  playcount: 0
},




















{
     name: " Rush",
    artist: "Troye Sivan  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Troye Sivan - Rush.mp3",
  timeCategory: "f evening-late"
},









































































{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/do not turnoff receiver.mp3",
  timeCategory: "f evening-late"
},



 





{
    name: " Is This The Future (1985)",
    artist: "Fatback ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://danceoldies08.netlify.app/Fatback - Is This the Future.mp3",
    timeCategory: "f evening-late",
         isNew: true,
    newJingle: "track3",
    jingleTiming: "delayed",
quickFade: true,
     volumeBoost: 2.5
 
},


















{
    name: " Nasty",
    artist: "Tinashe ",
    image: "https://i.ibb.co/nMW5jgc/jazzdivas.png",
    path: "https://dancemusic08.netlify.app/Tinashe - Nasty.mp3",
       timeCategory: "f evening-late",
    year: 2024
},





















 {

    name: "  Danger ",
    artist: "Olivia Dean ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Olivia Dean - Danger.mp3",
  timeCategory: "f evening-late"
},





{
    name: "    Case Of The Ex",
    artist: "Muya",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Muya - Case Of The Ex.mp3",
  timeCategory: "f evening-late"


}, 




{
    name: "    Put a little love on Me",
    artist: "Delegation",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Delegation - Put a little love on Me (12inch).mp3",
      isNew: true,
    micIntro: true,
micDelay: 7000,

newJingle: "track8",
    jingleTiming: "delayed",
timeCategory: "f evening-late"


}, 




{
    name: "    Youre The One For Me",
    artist: "D Train ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/D Train - Youre The One For Me(strictly.mp3",
  timeCategory: "f evening-late"


}, 


{
    name: "    Move",
    artist: "Adam Port",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Adam Port - Move.mp3",
  timeCategory: "f evening-late"


}, 






{
    name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️ ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/nos journaal 11.mp3",
   timeCategory: "f evening-late"
},

{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
 timeCategory: "f evening-late"
},



























{
    name: "Vibe",
    artist: "J Brown",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic04.netlify.app/J Brown - Vibe.mp3",
   timeCategory: "f evening-late",
  year: 2022
},




















 











{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
   timeCategory: "f evening-late"
},








{
    name: "  Don't Leave Me Lonely",
    artist: "Clean Bandit  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Clean Bandit - Don't Leave Me Lonely.mp3",

  timeCategory: "f evening-late"
}, 



{
    name: "  On An On",
    artist: "Armin Van Buuren ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Armin Van Buuren - On An On.mp3",
  timeCategory: "f evening-late"
}, 


{
    name: "   Vibe Like This",
    artist: "SG Lewis",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/SG Lewis - Vibe Like Thiss.mp3",
  timeCategory: "f evening-late",
    isNew: true,
    micIntro: true,
micDelay: 3000,
newJingle: "track7",
    jingleTiming: "delayed",
quickFade: true

}, 



{
    name: "    Something (2001)",
    artist: "Lasgo",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Lasgo - Something (2001).mp3",
    timeCategory: "f evening-late",
       isNew: true,
    micIntro: true,
micDelay: 2000,
newJingle: "track7",
    jingleTiming: "delayed",
year:2001

},

{
    name: "  Maniac",
    artist: "Sound of Legend ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydance25.netlify.app/Sound of Legend - Maniac.mp3",
  timeCategory: "f evening-late"
}, 



{
    name: "You & Me",
    artist: "Disclosure ",
     image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Disclosure - You & Me.mp3",
    timeCategory: "f evening-late"
},


{
    name: "  Mural ",
    artist: "Swae Lee  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Swae Lee - Mural (new).mp3",
   year: 2026,
timeCategory: "f afternoon"
},




{
    name: "  Blue Moon (new) ",
    artist: "Zara Larsson ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic06.netlify.app/Zara Larsson - Blue Moon (new).mp3",
    timeCategory: "f afternoon",
   year:2026,
    isNew: true,
    newJingle: "track1"


},



{
    name: "Rumours",
    artist: "Lizzo",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Lizzo - Rumours.mp3",
     timeCategory: "f evening-late",
  volumeBoost: 0.10
},





{
    name: "Pretty Girls",
    artist: "Will Smith",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Will Smith - Pretty Girls.mp3",
    volumeBoost: 0.45,
 timeCategory: "f evening-late"
},









{
    name: "Midnight Sun",
    artist: "Zara Larsson",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Zara Larsson - Midnight Sun.mp3",
    isLoud: true,          
    isNew: true,
    micIntro: true,
micDelay: 3000,
newJingle: "track8",
    jingleTiming: "delayed",
  loudnessValue: 0.80,
timeCategory: "f evening-late",
year: 2025
},










{
    name: " Sweat",
    artist: "  Melanie C ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Melanie C - Sweat.mp3",
       timeCategory: "f evening-late",
     isLoud: true,

loudnessValue: 0.80 

},



{
    name: " Diabla",
    artist: "  Izzy La Reina ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Izzy La Reina - Diabla.mp3",
        year: 2021,
timeCategory: "f evening-late"
},












{
    name: " Kiss It Better (2016)",
    artist: "Rihanna ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnylounge01.netlify.app/Rihanna - Kiss It Better (2016).mp3",
    year: 2016,
timeCategory: "f evening-late"

},







{
    name: "  Another Man (1984)",
    artist: "Barbara Mason",
   image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnyhotradio.com/muziek/oldies07/Barbara Mason - Another Man.mp3",
timeCategory: "f evening-late",
   quickFade: true,
   volumeBoost: 0.65,
       isNew: true,
    newJingle: "track5",
year: 1984
},






{
     name: "  Do It Again",
    artist: "Staple Singers ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Staple Singers - Do It Again.mp3",
        timeCategory: "f evening-late",
year: 1975
},









{
     name: " A Love Supreme",
    artist: "Will Downing ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Will Downing  - A Love Supreme.mp3",
        timeCategory: "f evening-late",
year: 1988
},




{
     name: " Ma Quale Idea (1981)",
    artist: "Pino D'Angiò ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemuziek01.netlify.app/Pino D'Angiò - Ma Quale Idea (1981).mp3",
        timeCategory: "f evening-late",
year: 1981,
volumeBoost: 1.0
},
















{
    name: " You Ain't The Only One",
    artist: "Mary J. Blige  ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://sunnydancemusic07.netlify.app/Mary J. Blige - You Ain't The Only One.mp3",
     timeCategory: "f evening-late",
year:2024,
quickFade: true,
isLoud: true,          
    loudnessValue: 0.65
},
















{
     name: "  In Love",
    artist: "Minellli & Inna",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Minellli & Inna - In Love.mp3",
    timeCategory: "f evening-late"

},


{
     name: "  Music Sounds Better With You",
    artist: "Stardust ",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "https://dancemusic09.netlify.app/Stardust - Music Sounds Better With You.mp3",
    timeCategory: "f evening-late",
  volumeBoost: 2.0,
quickFade: true,
    isNew: true,
    newJingle: "track8",
    jingleTiming: "delayed",
micIntro: true,
micDelay: 2000


},




{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/sunny dance jingle.mp3",
    timeCategory: "f evening-late"

},











{
     name: "Welcome!",
    artist: "Listen Live Sunny Danceradio☀️",
    image: "https://i.ibb.co/z6h40FW/saturday-night-fever-1977.png",
    path: "muziek/jingles/Sunny radio jingle3.mp3",
    timeCategory: "f evening-late"



},







];




function showNewJingleStatistics(tracks) {

    const stats = {};
    let grandTotalTracks = 0;
    let grandTotalJingles = 0;

    tracks.forEach(track => {

        const category = track.timeCategory || "Uncategorized";

        if (!stats[category]) {
            stats[category] = {
                totalTracks: 0,
                jingleTracks: 0,
                jingles: {}
            };
        }

        stats[category].totalTracks++;
        grandTotalTracks++;

        if (track.newJingle) {

            const jingle = track.newJingle;

            stats[category].jingleTracks++;

            stats[category].jingles[jingle] =
                (stats[category].jingles[jingle] || 0) + 1;

            grandTotalJingles++;
        }
    });

    console.log("🎙️ NEW JINGLE STATISTICS PER TIMECATEGORY");

    Object.entries(stats).forEach(([category, data]) => {

        console.group(`📻 ${category}`);

        console.table(
            Object.entries(data.jingles).map(([jingle, count]) => ({
                newJingle: jingle,
                Tracks: count
            }))
        );

        console.log("🎵 Total tracks:", data.totalTracks);
        console.log("🎙️ Tracks with newJingle:", data.jingleTracks);
        console.log(
            "🎶 Unique jingles:",
            Object.keys(data.jingles).length
        );

        console.groupEnd();
    });

    console.log("🔥 GRAND TOTALS");
    console.log("Total tracks:", grandTotalTracks);
    console.log("Tracks with newJingle:", grandTotalJingles);
}

showNewJingleStatistics(trackList);





const counts = {};

trackList.slice(0, 2).forEach(track => {
    const cat = (track.timeCategory || "").trim();
    counts[cat] = (counts[cat] || 0) + 1;
});

const priority = [
    "morning",
    "afternoon",
    "evening",
    "evening-late",
    "f afternoon",
    "f evening",
    "f evening-late",
    "eighties",
    "nineties",
    "seventies",
    "millintens",
"ballads",
"soulshow"
];

const ordered = {};

// Add preferred categories first
priority.forEach(cat => {
    if (counts[cat]) {
        ordered[cat] = counts[cat];
    }
});

// Add all remaining categories afterwards
Object.keys(counts).forEach(cat => {
    if (!priority.includes(cat)) {
        ordered[cat] = counts[cat];
    }
});

console.table(ordered);









// --- Purify ritual ---
trackList = trackList.map(purifyTrack);

console.log("Purified trackList:", trackList);


// ===== UNIQUE TRACKS =====
const uniqueTracks = [
    ...new Map(
        trackList.map(track => [
            `${track.artist?.trim().toLowerCase()}|${track.title?.trim().toLowerCase()}`,
            track
        ])
    ).values()
];

console.log(`Library tracks: ${trackList.length}`);
console.log(`Unique tracks: ${uniqueTracks.length}`);


// ===== TRACKS PER YEAR (UNIQUE) =====
const currentYear = new Date().getFullYear();
const yearCounts = {};

uniqueTracks.forEach(track => {
    const year = Number(track.year);

    if (year >= 1965 && year <= currentYear) {
        yearCounts[year] = (yearCounts[year] || 0) + 1;
    }
});

console.log("----- Unique Tracks Per Year -----");

for (let year = 1965; year <= currentYear; year++) {
    console.log(`${year}: ${yearCounts[year] || 0} tracks`);
}

console.log("----- End Year Report -----");


// ===== TRACKS PER DECADE (UNIQUE) =====
const decadeCounts = {};

uniqueTracks.forEach(track => {
    const year = Number(track.year);

    if (year) {
        const decade = Math.floor(year / 10) * 10;
        decadeCounts[decade] = (decadeCounts[decade] || 0) + 1;
    }
});

console.log("----- Unique Tracks Per Decade -----");

Object.entries(decadeCounts)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .forEach(([decade, count]) => {
        console.log(`${decade}s: ${count} tracks`);
    });

console.log(`Total unique tracks: ${uniqueTracks.length}`);

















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



























trackList.forEach(track => {
  track.forceFadeOut = false;  // Default value
  if (track.name && track.name.includes("Extended")) {
    track.forceFadeOut = true;  // Auto-tagged for fade
  }
});








trackList[2].forceFadeOut = true;
































trackList.forEach((track, i) => {
  console.log(`🎚️ Track ${i}: ${track.name} | Fade? ${track.forceFadeOut}`);
});

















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
    "love",
    "soulshow",
    "special-cast",
    "special-mix",
    "special",
     "mixinglondon",
     "ministry",
    "disco",
"acid",
    "divine",
"frankiebones",
"nouveau",
"annual",
  "preston",
"clubbers"
].includes(cat);
}




trackList.forEach((track, i) => {
  if (!track.name) {
    console.warn("Missing name at index", i, track);
  }
});







function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}



















function fadeOut(audioElement, duration = 3000) {
  const steps = 20;
  const interval = duration / steps;
  let currentStep = 0;

  console.log(`🕊️ Fade-out starting... target duration: ${duration}ms`);

  const fadeTimer = setInterval(() => {
    currentStep++;
    const newVolume = Math.max(0, audioElement.volume - 1 / steps);
    audioElement.volume = newVolume;

    console.log(`🔄 Step ${currentStep} | Volume: ${newVolume.toFixed(2)}`);

    if (currentStep >= steps || newVolume <= 0) {
      clearInterval(fadeTimer);
      audioElement.pause();
      audioElement.volume = 0;
      console.log("✅ Fade-out complete. Audio paused.");

      // 🪄 Track Handoff
      nextTrack();  // Automatically load & play the next track
    }
  }, interval);
}



function getTimeBasedVolume() {
  const hour = new Date().getHours();  // 0–23

  if (hour >= 6 && hour < 12) {
    return 0.6;  // Morning — softer wake-up vibes
  } else if (hour >= 12 && hour < 18) {
    return 0.8;  // Afternoon — balanced and bright
  } else if (hour >= 18 && hour < 24) {
    return 0.75;  // Evening — party mode or immersive listening
  } else {
    return 0.5;  // Night — low volume, chill zone
  }
}

const mb = document.getElementById('musicBadge');
if (mb) mb.remove();




// State
let currentTrackIndex = null;
let curr_track = null;



// URL helper
function cleanURL(url) {
  return url.replace(/ /g, "%20");
}

























const newTrackJingles = {

     track1: "muziek/jingles/New jingle.mp3",
    track2: "muziek/jingles/New trac.mp3",
    track3: "muziek/jingles/back in Time jingle.mp3",
    track4: "muziek/jingles/time classic.mp3",
    track5: "muziek/jingles/still love this song.mp3",
 track6: "muziek/jingles/microfoon never forget.mp3",
 track7: "muziek/jingles/Microfoon standaard.mp3",
 track8: "muziek/jingles/microfoon great tune.mp3",
 track9: "muziek/jingles/microfoon here we go.mp3"
};





let playedTracks = [];


// 📻 Live radio effect: only on the first track
let firstLiveTrack = true;



function loadTrack(index) {
  const track = scheduledMp3Files[index];

  if (!track) {
    console.error("❌ No track found at index", index);
    return;
  }

  // Reset watchdog state
  quickFadeTriggered = false;
  lowVolumeTimer = 0;

// ⭐ EXTENDED BOOST SYSTEM ⭐
const lower = track.path?.toLowerCase() || "";

const isNonMusic = [
    "dj",
    "voice",
    "jingle",
    "promo",
    "news",
    "intro",
    "discjockeys",
    "sunny ship",
    "Broadcast amsterdam2",
    "audio",
    "just for",
    "female dj1best",
"DJ Sapphire"
].some(k => lower.includes(k));

if (isNonMusic) {
    track.type = "voice";
}

// --- BOOST RULES ---
if (lower.includes("female dj1best")) {
    track.volumeBoost = 0.15;
} else if (lower.includes("female dj")) {
    track.volumeBoost = 0.2;
} else if (lower.includes("male dj")) {
    track.volumeBoost = 0.25;
} else if (lower.includes("jingle")) {
    track.volumeBoost = 0.2;
} else if (lower.includes("news")) {
    track.volumeBoost = 0.1;
} else if (lower.includes("intro")) {
    track.volumeBoost = 0.05;
} else {
    track.volumeBoost = 0;
}


  console.log("🎧 Loading track:", cleanURL(track.path));

// 📻 Stop previous track before creating another
if (curr_track) {
    curr_track.pause();
    curr_track.onended = null;
    curr_track.removeAttribute("src");
    curr_track.load();
}

// 🎵 Create the new audio
const audio = new Audio(cleanURL(track.path));

// 🔇 Restore remembered mute state
audio.muted = radioMuted;

curr_track = audio;
currentTrackIndex = index;







updateUI(track);
const base = Number(getTimeBasedVolume());
const boost = Number(track.volumeBoost || 0);
const loudness = Number(track.loudnessValue || 1);

const finalVolume = Math.max(
  0,
  Math.min(1, (base + boost) * loudness)
);
audio.volume = finalVolume;


  // -----------------------------
  // METADATA + FADE SCHEDULING
  // -----------------------------
  audio.addEventListener("loadedmetadata", () => {
    const duration = audio.duration;
    console.log("📀 Metadata loaded for:", track.name);
    console.log("🕰️ Duration:", duration, "seconds");

    let fadeTime = 0;
    let fadeStart = 0;

    if (track.quickFade) {
      fadeTime = track.fadeLength || 1500;
      const buffer = track.endBuffer || 0;
      fadeStart = (duration * 1000) - (fadeTime + buffer);

      console.log(`⚡ Quick fade: ${fadeTime / 1000}s, buffer ${buffer / 1000}s`);
    } else if (duration > 180) {
      fadeTime = 2000;
      fadeStart = (duration * 1000) - fadeTime;

      console.log("⏱️ Standard fade for track >3min");
    } else {
      console.log("🚫 No fade scheduled");
    }

  if (fadeStart > 0) {

    audio.addEventListener("playing", () => {

        const remainingFadeTime =
            fadeStart - (audio.currentTime * 1000);

        if (remainingFadeTime > 0) {

            console.log(
                `⏳ Fade scheduled in ${Math.round(remainingFadeTime / 1000)}s`
            );

            setTimeout(() => {
                if (curr_track === audio && !audio.paused) {
                    fadeOut(audio, fadeTime);
                }
            }, remainingFadeTime);
        }

    }, { once: true });
}
  });

  // -----------------------------
  





audio.addEventListener("play", () => {
  console.log("Audio play started");
});

audio.addEventListener("error", (e) => {
  console.log("Audio error:", audio.error);
});

audio.addEventListener("canplay", () => {
  console.log("Audio can play");
});










// FADE FUNCTION
  // -----------------------------
  function fadeOut(audio, duration, targetVolume = 0) {
    const startVolume = audio.volume;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

const fade = setInterval(() => {
  step++;
  const progress = step / steps;

  audio.volume = startVolume * (1 - progress);

  updateSpectrumVolume(); // 👈 add this

  if (step >= steps) {
    clearInterval(fade);
    audio.volume = 0;
   
 updateSpectrumVolume(); // 👈 add this

    audio.pause();
    nextTrack();
  }
}, stepTime);
  }

  // -----------------------------
  // AUTO‑QUICKFADE WATCHDOG
  // -----------------------------
  const watchdog = setInterval(() => {
    if (!audio.duration) return;

    const remaining = audio.duration - audio.currentTime;

    // Only check near the end of the track
    if (remaining < 8) {

      // If volume is low, increase timer
      if (audio.volume < lowVolumeThreshold) {
        lowVolumeTimer += 200; // interval step
      } else {
        lowVolumeTimer = 0; // reset if volume goes back up
      }


    }

    // Stop watchdog when track ends
    if (audio.ended || remaining <= 0) {
      clearInterval(watchdog);
    }

  }, 200);

  // -----------------------------
  // QUICKFADE FUNCTION
  // -----------------------------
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
        nextTrack(); // your existing handoff
      }
    }, stepTime);
  }

  // -----------------------------
  // UI UPDATES
  // -----------------------------
  track_name.innerHTML = emphasizeKeywords(track.name);
  track_artist.innerHTML = emphasizeKeywords(track.artist);

  playedTracks.push({
    name: track.name,
    artist: track.artist,
    path: track.path,
    timestamp: new Date()
  });

 

const withYear = scheduledMp3Files.filter(t => t.year).length;

console.log(
  `📅 ${withYear}/${scheduledMp3Files.length} tracks in playlist have year metadata`
);




 renderLiveLog(track);

  // -----------------------------
  // SEEK TIMER
  // -----------------------------
  clearInterval(updateTimer);
  updateTimer = setInterval(seekUpdate, 1000);

  // -----------------------------
  // NEXT TRACK
  // -----------------------------
  audio.addEventListener("ended", nextTrack);

  // -----------------------------
  // BACKGROUND COLOR
  // -----------------------------
  random_bg_color();

  // -----------------------------
  // TRACK EVENTS
  // -----------------------------
  attachTrackEvents(audio, index);

  // -----------------------------
  // PLAYLIST HIGHLIGHT
  // -----------------------------
  audio.addEventListener("canplay", () => {
    const items = document.querySelectorAll("ul li");
    if (!items.length) return;

    items.forEach(li => li.classList.remove("blinking"));
    if (items[index]) items[index].classList.add("blinking");
  });

  // -----------------------------
  // DYNAMIC VOLUME BALANCING
  // -----------------------------
  audio.addEventListener("canplaythrough", () => {
    console.log("🔊 Applying dynamic volume adjustment...");
    adjustVolumeDynamically(audio);
  });

  // -----------------------------
  // LOAD + RETURN
  // -----------------------------
  audio.load();
  return audio;
}







function updateUI(track) {
  const slider = document.querySelector(".slider_container");
  if (!slider) return;

  if (track.type === "voice") {
    slider.style.display = "none";   // hide slider for DJ
  } else {
    slider.style.display = "flex";   // show slider for music
  }
}





function random_bg_color() {
const palette = [
  "#0ea5e9", // bright blue
  "#06b6d4", // cyan
  "#14b8a6", // teal
  "#3b82f6", // electric blue
  "#6366f1", // indigo
  "#8b5cf6", // violet
  "#22c55e", // green
  "#10b981", // emerald
  "#38bdf8", // light blue
  "#a855f7"  // purple
];

  const color = palette[Math.floor(Math.random() * palette.length)];
  document.body.style.background = color;
}

 
// Function to reset all values to their default
function resetValues() {
  curr_time.textContent = "00:00";
  total_duration.textContent = "00:00";
  seek_slider.value = 0;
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


    tuesday: {
   "morning": "images/sunnyradioca.png",
  "afternoon": "images/sunnyradioca.png",
  "evening": "images/latest Dance hits2.jpg",
  "evening-late": "images/latest Dance hits2.jpg",
       "nineties":"images/nineties.jpg",
 "seventies": "images/seventies.webp",
       "annual": "images/Ministry-of-Sound-Logo.jpg",
 "clubbers":  "images/Clubbers(2006).jpg",
 "soulshow":      "images/soulshow.jpg",
      "frankiebones": "images/frankie-bones_1024.avif",
   "millintens" :  "images/millintens2.jpg",
"ballads": "images/ballads.png",
  "eighties": "images/80 s show.jpg"

},

wednesday: {
   "morning": "images/sunnyradioca.png",
  "afternoon": "images/latest Dance hits2.jpg",
  "evening": "images/latest Dance hits2.jpg",
  "evening-late": "images/sunnyradioca.png",
       "nineties":"images/nineties.jpg",
 "f-evening-late": "images/latest Dance hits2.jpg",

"seventies": "images/seventies.webp",
       "annual": "images/Ministry-of-Sound-Logo.jpg",
 "clubbers":  "images/Clubbers(2006).jpg",
 "soulshow":      "images/soulshow.jpg",
      "frankiebones": "images/frankie-bones_1024.avif",
   "millintens" :  "images/millintens2.jpg",
"ballads": "images/ballads.png",
  "eighties": "images/80 s show.jpg"
},


    thursday: {
  "morning": "images/sunnyradioca.png",
  "afternoon": "images/latest Dance hits2.jpg",
  "evening": "images/latest Dance hits2.jpg",
  "evening-late": "images/sunnyradioca.png",
   "f-afternoon": "images/latest Dance hits2.jpg",
      "f-evening": "images/Lola Young.avif",
      "f-evening-late": "images/latest Dance hits2.jpg",
       "nineties":"images/nineties.jpg",
 "seventies": "images/seventies.webp",
       "annual": "images/Ministry-of-Sound-Logo.jpg",
 "clubbers":  "images/Clubbers(2006).jpg",
 "soulshow":      "images/soulshow.jpg",
      "frankiebones": "images/frankie-bones_1024.avif",
   "millintens" :  "images/millintens2.jpg",
"ballads": "images/ballads.png",
  "eighties": "images/80 s show.jpg"

},

    friday: {
  "morning": "images/sunnyradioca.png",
  "afternoon": "images/latest Dance hits2.jpg",
  "evening": "images/latest Dance hits2.jpg",
  "evening-late": "images/sunnyradioca.png",
   "f-afternoon": "images/latest Dance hits2.jpg",
      "f-evening": "images/Lola Young.avif",
      "f-evening-late": "images/latest Dance hits2.jpg",
       "nineties":"images/nineties.jpg",
 "seventies": "images/seventies.webp",
       "annual": "images/Ministry-of-Sound-Logo.jpg",
 "clubbers":  "images/Clubbers(2006).jpg",
 "soulshow":      "images/soulshow.jpg",
      "frankiebones": "images/frankie-bones_1024.avif",
   "millintens" :  "images/millintens2.jpg",
"ballads": "images/ballads.png",
 "nouveau":"images/nouveau disco.jpg",
 "eighties": "images/80 s show.jpg"
},

    saturday: {
  "morning": "images/sunnyradioca.png",
  "afternoon": "images/latest Dance hits2.jpg",
  "evening": "images/latest Dance hits2.jpg",
  "evening-late": "images/sunnyradioca.png",
   "f-afternoon": "images/latest Dance hits2.jpg",
      "f-evening": "images/Lola Young.avif",
      "f-evening-late": "images/latest Dance hits2.jpg",
       "nineties":"images/nineties.jpg",
 "seventies": "images/seventies.webp",
       "annual": "images/Ministry-of-Sound-Logo.jpg",
 "clubbers":  "images/Clubbers(2006).jpg",
 "soulshow":      "images/soulshow.jpg",
      "frankiebones": "images/frankie-bones_1024.avif",
   "millintens" :  "images/millintens2.jpg",
"ballads": "images/ballads.png",
  "eighties": "images/80 s show.jpg",
"preston": "images/Jenny Preston.jpg",
"nouveau":"images/nouveau disco.jpg"

},

    sunday: {
  "morning": "images/sunnyradioca.png",
  "afternoon": "images/latest Dance hits2.jpg",
  "evening": "images/latest Dance hits2.jpg",
  "evening-late": "images/sunnyradioca.png",
      "f-afternoon": "images/latest Dance hits2.jpg",
      "f-evening": "images/Lola Young.avif",
      "f-evening-late": "images/latest Dance hits2.jpg",
       "nineties":"images/nineties.jpg",
 "seventies": "images/seventies.webp",
       "annual": "images/Ministry-of-Sound-Logo.jpg",
 "clubbers":  "images/Clubbers(2006).jpg",
 "soulshow":      "images/soulshow.jpg",
      "frankiebones": "images/frankie-bones_1024.avif",
   "millintens" :  "images/millintens2.jpg",
"ballads": "images/ballads.png",
  "eighties": "images/80 s show.jpg",
"nouveau":"images/nouveau disco.jpg"
}
  };

  // Try to find today's show image
  const todayShows = weeklyShows[today] || {};
 todayShows[key]
console.log("today =", today);
console.log("key =", key);
console.log("todayShows[key] =", todayShows[key]);
 const showImage = todayShows[key];
console.log("showImage =", showImage);
  if (showImage) {
    img.src = showImage;
    img.alt = `${today} ${key}`;
    console.log("📻 Weekly show image applied:", showImage);
    return;
  }

  // Fallback if no match
  console.warn("⚠ No weekly image for:", today, key, "→ using default");
  img.src = "images/Sunny playlist2.png";
  img.alt = "Default Show Image";
}






function formatTrackLabel(track) {
  if (track.name) return track.name;
  if (track.path) return track.path.split("/").pop().replace(".mp3", "");
  return "Unknown track";
}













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




















// 📻 PLAY TRACK WITH LIVE RADIO START
function playTrack() {

    if (!curr_track) {
        console.error("Error: curr_track is undefined!");
        return;
    }

    const audio = curr_track;

    // ⭐ ONLY THE FIRST TRACK ⭐
    if (firstLiveTrack) {

        firstLiveTrack = false;

        const startLiveBroadcast = () => {

            if (curr_track !== audio) return;

            if (
                !Number.isFinite(audio.duration) ||
                audio.duration <= 0
            ) {
                return;
            }

            // Random position between 35% and 60%
            const percentage =
                0.35 + Math.random() * 0.25;

            const startPosition =
                audio.duration * percentage;

            console.log(
                "📻 LIVE RADIO! Joining at:",
                Math.round(startPosition),
                "seconds"
            );

            try {
                audio.currentTime = startPosition;
            } catch (error) {
                console.error("Live seek error:", error);
            }
        };

        // Start playback immediately
        audio.play().catch(error => {
            console.error("Playback blocked:", error);
            isPlaying = false;
        });

        // Seek when metadata is available
        if (audio.readyState >= 1) {
            startLiveBroadcast();
        } else {
            audio.addEventListener(
                "loadedmetadata",
                startLiveBroadcast,
                { once: true }
            );
        }

    } else {

        // 🎶 All following tracks play normally
        audio.play().catch(error => {
            console.error("Playback blocked:", error);
            isPlaying = false;
        });
    }

    isPlaying = true;

    // Existing UI logic
    showNextTracks();
}












function emphasizeKeywords(text) {
  return text.replace(/(classic|maxi|12inch|\(new\)|\(live\)|\b\d{4}\b)/gi, function(match) {
    const lower = match.toLowerCase();

    if (lower === '(new)') {
      return `
        <span class="new-tag">
          <span class="new-text">NEW</span>
        </span>
      `;
    }

    if (lower === '(live)') {
      return `
        <span class="live-tag">
          <span class="live-text">Live</span>
        </span>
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
















function attachTrackEvents(curr_track, index) {
  curr_track.addEventListener("play", () => {
    track_index = index; // 🔹 update the global track_index
     // 🔹 re-run highlight + vinyl logic

    const currentLi = document.querySelectorAll("#track-list-container li")[index];
    if (currentLi) {
      const durationSpan = currentLi.querySelector(".track-duration");
      const countdownSpan = currentLi.querySelector(".countdown");
      if (durationSpan) durationSpan.style.display = "none";
      if (countdownSpan) countdownSpan.style.display = "inline";
    }
  });

  curr_track.addEventListener("ended", () => {
    const currentLi = document.querySelectorAll("#track-list-container li")[index];
    if (currentLi) {
      const durationSpan = currentLi.querySelector(".track-duration");
      const countdownSpan = currentLi.querySelector(".countdown");
      if (durationSpan) durationSpan.style.display = "inline";
      if (countdownSpan) countdownSpan.style.display = "none";
    }
  });
}





const micVoices = [
    "muziek/jingles/still love this song.mp3",
    "muziek/jingles/microfoon never forget.mp3",
    "muziek/jingles/Microfoon standaard.mp3",
    "muziek/jingles/microfoon great tune.mp3",
    "muziek/jingles/microfoon here we go.mp3"
];



let activeNewTrackJingle = null;
let newTrackJingleRequest = 0;
 let newTrackJingleTimer = null;


function playNewTrackJingle() {

    const request = ++newTrackJingleRequest;
    const track = scheduledMp3Files[track_index];

    // ========================================
    // CANCEL PREVIOUS ANNOUNCEMENT
    // ========================================

    clearTimeout(newTrackJingleTimer);
    newTrackJingleTimer = null;

    if (activeNewTrackJingle) {
        activeNewTrackJingle.pause();
        activeNewTrackJingle = null;
    }

    hideMicOnAir();
    restoreMusic("djVoice");

    if (!track) {
        playTrack();
        return;
    }

    // ========================================
    // CHOOSE ONE ANNOUNCEMENT
    // ========================================

    const hasMicIntro = Boolean(track.micIntro);

    const hasNewJingle = Boolean(
        track.isNew &&
        track.newJingle &&
        newTrackJingles[track.newJingle]
    );

    const availableMicVoices =
        typeof micVoices !== "undefined" &&
        Array.isArray(micVoices)
            ? micVoices.filter(Boolean)
            : [];

    let announcementUrl = null;
    let isMic = false;

    if (hasMicIntro && availableMicVoices.length) {

        // Select ONE random microphone recording
        announcementUrl = availableMicVoices[
            Math.floor(Math.random() * availableMicVoices.length)
        ];

        isMic = true;

    } else if (hasNewJingle) {

        // Fall back to the original newJingle
        announcementUrl = newTrackJingles[track.newJingle];
    }

    if (!announcementUrl) {
        playTrack();
        return;
    }

    const timing = track.jingleTiming || "before";

    const allowDucking = isMic || [
        "track7",
        "track8",
        "track9"
    ].includes(track.newJingle);

    console.log(
        "🎙️ SELECTED ANNOUNCEMENT:",
        announcementUrl,
        "Type:", isMic ? "MIC" : "NEW JINGLE",
        "Timing:", timing
    );

    // ========================================
    // CREATE ANNOUNCEMENT AUDIO
    // ========================================

    const voice = new Audio(announcementUrl);

    activeNewTrackJingle = voice;
    voice.muted = radioMuted;

    let finished = false;

    function finishAnnouncement() {

        if (finished) return;
        finished = true;

        if (request !== newTrackJingleRequest) return;

        if (isMic) {
            hideMicOnAir();
        }

        restoreMusic("djVoice");

        if (activeNewTrackJingle === voice) {
            activeNewTrackJingle = null;
        }

        // Before-jingle: start music afterward
        if (timing !== "delayed") {
            playTrack();
        }
    }

    // ========================================
    // PLAYBACK EVENTS
    // ========================================

    voice.addEventListener("playing", () => {

        if (
            request !== newTrackJingleRequest ||
            activeNewTrackJingle !== voice
        ) return;

        if (isMic) {
            showMicOnAir();
        }

        if (
            allowDucking &&
            timing === "delayed" &&
            curr_track &&
            !curr_track.paused
        ) {
            duckMusic("jingle", "djVoice");
        }
    });

    voice.addEventListener("ended", finishAnnouncement, {
        once: true
    });

    voice.addEventListener("error", finishAnnouncement, {
        once: true
    });

    function startAnnouncement() {

        if (request !== newTrackJingleRequest) return;

        voice.play().catch(error => {
            console.error("🎙️ Announcement failed:", error);
            finishAnnouncement();
        });
    }

    // ========================================
    // DELAYED ANNOUNCEMENT
    // ========================================

    if (timing === "delayed") {

        playTrack();

        const delay = isMic
            ? Math.max(0, Number(track.micDelay) || 0)
            : 3000;

        newTrackJingleTimer = setTimeout(() => {

            if (request !== newTrackJingleRequest) return;
            if (!curr_track || curr_track.paused) return;

            startAnnouncement();

        }, delay);

        return;
    }

    // ========================================
    // BEFORE ANNOUNCEMENT
    // ========================================

    startAnnouncement();
}





function nextTrack() {

    console.log(
        "🎵 NEXT TRACK",
        track_index,
        Date.now()
    );

    track_index =
        (track_index + 1) % scheduledMp3Files.length;

    loadTrack(track_index);

    // 🔇 Preserve mute between tracks
    curr_track.muted = radioMuted;

    // 🎙️ Handle selected jingle timing
    playNewTrackJingle();

    updateSpectrumVolume();
}













function seekTo() {
  seekto = curr_track.duration * (seek_slider.value / 100);
  curr_track.currentTime = seekto;
}




let radioMuted = false;
function setVolume() {
    const volume = Number(volume_slider.value);

    // Remember mute status
    radioMuted = (volume === 0);

    // Set volume
    curr_track.volume = volume / 100;

    // Apply remembered mute status
    curr_track.muted = radioMuted;

    document.getElementById("volume-value").textContent =
        "vol" + volume + "%";

    document.getElementById("muteBtn").textContent =
        radioMuted ? "🔇" : "🔊";

    updateSpectrumVolume();
}

function updateSpectrumVolume() {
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
































function myFunction1() {
  const links = document.getElementById("myLinks");
  const icon = document.querySelector(".icon span");

  const isOpen = links.style.display === "block";

  // Close
  if (isOpen) {
    links.style.display = "none";
    icon.style.opacity = "0";

    setTimeout(() => {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
      icon.style.opacity = "1";
    }, 150); // micro-pause
  }

  // Open
  else {
    links.style.display = "block";
    icon.style.opacity = "0";

    setTimeout(() => {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
      icon.style.opacity = "1";
    }, 150); // micro-pause
  }
}



 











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
"audio",
"broadcast amsterdam2",
"dj sapphire"
];





















// 🔧 Helper: remove ALL ( ... ) blocks
function stripAllParentheses(text) {
  if (!text) return "";
  return text.replace(/\([^)]*\)/g, "").trim();
}








function renderLiveLog(currentTrack) {

  // --- BADGE REMOVED COMPLETELY ---
  const formatBadge = () => "";

  // --- MOOD TAGS ---
  const formatMood = (track) => {
    if (!track.mood) return "";load
    return `<span class="mood mood-${track.mood}">${track.mood}</span>`;
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // --- FILTERING RULES ---
  const excludedTypes = ["classic", "new", "12inch", "maxi"];

  const badPaths = [
    "jingle",
    "discjockeys",
    "sunny ship",
    "audio",
    "news",
    "intro",
   "reklame",
"dj sapphire"
];

  // --- CURRENT TRACK PATH ---
  const path = (currentTrack.path || "").toLowerCase();

 
const hideCurrentTrack =
  badPaths.some(b => path.includes(b));

const nowLabel = document.getElementById("now");

if (nowLabel) {
  nowLabel.innerHTML = hideCurrentTrack
    ? "<span style='color:#D61F26;letter-spacing:4px;text-transform:uppercase;font-weight:600;'>ON AIR</span>"
    : "<span style='color:#D61F26;letter-spacing:4px;text-transform:uppercase;font-weight:600;'>CURRENT TRACK</span>";
}



 // --- SHOW RECORD ONLY FOR JINGLES / NEWS / INTROS ---
  const isJingle = badPaths.some(b => path.includes(b));

  const record = document.getElementById("record");

  if (record) {
    record.style.display = isJingle ? "block" : "none";
  }

  // --- HISTORY ---
  const history = playedTracks
    .slice(0, -1)
    .filter(track => {
      const path = (track.path || "").toLowerCase();

      return (
        !badPaths.some(bad => path.includes(bad)) &&
        !excludedTypes.includes(track.type)
      );
    })
    .reverse()
    .slice(0, 440);

  // --- SHOW VINYL ICON IN NOW PLAYING? ---
  const showVinyl =
    path &&
    !badPaths.some(b => path.includes(b));

  // --- NOW PLAYING ---
  const nowPlayingHTML = `
    <span style="
      color:#FFC857;
      text-shadow:
        0 0 6px rgba(255,200,87,.35),
        0 0 12px rgba(255,200,87,.15);
    ">
      ${emphasizeKeywords(currentTrack.name)}
    </span>

    <span style="color:#D61F26;">
      by
    </span>

    <span style="color:#FFD56A;">
      ${emphasizeKeywords(currentTrack.artist)}
    </span>

    ${formatBadge(currentTrack)}
    ${formatMood(currentTrack)}

    <br>

    ${showVinyl ? `<span id="vinyl-icon"></span>` : ""}
  `;

  document.getElementById("now-playing-log").innerHTML = nowPlayingHTML;

  // --- PLAYED BEFORE ---
  const historyHTML =
    history.length > 0
      ? `
        <br>

        <strong style="color:#B71C1C; font-style:italic;">
        📻 PLAYED TRACKS
        </strong>

        <br><br>

        ${history
          .map((t, index) => `
<div class="history-item">

  <span class="history-time">
    ${formatTime(t.timestamp)}
  </span>

  <span class="history-number">
    ${index + 1}
  </span>

  <span class="history-title">
    ${emphasizeKeywords(stripAllParentheses(t.name))}
  </span>

  <span class="history-by">by</span>

  <span class="history-artist">
    ${emphasizeKeywords(stripAllParentheses(t.artist))}
  </span>

  ${formatMood(t)}

</div>
          `)
          .join("")}
      `
      : "";

  document.getElementById("played-before-log").innerHTML = historyHTML;
}


function countUniqueTracks(list) {
  return new Set(list.map(t => t.path)).size;
}

const trackAmount = countUniqueTracks(trackList);

console.log("Unique tracks:", trackAmount);

// =====================================================
// SHARED FILTER
// =====================================================

function isExcludedTrack(track) {
    const path = (track.path || "").toLowerCase();

    const excludedTypes = [
        "classic",
        "new",
        "12inch",
        "maxi"
    ];

    return (
        path.includes("jingle") ||
        path.includes("jingles") ||
        path.includes("discjockeys") ||
        path.includes("disc-jockeys") ||
        path.includes("sunny ship") ||
        path.includes("audio") ||
        path.includes("news") ||
        path.includes("intro") ||
        path.includes("soulshow tussen") ||
        path.includes("soulshow intro") ||
        path.includes("soulshow intro2") ||
        path.includes("soulshow tune01") ||
        path.includes("reklame") ||
        path.includes("broadcast amsterdam2") ||
        excludedTypes.includes(track.type)
    );
}

// =====================================================
// UPCOMING TRACKS
// =====================================================

function showNextTracks() {

    let html = "";

    scheduledMp3Files
        .slice(track_index + 1)
        .filter(track => {
            if (!track.path) {
                console.error("Missing path:", track);
                return false;
            }

            return !isExcludedTrack(track);
        })
        .slice(0, 5)
        .forEach((track, i) => {
            html += `
                <div>
                    ${i + 1}. ${track.artist} - ${track.name}
                </div>
            `;
        });

    const container = document.getElementById("upcomingTracks");

    container.innerHTML = html;

    // detective test
    container.style.display = "none";
}

let upcomingVisible = false;

function toggleUpcomingTracks() {

    const container = document.getElementById("upcomingTracks");

    upcomingVisible = !upcomingVisible;

    container.style.display =
        upcomingVisible
            ? "block"
            : "none";
}

document.getElementById("volume-value").textContent =
    "vol " + volume_slider.value + "%";

let previousVolume = 99;

function toggleMute() {

    // Toggle remembered mute state
    radioMuted = !radioMuted;

    if (radioMuted) {

        // Remember previous volume
        previousVolume = Number(volume_slider.value) || previousVolume;

        // Mute current track
        curr_track.muted = true;
        volume_slider.value = 0;

        document.getElementById("volume-value").textContent =
            "vol 0%";

        document.getElementById("muteBtn").textContent =
            "🔇";

    } else {

        // Restore previous volume
        volume_slider.value = previousVolume;

        curr_track.muted = false;
        curr_track.volume = previousVolume / 100;she

        document.getElementById("volume-value").textContent =
            "vol " + previousVolume + "%";

        document.getElementById("muteBtn").textContent =
            "🔊";cl
    }

    updateSpectrumVolume();
}




function showMicOnAir() {
    document.getElementById("micOnAir")?.classList.add("active");
}

function hideMicOnAir() {
    document.getElementById("micOnAir")?.classList.remove("active");
}

function checkNewTracksExpiry() {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    console.log("🎶 SUNNY RADIO - NEW TRACKS CHECK 🎶");

    trackList.forEach(track => {

        if (!track.dateAdded) return;

        const parts = track.dateAdded.split("-").map(Number);

        if (parts.length !== 3) return;

        const [year, month, day] = parts;

        const added = new Date(year, month - 1, day);

        if (
            added.getFullYear() !== year ||
            added.getMonth() !== month - 1 ||
            added.getDate() !== day
        ) {
            console.warn("Invalid date:", track.dateAdded);
            return;
        }

        const expiry = new Date(added);

        // Exactly 6 calendar months after dateAdded
        expiry.setMonth(expiry.getMonth() + 6);

        const daysLeft = Math.ceil(
            (expiry - today) / (1000 * 60 * 60 * 24)
        );

        const title = track.title || track.name || "Unknown track";

        if (daysLeft <= 0) {

            console.log(
                `🔴 EXPIRED: ${title} | Expired: ${expiry.toLocaleDateString("nl-NL")}`
            );

        } else {

            console.log(
                `🟢 NEW: ${title} | ${daysLeft} days left | Remove: ${expiry.toLocaleDateString("nl-NL")}`
            );

        }

    });

}



checkNewTracksExpiry();
