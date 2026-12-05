/**
 * ============================================================================
 * BILLIEVERSE CONFIGURATION
 * ============================================================================
 * Edit this file to personalize every name, message, photo, caption, letter,
 * cat note, balloon wish, and music track for Shalini ("Billie").
 *
 * HOW TO ADD YOUR PERSONAL PHOTOS:
 *   1. Put your 5-10 photos inside:  public/photos/
 *      (for example: public/photos/1.jpg, 2.jpg, 3.jpg, etc.)
 *   2. Update `memories.items` below with matching filenames & captions:
 *      imageUrl: '/photos/1.jpg'
 * ============================================================================
 */

export const billieConfig = {
  person: {
    realName: 'Shalini',
    nickname: 'Billie',
    age: 23,
    origin: 'Pahadi',
    favoriteColor: 'Blood Red',
  },

  music: {
    /**
     * Optional: Place an MP3 file in `public/music/` (e.g. '/music/billie-song.mp3')
     * and set `customTrackUrl` to '/music/billie-song.mp3'.
     * When left empty (''), Billieverse automatically plays a gentle, dreamy
     * built-in Web Audio melody with zero external dependencies.
     */
    customTrackUrl: '/music/billie-theme.mp3',
    trackTitle: 'Midnight Crimson Waltz',
    defaultVolume: 0.42,
    enableAmbientSynthFallback: true,
  },

  opening: {
    lines: [
      'Some people make the world a little more beautiful…',
      'And then there’s one particular Pahadi girl.',
      'Happy 23rd Birthday, Billie! ❤️',
    ],
    subtitle: 'Shalini, I made a little something for you.',
    ctaLabel: 'Enter Billie’s World ❤️',
  },

  heartTree: {
    lines: [
      'To the girl who deserves a universe full of happiness.',
      'May your 23rd year be as beautiful as the mountains you belong to.',
    ],
    heading: 'Happy Birthday, Shalini ❤️',
    hint: 'Tap the tree canopy to scatter extra hearts',
    nextLabel: 'Continue the Surprise',
  },

  cake: {
    heading: '23 looks beautiful on you, Billie!',
    subtext: 'Make a wish under the crimson glow — all 23 candles are burning just for you.',
    wishButtonLabel: 'Make a Birthday Wish ✨',
    afterWishTitle: 'Wish sent straight to the stars ✨',
    afterWishMessage:
      'May every silent wish you just made find its way to you in the most magical way this year, Shalini.',
    nextLabel: 'Journey to the Mountains 🏔️',
  },

  pahadiSoul: {
    title: 'A little piece of the mountains lives in you.',
    text: 'May you always find peace in the mountains, happiness in little things and courage to chase every dream.',
    subNote:
      'From crimson Himalayan sunsets to quiet pine trails — you carry that rare mountain warmth wherever you go, Shalini.',
    hint: 'Tap the night sky to wish upon a shooting star',
    nextLabel: 'Pop Your Birthday Balloons 🎈',
  },

  balloons: {
    title: '7 Wishes Floating for Your 23rd',
    subtitle: 'Pop every crimson & cream balloon to uncover what’s tucked inside.',
    allPoppedMessage: 'Okay Billie, one last surprise is waiting…',
    nextLabel: 'Open the Memory Wall 📸',
    items: [
      {
        id: 'b-1',
        color: '#8B0000',
        accent: '#C21836',
        title: 'Wish #1 — Joy',
        message:
          'May your 23rd year be overflowing with the kind of laughter that makes your cheeks hurt.',
      },
      {
        id: 'b-2',
        color: '#B00020',
        accent: '#D98A9B',
        title: 'Wish #2 — Calm',
        message:
          'Even on noisy days, may you always carry the quiet peace of mountain mornings inside you.',
      },
      {
        id: 'b-3',
        color: '#4A001F',
        accent: '#C21836',
        title: 'Wish #3 — Adventures',
        message:
          'Here’s to spontaneous trips, late-night talks, cozy cafés, and stories we’ll laugh about forever.',
      },
      {
        id: 'b-4',
        color: '#C21836',
        accent: '#FFF0E5',
        title: 'Wish #4 — Whiskers & Warmth',
        message:
          'May every stray cat cross your path just to say hello and demand head scratches from you.',
      },
      {
        id: 'b-5',
        color: '#D98A9B',
        accent: '#8B0000',
        title: 'Wish #5 — Courage',
        message:
          'You are stronger, brighter, and more capable than you ever give yourself credit for, Shalini.',
      },
      {
        id: 'b-6',
        color: '#9E1B32',
        accent: '#FFF0E5',
        title: 'Wish #6 — Little Things',
        message:
          'Blood-red sunsets, warm chai, good playlists, and moments that feel like home.',
      },
      {
        id: 'b-7',
        color: '#FFF0E5',
        accent: '#8B0000',
        textDark: true,
        title: 'Wish #7 — Always',
        message:
          'No matter where life takes us, you’ll always have someone in your corner cheering the loudest for you.',
      },
    ],
  },

  memories: {
    title: 'Some moments deserve to stay forever.',
    subtitle: 'A Polaroid wall of our favourite moments — tap any frame to look closer.',
    nextLabel: 'Read Your Secret Letter 💌',
    /**
     * Put 5-10 personal photos inside `public/photos/` (e.g., 1.jpg, 2.jpg, ...)
     * and match their paths & captions below.
     * You can copy/paste additional items here (up to 10 or more).
     */
    items: [
      {
       id: 'mem-1',
    imageUrl: '/photos/1.jpg',
    caption: 'Sunny skies, cool shades, and cute scarf-wrapped chaos',
    date: 'Favourite Memory',
    rotation: -3.5,
    theme: 'sunset',
      },
      {
        id: 'mem-2',
    imageUrl: '/photos/2.jpg',
    caption: 'Sun-kissed pout and golden afternoon light',
    date: 'Golden Hour',
    rotation: 2.5,
    theme: 'sunset',
      },
      {
        id: 'mem-3',
    imageUrl: '/photos/3.jpg',
    caption: 'Yellow kurti, braided hair, and the sweetest calm smile',
    date: 'Effortless Grace',
    rotation: -2,
    theme: 'roses',
      },
      {
       id: 'mem-4',
    imageUrl: '/photos/4.jpg',
    caption: 'Neon glow, crescent moon charm, and fierce Billie energy',
    date: 'Iconic Vibe',
    rotation: 3.2,
    theme: 'stars',
      },
      {
        id: 'mem-5',
    imageUrl: '/photos/5.jpg',
    caption: 'Pointing toward the horizon together from above the clouds',
    date: 'Pahadi Soul',
    rotation: -2.8,
    theme: 'mountains',
      },
      {
        id: 'mem-6',
    imageUrl: '/photos/6.jpg',
    caption: 'Sitting on the edge of the world, looking back with a smile',
    date: 'Mountain Escapes',
    rotation: 1.8,
    theme: 'mountains',
      },
      {
        id: 'mem-7',
    imageUrl: '/photos/7.jpg',
    caption: 'Dressed in royal blue, stopping everything for a fluffy cat',
    date: 'Pure Joy',
    rotation: -2.4,
    theme: 'cats',
      },
      {
        id: 'mem-8',
    imageUrl: '/photos/8.jpg',
    caption: 'Cozy night chills wrapped up warm under the dark sky',
    date: 'Late Night Vibes',
    rotation: 2.9,
    theme: 'stars',
      },
      {
        id: 'mem-9',
    imageUrl: '/photos/9.jpg',
    caption: 'Late-night selfies, glasses on, and effortless best-friend energy',
    date: 'Usual Chaos',
    rotation: -1.9,
    theme: 'stars',
      },
      {
       id: 'mem-10',
    imageUrl: '/photos/10.jpg',
    caption: 'Floral ethnic fits, jhumkas, and bright daytime smiles',
    date: 'Core Memory',
    rotation: 2.3,
    theme: 'roses',
      },
      {
        id: 'mem-11',
    imageUrl: '/photos/11.jpg',
    caption: 'City lights in the distance, black fits, and midnight smiles',
    date: 'Always There',
    rotation: -3.1,
    theme: 'stars',
      },
      {
       
    id: 'mem-12',
    imageUrl: '/photos/12.jpg',
    caption: 'Shiv temple courtyard, floral grace, and blessings for chapter 23',
    date: '23rd Milestone',
    rotation: 2.1,
    theme: 'sunset',
  
      },
    ],
  },

  letter: {
    prompt: 'Billie, there’s something I don’t say often enough…',
    buttonLabel: 'Open Your Letter ❤️',
    greeting: 'Dear Billie,',
    paragraphs: [
      'Happy 23rd Birthday!',
      'I hope this year brings you everything your heart has ever wished for.',
      'More happiness, more adventures, more laughter, more crazy memories and countless reasons to smile.',
      'Never lose that beautiful madness of yours. Keep being the same wonderful person who makes ordinary moments feel special.',
      'I hope life takes you to beautiful places, gives you endless opportunities and surrounds you with people who genuinely value you.',
      'And whenever life gets a little difficult, remember that you have someone cheering for you.',
      'Stay happy, stay crazy, stay the Billie I know.',
      'Happy Birthday once again, Shalini. ❤️',
    ],
    closing: 'With lots of love,',
    signature: 'Always yours, your best friend',
    nextLabel: 'One Final Surprise ✨',
  },

  finalSurprise: {
    headline: '23 YEARS OF BEING YOU. AND THE WORLD IS LUCKIER FOR IT.',
    subheadline: 'Happy Birthday, Billie! ❤️',
    note: 'May your 23rd chapter shine in deep crimson, warm laughter, mountain skies, and endless purrs.',
    replayLabel: 'Experience It Again',
  },
};
