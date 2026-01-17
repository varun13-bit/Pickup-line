let pickupLines = [
  "You changed my mood instantly 😌",
  "Are you a vibe? Because I feel it 🔥",
  "I wasn’t looking, now I’m interested 😏",
  "You make silence comfortable",
  "This feels like a good start",
   "You have a way of changing the mood without saying a word 😌",
"I wasn’t expecting this energy today, but I like it",
"You don’t try too hard, and that’s what makes it work",
"Are you always this calm, or is it just my effect?",
"You walked in and something shifted ✨",
"I didn’t plan on smiling like this today",
"You feel like a good interruption",
"You don’t demand attention, you attract it",
"I’m not distracted, I’m interested 😏",
"You look like someone worth listening to",

"You stole my hoodie… can I steal your heart? 😏",
"Are you a magician? Because whenever you’re around, everyone else disappears ✨",
"Do you have a map? I just got lost in your eyes 👀",
"Are you French? Because *Eiffel* for you 😍",
"Are you sugar? Because you’re making me sweet on you 🍬",
"Do you like bad boys/girls? Because I’m ready to misbehave 😈",
"If you were a vegetable, you’d be a cutecumber 🥒",
"Are you WiFi? Because I’m really feeling a connection 😏",
"Do you have a name or can I call you mine? ❤️",
"If you were words on a page, you’d be fine print 😏",

"Are you an angel? Because heaven is missing one 👼",
"Are you a parking ticket? Because you’ve got ‘FINE’ written all over you 🅿️",
"If beauty were a crime, you’d be guilty as charged 😏",
"Do you like raisins? How about a date? 😉",
"Are you a loan? Because you have my interest 💰",
"Is your dad a boxer? Because you’re a knockout 🥊",
"Do you like Star Wars? Because Yoda one for me 🌌",
"Are you a camera? Because every time I look at you, I smile 📸",
"Are you a snowstorm? Because you just made my heart freeze ❄️",
"Are you made of copper and tellurium? Because you’re Cu-Te 😉",

"Is your name Google? Because you have everything I’m searching for 🔍",
"Are you a cupcake? Because you’re sweet and I want more 🧁",
"Do you have a sunburn or are you always this hot? 🔥",
"Are you a time traveler? Because I see you in my future ⏳",
"Do you like cheese? Because you’re looking *grate* 🧀",
"If I were a cat, I’d spend all 9 lives with you 🐱",
"Are you a hurricane? Because you blew me away 🌪️",
"Do you play soccer? Because you’re a keeper ⚽",
"Are you a magician? Because every time I look at you, everyone else disappears ✨",
"Are you a campfire? Because you’re hot and I want s’more 🔥",

"Do you like Pokémon? Because I choose you! ⚡",
"Are you a Wi-Fi signal? Because I feel a strong connection 📶",
"If kisses were snowflakes, I’d send you a blizzard ❄️",
"Are you a donut? Because I donut want anyone else 🍩",
"Do you like puzzles? Because you complete me 🧩",
"Are you a pizza? Because I’m feeling cheesy with you 🍕",
"Are you a keyboard? Because you’re just my type ⌨️",
"Are you Netflix? Because I could binge you all day 📺",
"Do you have a pencil? Because I want to erase your past and write our future ✏️",
"Are you a battery? Because you give me energy 🔋",

"You must be tired… because you’ve been running through my mind all day 😏",
"Are you a flashlight? Because you light up my world 💡",
"Are you a lock? Because I think you hold the key to my heart 🔑",
"Do you like coffee? Because I like you a latte ☕",
"Are you a rainbow? Because you brighten my day 🌈",
"Are you a superhero? Because you just saved my day 🦸‍♀️",
"Do you have a Band-Aid? Because I just scraped my knee falling for you 🩹",
"Are you a cookie? Because I’m feeling crumby without you 🍪",
"Are you a magician? Because you made me forget my lines 😏",
"Do you like tacos? Because I want to taco ‘bout us 🌮",

"Are you hot chocolate? Because you warm my heart ☕",
"Are you a cupcake? Because you’re sweet enough to eat 🧁",
"Do you like bacon? Because you make my heart sizzle 🥓",
"Are you an astronaut? Because your beauty is out of this world 🌌",
"Do you like math? Because you’re adding happiness to my life ➕",
"If you were a fruit, you’d be a fine-apple 🍍",
"Are you a diamond? Because you shine bright 💎",
"Are you a firework? Because you light up my night 🎆",
"Do you like tea? Because you’re *tea*-rrific 🍵",
"Are you a star? Because your beauty lights up the sky ✨",

"You must be a magician, because every time I look at you, everyone else disappears ✨",
"Are you lightning? Because you just struck my heart ⚡",
"Are you hot sauce? Because you spice up my life 🌶️",
"Do you like sushi? Because we were *soy* meant to be 🍣",
"Are you a treasure? Because I just found you 🏴‍☠️",
"Do you like ice cream? Because I’m melting for you 🍦",
"Are you candy? Because you’re sweet and addictive 🍭",
"Do you like balloons? Because you lift me up 🎈",
"Are you a smoothie? Because you blend perfectly into my life 🥤",
"Do you like chocolate? Because you’re irresistible 🍫",

"Are you a secret agent? Because you’ve got me on a mission 😎",
"Are you a ninja? Because you sneaked into my heart 🥷",
"Do you like games? Because I’m ready to play for your heart 🎮",
"Are you a pirate? Because I’m digging your treasure 🏴‍☠️",
"Are you a mermaid? Because I’m hooked 🧜‍♀️",
"Do you like donuts? Because I’m sweet on you 🍩",
"Are you a chef? Because you just spiced up my life 🍲",
"Do you like memes? Because you’re LOL-level cute 😂",
"Are you a pillow? Because I want to lay with you 😏",
"Do you like flowers? Because you’re blooming amazing 🌸",

"Are you a rainbow? Because you color my world 🌈",
"Are you a candle? Because you light up my dark 🔥",
"Do you like Netflix? Because I could watch you all day 📺",
"Are you a sunset? Because you’re breathtaking 🌅",
"Do you like music? Because you strike the right chord 🎵",
"Are you a magician? Because you made me forget my pickup lines 😏",
"Are you a superhero? Because you just rescued my day 🦸‍♂️",
"Do you like adventures? Because I want to explore us 🌍",
"Are you a treasure map? Because I just found my X 🏴‍☠️",
"Are you a star? Because I can’t stop staring ✨",

"You’re like a dictionary, you add meaning to my life 📖",
"Are you a galaxy? Because I’m lost in your universe 🌌",
"Are you a rocket? Because you’re taking me to the moon 🚀",
"Do you like pizza? Because you’ve got a pizza my heart 🍕",
"Are you a cupcake? Because you make life sweeter 🧁",
"Are you magic? Because you just enchanted me ✨",
"Do you like adventure? Because I’m ready to explore you 🌍",
"Are you a storm? Because my heart is racing 🌩️",
"Are you fireworks? Because you light up my night 🎆",
"Do you like tacos? Because we’d make a great combo 🌮",

"Are you a secret? Because I want to know everything about you 🤫",
"Are you a flame? Because you’re setting my heart on fire 🔥",
"Do you like chocolate? Because I’m sweet on you 🍫",
"Are you a kitten? Because I’m paws-itively in love 🐱",
"Are you an angel? Because you’ve got heaven vibes 👼",
"Do you like coffee? Because I like you a latte ☕",
"Are you a beach? Because I’m shore I like you 🏖️",
"Are you a diamond? Because you shine bright 💎",
"Do you like tacos? Because you complete me 🌮",
"Are you a cupcake? Because I’m falling for you 🧁",


"I don’t rush things, but this caught my attention",
"You have a quiet confidence that’s hard to ignore",
"I didn’t expect this vibe, but here we are",
"You make everything feel less complicated",
"You don’t need approval, and that’s attractive",
"I like how natural this feels",
"You seem comfortable being yourself, that’s rare",
"I wasn’t curious until now 😌",
"You feel like a good decision",
"I don’t know why, but I trust this energy",

"You don’t stand out on purpose, yet you do",
"I didn’t lose focus, I found interest",
"You make silence feel easy",
"You look like someone people remember",
"I wasn’t planning on staying, but now I am",
"You have main character energy",
"You don’t speak loud, but you say enough",
"I like the pace you move at",
"You make things feel unforced",
"You feel like a fresh start",

"I didn’t expect this level of calm",
"You don’t try to impress, and it shows",
"You bring a good kind of distraction",
"You make eye contact feel intentional",
"I wasn’t prepared for this vibe 😏",
"You look like someone who knows their worth",
"You make moments feel bigger",
"I don’t usually notice details, but here we are",
"You feel familiar in a good way",
"You don’t rush, and I respect that",

"I didn’t expect today to get interesting",
"You have an energy that pulls people in",
"You don’t chase attention, it follows you",
"I like how comfortable you seem",
"You make things feel lighter",
"I didn’t plan on liking this moment",
"You bring balance without trying",
"You look like a good conversation",
"You make being present easy",
"You feel like something I shouldn’t ignore",

"I wasn’t expecting this connection",
"You don’t overdo it, and that’s the charm",
"You have a calm confidence that works",
"I like how grounded you feel",
"You don’t seek validation, and it shows",
"You make ordinary moments better",
"I wasn’t looking, now I’m noticing",
"You feel like a pause I needed",
"You don’t try to stand out, yet you do",
"You look like someone who means what they say",

"I didn’t expect this level of interest",
"You bring good energy without effort",
"You make quiet moments comfortable",
"You don’t rush connections, and that’s attractive",
"You feel like a good surprise",
"I wasn’t prepared for this smile",
"You make things feel natural",
"You don’t try to be cool, you just are",
"You give off safe but exciting vibes",
"You feel like a story worth hearing",

"I didn’t plan this curiosity",
"You have an energy that stays",
"You don’t talk much, but you leave impact",
"You make things feel less noisy",
"You don’t need attention to shine",
"You feel like someone worth time",
"I wasn’t expecting this calm interest",
"You make everything feel balanced",
"You don’t force moments, they happen",
"You feel like a good beginning",

"I didn’t expect this kind of vibe",
"You bring presence without effort",
"You don’t overthink, and it works",
"You make being here feel right",
"You don’t seek spotlight, but you own it",
"You feel like someone I’d enjoy knowing",
"You make this moment feel intentional",
"You don’t rush comfort, and that’s rare",
"You feel like a natural connection",
"I didn’t expect today to end like this 😌"

 
];

let index = 0;

function newLine() {
  document.getElementById("line").innerText = pickupLines[index];
  index++;
  if(index >= pickupLines.length){
    index = 0;
  }
}

function copyLine(){
  const text = document.getElementById("line").innerText;
  navigator.clipboard.writeText(text);
  alert("Copied 😎");
}

function viewAll() {
  const container = document.getElementById("allLinesContainer");
  if (container.style.display === "none" || container.style.display === "") {
    container.innerHTML = "";
    pickupLines.forEach((line,i)=>{
      const p = document.createElement("p");
      p.textContent = `${i+1}. ${line}`;
      container.appendChild(p);
    });
    container.style.display = "block";
  } else {
    container.style.display = "none";
  }
}

// Info button click → opens About page
const infoBtn = document.getElementById('infoButton');
infoBtn.addEventListener('click', ()=>{
  window.location.href = 'about.html';
});