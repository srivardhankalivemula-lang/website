// ============================================================
//  EDIT THIS FILE to personalise the whole website.
//  Photos  -> put files in public/assets/photos/ and list them below
//  Music   -> put public/assets/music/birthday-song.mp3
// ============================================================
export const birthdayData = {
  name: '', // e.g. 'Aanya'. Leave empty to hide the name everywhere.

  intro: {
    line1: 'Something special is waiting for you lasyaaaa...',
    line2: 'Today is all about YOU.',
    button: 'Enter Your Surprise ♡',
  },

  reveal: {
    heading: ['HAPPY', 'BIRTHDAY','LAASSSSS'],
    subtitle: 'Another trip around the sun, and the world is brighter for it.... srcoll down',
    cakeHint: 'Tap the cake to blow out the candles',
    wishMessage: 'Make a wish... ✨',
    relightHint: 'Tap again to relight',
    scrollHint: 'Scroll for more',
  },

  gallery: {
    title: 'Our Little Scrapbook',
    subtitle: 'Moments worth keeping. Tap any photo to open it.',
    // Replace/add files in public/assets/photos/. Missing files show a placeholder.
    photos: [
      { src: '/assets/photos/photo1.jpg', caption: 'Where it all began', memory: 'Write the story behind this photo here.' },
      { src: '/assets/photos/photo2.jpg', caption: 'Silly faces, serious fun', memory: 'Write the story behind this photo here.' },
      { src: '/assets/photos/photo3.jpg', caption: 'That unforgettable day', memory: 'Write the story behind this photo here.' },
      { src: '/assets/photos/photo4.jpg', caption: 'Golden hour with you', memory: 'Write the story behind this photo here.' },
      { src: '/assets/photos/photo5.jpg', caption: 'Laughing till it hurt', memory: 'Write the story behind this photo here.' },
      { src: '/assets/photos/photo6.jpg', caption: 'Still my favourite', memory: 'Write the story behind this photo here.' },
    ],
  },

  letter: {
    heading: 'A Little Something From My Heart...',
    greeting: 'Dear', // becomes "Dear <name>," when a name is set
    signature: 'With love ♡',
    body: `Hiii Lassss!! Finallyyy it's your birthdayyyy!! 😭❤️

**HAPPY BIRTHDAY TO THE SWEETEST, NICEST LASYAAAA!** 🥳

Nee first birthday kada naaku telisi, so em cheppalo, ekkada start cheyyalo kuda teliyatledu. Kaani chepthaa, listen! 😂

Like, ekkado unna nuvvu, ekkado unna nenu, asalu manam ila kalustham ani eppudaina anukunnama? And now look at us! It's actually crazy when I think about how we met and how things turned out.

Nuvvu konchem crazy eh, no doubt about that 😭😂 But honestly, em unna, eppudu em jarigina, neetho share cheskovali anipisthundi. Neetho matladuthu unte time ante enti ani kuda marchipotha yaa!

You've genuinely become an important person, and I'm really glad we got to know each other. ❤️

And one thing, neeku enni problems unna, em situations vachina, nuvvu nuvve ga undu. Never underestimate yourself or let anything make you feel less than what you are. Keep being the same crazy, sweet and amazing person you are!

Inka chaala unnayi, anni ippude cheppesthe em baguntundi 😂

Kalisi Varanasi chuddam, Jai Babu andam, ichi padedham inka chaala memories create cheddam! 😭😂

Once againnn, **HAPPIEST BIRTHDAY LASYAAAA!!** ❤️

Have the best year ahead. Stay happy, stay crazy and never change! 🫶🏻`,
  },

  gift: {
    heading: 'One More Thing...',
    hint: 'Tap the gift to open it',
    title: 'Your surprise',
    messages: [
      'You make the world a softer, funnier, braver place.',
      'Thank you for being you, today and every day.',
      'This gift is wrapped with every good wish I have. ♡ its ntg surprise but yaaa',
    ],
  },

  wish: {
    heading: 'Make a Wish',
    subtitle: 'Close your eyes, think of something you really want, and send it naku em kanipiyaduu send it to universe.',
    placeholder: 'Type your wish here or just think... (or keep it a secret)',
    button: 'Send my wish to the universe',
    privacy: 'Your wish stays on your screen only. Nobody else sees it. ♡',
    done: 'Your wish is on its way ♡',
    doneSub: 'The stars heard you. Now just believe.',
    another: 'Make another wish',
  },

  final: {
    message: "There is more to create likeee more memories, more laughter, and many more beautiful moments!",
    replay: 'Replay the experience',
  },

  // Section navigation (dot rail on the right + "keep scrolling" cues). Labels only - edit freely.
  nav: {
    home: 'Birthday', gallery: 'Memories', letter: 'Letter', gift: 'Gift', wish: 'Wish', finale: 'Finale',
    cueGallery: 'Our memories', cueLetter: 'A letter for you', cueGift: 'One more thing', cueWish: 'Make a wish', cueFinale: 'The finale',
    cueLabel: 'Keep scrolling',
    musicMissing: 'No music file yet — add public/assets/music/birthday-song.mp3',
  },

  music: { src: '/assets/music/birthday-song.mp3', volume: 0.6, fadeMs: 1500 },

  animation: { particleCount: 70, confettiCount: 140, letterSpeed: 0.12 },
}
