export const SPOTIFY_ARTIST_ID = '7gl85BqSjY7WmOAR0xxUFt';
export const SPOTIFY_PROFILE_URL =
  'https://open.spotify.com/artist/7gl85BqSjY7WmOAR0xxUFt?si=cRnKOw12TNCV14L5c6Vzig';

export const DRIVE_LINKS = {
  mediaCoverage: 'https://drive.google.com/drive/folders/1g9dfOyreJh0Zx6ZppOctYj3PzTfD8aDj?usp=drive_link',
  photos: 'https://drive.google.com/drive/folders/1VaLDV6QselJVusaIqnbAINEL3mtNQrEV?usp=drive_link',
  rider: 'https://drive.google.com/drive/folders/1VZKE6kfus1jszTnxDFz2h4m4OSh-AdEn?usp=drive_link',
  allPressKit: 'https://drive.google.com/drive/folders/1cSRiVwhls0AHBDdZtIdTqwlLkUfZTeJm?usp=drive_link'
};

export const ARTIST_PROFILE = {
  moniker: 'NKD',
  fullName: 'Naveen Kumar Dwivedi',
  roleLine: 'MUSIC PRODUCER | REMIXER',
  locationLine: 'BHOPAL, INDIA',
  tagline: 'Music Producer · Bollywood & Electronic Remixer',
  setDuration: '90 – 120 Minutes',
  bookingStatus: 'Available for Clubs, Festivals & Private Events',
  bookingPhone: '+91 7477081818',
  bookingEmail: 'djnkdbookings@gmail.com',
  whatsappUrl:
    'https://wa.me/917477081818?text=Hello%20NKD%20Team!%20I%20would%20like%20to%20book%20NKD%20for%20an%20upcoming%20event.%20Please%20share%20availability%20and%20booking%20details.',
  shortBio:
    'A Music Producer and Remixer from Bhopal with over 15+ years of production craft, 1,000+ live performances, 500+ Bollywood & electronic remixes, and regular airplay on Radio Mirchi 98.3 FM.',
  longBio: [
    'NKD (Naveen Kumar Dwivedi) is a Music Producer and Remixer from Bhopal whose career spans some of the most prestigious clubs and music festivals across India. Known for his technically sharp, distinctively energetic live sets, he has covered ground far beyond his years to establish a commanding national presence.',
    'Recognized as one of India’s premier Bollywood remix producers with over 500+ remixes and regular airplay on Radio Mirchi 98.3 FM, NKD pairs crowd-defining club sensibilities with original electronic compositions released worldwide on Spotify and major streaming platforms via Drop Wave House Session and Ryteam Records.'
  ],
  metrics: [
    { label: 'Live Performances', value: 1000, suffix: '+' },
    { label: 'Bollywood & EDM Remixes', value: 500, suffix: '+' },
    { label: 'Years in Production', value: 15, suffix: '+' },
    { label: 'Standard Set Length', value: 120, suffix: ' Min' }
  ],
  festivals: [
    'Sunburn Campus',
    'Vh1 Supersonic',
    'Tandav Music Festival',
    'Club Mirchi All Stars',
    'Mirchimix National DJ Hunt Winner'
  ],
  supportedBy: ['DJ Nyk', 'Lizza Brown', 'Progressive Brothers', 'Paroma'],
  labels: ['Drop Wave House Session', 'Ryteam Records'],
  spotifyProfileUrl: SPOTIFY_PROFILE_URL,
  socials: [
    {
      name: 'Instagram',
      cta: 'Follow on Instagram',
      handle: 'instagram.com/djnkd',
      url: 'https://www.instagram.com/djnkd'
    },
    {
      name: 'YouTube',
      cta: 'Subscribe on YouTube',
      handle: 'youtube.com/@djnkdindia',
      url: 'https://www.youtube.com/@djnkdindia'
    },
    {
      name: 'Spotify',
      cta: 'Follow on Spotify',
      handle: 'open.spotify.com/artist/NKD',
      url: SPOTIFY_PROFILE_URL
    },
    {
      name: 'SoundCloud',
      cta: 'Listen on SoundCloud',
      handle: 'soundcloud.com/djnkd',
      url: 'https://soundcloud.com/djnkd'
    },
    {
      name: 'Facebook',
      cta: 'Follow on Facebook',
      handle: 'm.facebook.com/1232071310177015',
      url: 'https://m.facebook.com/1232071310177015/'
    }
  ]
};

// Real tracks fetched directly from NKD's official Spotify artist profile (7gl85BqSjY7WmOAR0xxUFt)
export const TRACKS = [
  {
    id: 'resonance',
    spotifyTrackId: '1YHGBYijcdnQXPEO0dKDmq',
    number: '01',
    title: 'Resonance',
    artist: 'NKD',
    label: 'Latest Spotify Release',
    year: 'Spotify',
    bpm: 126,
    key: 'A Min',
    duration: '03:20',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02305398f393c39d9660b3ecdc',
    previewUrl: 'https://p.scdn.co/mp3-preview/9d875502333e6604a3f370bf2c0d2b64735c1d0e',
    spotifyUrl: 'https://open.spotify.com/track/1YHGBYijcdnQXPEO0dKDmq?si=33TEzdsgS9Ojx2j5TDrAXQ&utm_source=copy-link',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+Resonance',
    description: 'Latest official release by NKD streaming on Spotify.',
    synthPreset: { bpm: 126, baseFreq: 55.0, notes: [55.0, 65.41, 82.41, 55.0], filterBase: 520, resonance: 9, accent: 'hypnotic' }
  },
  {
    id: 'la-rue',
    spotifyTrackId: '3hW17yrv7Do6KJp6Es9uQj',
    number: '02',
    title: 'La rue',
    artist: 'W.M.G, NKD',
    label: 'Spotify Official Release',
    year: 'Spotify',
    bpm: 126,
    key: 'F# Min',
    duration: '03:28',
    cover: '/images/nkd-red-booth.jpg',
    previewUrl: 'https://p.scdn.co/mp3-preview/650cc0a908be7f170a50ed68fc615cb512e98e8a',
    spotifyUrl: 'https://open.spotify.com/track/3hW17yrv7Do6KJp6Es9uQj',
    youtubeUrl: 'https://www.youtube.com/results?search_query=W.M.G+NKD+La+rue',
    description: 'Featured release on NKD’s official Spotify artist profile & Press Kit.',
    synthPreset: { bpm: 126, baseFreq: 46.25, notes: [46.25, 55.0, 46.25, 69.3], filterBase: 520, resonance: 9, accent: 'acid' }
  },
  {
    id: 'what-i-believe',
    spotifyTrackId: '0WUfzubDBLmpnv6sFcBqfC',
    number: '03',
    title: 'What I Believe',
    artist: 'NKD',
    label: 'Spotify Top Track',
    year: 'Spotify',
    bpm: 128,
    key: 'A Min',
    duration: '03:38',
    cover: '/images/nkd-live-console.jpg',
    previewUrl: 'https://p.scdn.co/mp3-preview/71ec76e3aad9b802d2d3ff73bd06362b87900818',
    spotifyUrl: 'https://open.spotify.com/track/0WUfzubDBLmpnv6sFcBqfC',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+What+I+Believe',
    description: 'Top streamed track on NKD’s Spotify profile — click Play for direct audio preview.',
    synthPreset: { bpm: 128, baseFreq: 55.0, notes: [55.0, 65.41, 82.41, 55.0], filterBase: 460, resonance: 8, accent: 'hypnotic' }
  },
  {
    id: 'whats-that-noise',
    spotifyTrackId: '5gXmDjMls2sK2CBCcVYl2r',
    number: '04',
    title: "What's That Noise",
    artist: 'NKD',
    label: 'Spotify Official Release',
    year: 'Spotify',
    bpm: 128,
    key: 'D Min',
    duration: '03:26',
    cover: '/images/nkd-portrait-mono.jpg',
    previewUrl: 'https://p.scdn.co/mp3-preview/572a3c82cd0036469d9e9a4486f880a7e7ab9a7d',
    spotifyUrl: 'https://open.spotify.com/track/5gXmDjMls2sK2CBCcVYl2r',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+Whats+That+Noise',
    description: 'Club-ready electronic cut streaming on NKD’s official Spotify artist page.',
    synthPreset: { bpm: 128, baseFreq: 36.71, notes: [36.71, 43.65, 55.0, 49.0], filterBase: 620, resonance: 10, accent: 'industrial' }
  },
  {
    id: 'dont-miss-you',
    spotifyTrackId: '1eWZYGHECi7FczwPnEMZrq',
    number: '05',
    title: "Don't Miss You",
    artist: 'NKD',
    label: 'Spotify Official Release',
    year: 'Spotify',
    bpm: 124,
    key: 'E Min',
    duration: '03:13',
    cover: '/images/nkd-stage-wide.jpg',
    previewUrl: 'https://p.scdn.co/mp3-preview/232dd53d134f72bbfcdd347e597004a8ab2ff493',
    spotifyUrl: 'https://open.spotify.com/track/1eWZYGHECi7FczwPnEMZrq',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+Dont+Miss+You',
    description: 'Melodic house single streaming on Spotify with instant press kit audio preview.',
    synthPreset: { bpm: 124, baseFreq: 41.2, notes: [41.2, 49.0, 55.0, 61.74], filterBase: 440, resonance: 8, accent: 'hypnotic' }
  },
  {
    id: 'snakebite',
    spotifyTrackId: '4LIeossWKj1k7zast1cflb',
    number: '06',
    title: 'Snakebite',
    artist: 'NKD',
    label: 'Spotify Official Release',
    year: 'Spotify',
    bpm: 128,
    key: 'G Min',
    duration: '03:42',
    cover: '/images/nkd-red-booth.jpg',
    previewUrl: 'https://p.scdn.co/mp3-preview/bc76433eb21f0b689d6ae701d76cc3feacd01668',
    spotifyUrl: 'https://open.spotify.com/track/4LIeossWKj1k7zast1cflb',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+Snakebite',
    description: 'Driving bassline weapon from NKD’s official Spotify discography.',
    synthPreset: { bpm: 128, baseFreq: 49.0, notes: [49.0, 58.27, 73.42, 49.0], filterBase: 550, resonance: 10, accent: 'acid' }
  },
  {
    id: 'unreal',
    spotifyTrackId: '5tejbLtDGepnZIv7qPKybg',
    number: '07',
    title: 'Unreal',
    artist: 'NKD',
    label: 'Spotify Official Release',
    year: 'Spotify',
    bpm: 126,
    key: 'C Min',
    duration: '03:30',
    cover: '/images/nkd-live-console.jpg',
    previewUrl: 'https://p.scdn.co/mp3-preview/aea64cb1165022be4f2a1667fe85eec923d4cb3e',
    spotifyUrl: 'https://open.spotify.com/track/5tejbLtDGepnZIv7qPKybg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+Unreal',
    description: 'Atmospheric electronic production streaming directly on Spotify.',
    synthPreset: { bpm: 126, baseFreq: 65.41, notes: [65.41, 77.78, 98.0, 65.41], filterBase: 480, resonance: 8, accent: 'hypnotic' }
  }
];

export const ALL_RELEASES = [
  {
    title: 'NKD — Resonance',
    credit: 'Latest Release · NKD',
    type: 'Spotify Track · Official Audio Preview',
    previewId: 'resonance',
    spotifyTrackId: '1YHGBYijcdnQXPEO0dKDmq',
    previewUrl: 'https://p.scdn.co/mp3-preview/9d875502333e6604a3f370bf2c0d2b64735c1d0e',
    spotifyUrl: 'https://open.spotify.com/track/1YHGBYijcdnQXPEO0dKDmq?si=33TEzdsgS9Ojx2j5TDrAXQ&utm_source=copy-link',
    youtubeUrl: 'https://www.youtube.com/results?search_query=NKD+Resonance'
  },
  {
    title: 'Run',
    credit: 'DJ Annsh feat. NKD',
    type: 'Collaboration · Spotify & YouTube',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/33/7e/cd/337ecdff-e674-abe1-cde5-fa646fe7dfbf/mzaf_11697403684986728844.plus.aac.p.m4a',
    spotifyUrl: 'https://open.spotify.com/search/Run%20DJ%20Annsh%20NKD',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Annsh+Run+feat+NKD',
    synthPreset: { bpm: 124, style: 'festival', bass: [55, 55, 65.41, 73.42], melody: [440, 0, 523.25, 493.88, 440, 0, 392, 440], chords: [[220, 261.63, 329.63], [196, 246.94, 293.66]], filterBase: 520 }
  },
  {
    title: 'Stop',
    credit: 'Jappy Bajaj feat. NKD',
    type: 'Collaboration · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Jappy+Bajaj+Stop+feat+NKD',
    synthPreset: { bpm: 128, style: 'festival', bass: [36.71, 36.71, 43.65, 49.0], melody: [293.66, 0, 349.23, 0, 440, 392, 349.23, 293.66], chords: [[146.83, 174.61, 220], [174.61, 220, 261.63]], filterBase: 640 }
  },
  {
    title: 'NKD — My Symphony',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+My+Symphony',
    synthPreset: { bpm: 126, style: 'house', bass: [55, 0, 65.41, 73.42, 82.41, 0, 73.42, 65.41], melody: [440, 523.25, 659.25, 587.33, 523.25, 440, 392, 440], chords: [[220, 261.63, 329.63], [174.61, 220, 261.63]], filterBase: 460 }
  },
  {
    title: 'NKD — Scientific Reality',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Scientific+Reality',
    synthPreset: { bpm: 132, style: 'breaks', bass: [49.0, 0, 58.27, 49.0, 73.42, 65.41, 58.27, 49.0], melody: [392, 466.16, 0, 587.33, 523.25, 0, 466.16, 392], chords: [[196, 233.08, 293.66], [155.56, 196, 233.08]], filterBase: 600 }
  },
  {
    title: 'NKD — Borcelle',
    credit: 'Original Mix',
    type: 'Original · Official Preview & YouTube',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/07/bf/a5/07bfa510-7430-e723-304f-fd6caa24c15c/mzaf_3705104627425102096.plus.aac.p.m4a',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Borcelle',
    synthPreset: { bpm: 122, style: 'dub', bass: [41.2, 41.2, 49.0, 55.0], melody: [329.63, 0, 392, 440, 0, 493.88, 440, 329.63], chords: [[164.81, 196, 246.94], [146.83, 174.61, 220]], filterBase: 380 }
  },
  {
    title: 'NKD — La Rue',
    credit: 'Original Mix · W.M.G, NKD',
    type: 'Spotify Track · Official Audio Preview',
    previewId: 'la-rue',
    spotifyTrackId: '3hW17yrv7Do6KJp6Es9uQj',
    previewUrl: 'https://p.scdn.co/mp3-preview/650cc0a908be7f170a50ed68fc615cb512e98e8a',
    spotifyUrl: 'https://open.spotify.com/track/3hW17yrv7Do6KJp6Es9uQj',
    youtubeUrl: 'https://www.youtube.com/results?search_query=W.M.G+NKD+La+rue'
  },
  {
    title: 'NKD — Dream of Switch',
    credit: 'Original Mix',
    type: 'Original · Official Preview & YouTube',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview30/v4/dd/c8/6e/ddc86e3b-c420-e7fc-9d45-31831c54a865/mzaf_1981274073216404943.plus.aac.p.m4a',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Dream+of+Switch',
    synthPreset: { bpm: 127, style: 'breaks', bass: [43.65, 51.91, 65.41, 58.27], melody: [349.23, 415.3, 523.25, 466.16], chords: [[174.61, 207.65, 261.63]], filterBase: 500 }
  },
  {
    title: 'NKD — Far Away',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Far+Away',
    synthPreset: { bpm: 118, style: 'dub', bass: [65.41, 0, 77.78, 0, 87.31, 0, 77.78, 65.41], melody: [523.25, 0, 622.25, 0, 587.33, 523.25, 0, 466.16], chords: [[261.63, 311.13, 392], [233.08, 293.66, 349.23]], filterBase: 340 }
  },
  {
    title: 'NKD — Flight',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Flight',
    synthPreset: { bpm: 134, style: 'festival', bass: [46.25, 61.74, 69.3, 92.5], melody: [369.99, 440, 554.37, 659.25, 739.99, 659.25, 554.37, 440], chords: [[185, 220, 277.18], [220, 277.18, 329.63]], filterBase: 680 }
  },
  {
    title: 'NKD — Rain',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Rain',
    synthPreset: { bpm: 120, style: 'dub', bass: [38.89, 0, 46.25, 51.91], melody: [622.25, 587.33, 466.16, 0, 523.25, 466.16, 392, 0], chords: [[155.56, 196, 233.08], [174.61, 207.65, 261.63]], filterBase: 360 }
  },
  {
    title: 'NKD — Star',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Star',
    synthPreset: { bpm: 125, style: 'house', bass: [51.91, 61.74, 77.78, 69.3], melody: [415.3, 493.88, 622.25, 554.37, 493.88, 415.3, 369.99, 415.3], chords: [[207.65, 246.94, 311.13], [185, 220, 277.18]], filterBase: 510 }
  },
  {
    title: 'NKD — Say',
    credit: 'Original Mix',
    type: 'Original · SoundCloud & YouTube',
    soundcloudUrl: 'https://soundcloud.com/djnkd',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+NKD+Say',
    synthPreset: { bpm: 129, style: 'breaks', bass: [41.2, 55.0, 0, 61.74, 49.0, 0, 55.0, 41.2], melody: [329.63, 392, 493.88, 0, 440, 392, 329.63, 293.66], chords: [[164.81, 196, 246.94], [146.83, 196, 220]], filterBase: 550 }
  },
  {
    title: 'Ram Siya Ram',
    credit: 'Official Remix · NKD',
    type: 'YouTube Official Release',
    youtubeVideoId: 'cdmn3dDvtmY',
    youtubeUrl: 'https://youtu.be/cdmn3dDvtmY?si=_Ak6Ip5b3y4jw33B'
  },
  {
    title: 'Posham Pa',
    credit: 'Sunny Jandu x Jappy Bajaj · NKD',
    type: 'YouTube Official Release',
    youtubeVideoId: 'BkDRynP-hLM',
    youtubeUrl: 'https://youtu.be/BkDRynP-hLM?si=BAvrr7KtBHvAmsOk'
  }
];

export const PERFORMANCE_GALLERY = [
  {
    id: 'gal-portrait',
    title: 'Official Studio Press Portrait',
    caption: 'Signature red-backdrop editorial press portrait',
    src: '/images/nkd-hero-portrait.jpg',
    aspect: 'portrait'
  },
  {
    id: 'gal-crimson',
    title: 'Editorial Press Portrait — Crimson',
    caption: 'Crimson monochrome studio portrait for press & festival features',
    src: '/images/nkd-red-trench.jpg',
    aspect: 'portrait'
  },
  {
    id: 'gal-console',
    title: 'Club Floor & Pioneer Console',
    caption: 'Live booth energy under stage lighting',
    src: '/images/nkd-live-console.jpg',
    aspect: 'square'
  },
  {
    id: 'gal-sayaji',
    title: 'Studio Sessions — Synth & Hardware',
    caption: 'Producer editorial portrait with keys, MIDI controller & club hardware',
    src: '/images/nkd-producer-studio.jpg',
    aspect: 'portrait'
  },
  {
    id: 'gal-red-booth',
    title: 'Live Club Wordplay Set',
    caption: 'Catching the live wordplay behind the decks & making the drop hit different',
    src: '/images/nkd-red-booth.jpg',
    videoSrc: '/videos/metro-circuit.mp4',
    aspect: 'landscape'
  },
  {
    id: 'gal-stage',
    title: 'Festival Headline Production',
    caption: 'Live festival stage reel & full visual rig',
    src: '/images/nkd-stage-wide.jpg',
    videoSrc: '/videos/festival-headline.mp4',
    aspect: 'wide'
  }
];

export const VENUES_PERFORMED = [
  { venue: 'FTV Lounge', city: 'Nagpur' },
  { venue: 'Agent Jacks', city: 'Bhopal' },
  { venue: 'Drinx Exchange', city: 'Bhopal' },
  { venue: 'Infinity Taj Lakefront', city: 'Bhopal' },
  { venue: 'Insomania', city: 'Hyderabad' },
  { venue: 'Live Up', city: 'Indore' },
  { venue: 'Mustang', city: 'Indore' },
  { venue: 'Taberna Cafe Bar', city: 'Indore' },
  { venue: 'Kyro', city: 'Indore' },
  { venue: 'Fork You', city: 'Delhi' },
  { venue: 'Big Daddy', city: 'Lucknow' },
  { venue: 'Delhi Grill', city: 'Indore' },
  { venue: 'Sky Blue Sports Bar', city: 'Indore' },
  { venue: 'Socialite 7', city: 'Bhopal' },
  { venue: 'Level 3', city: 'Indore' },
  { venue: 'Blue', city: 'Lucknow' },
  { venue: 'Club XS', city: 'Indore' },
  { venue: 'Quorum', city: 'Indore' },
  { venue: 'Sheesha Club & Lounge', city: 'India' },
  { venue: 'Hard Rock Cafe', city: 'Lucknow' },
  { venue: 'Kismet', city: 'Hyderabad' },
  { venue: 'Zero Degree', city: 'Lucknow' },
  { venue: 'Club Nyne', city: 'Nagpur' },
  { venue: 'Liquid', city: 'Bhopal' },
  { venue: 'Club Ramala', city: 'Lucknow' },
  { venue: 'Afraa', city: 'Raipur' },
  { venue: 'Bond-House', city: 'Raipur' },
  { venue: 'Opiouom Lounge', city: 'Raipur' },
  { venue: 'Critical Mass', city: 'Indore' },
  { venue: 'Club 9:38', city: 'Bhopal' },
  { venue: 'M9 Lounge', city: 'Indore' },
  { venue: 'Water Ville', city: 'Bhopal' },
  { venue: 'Tittos', city: 'Raipur' },
  { venue: 'Romeo Lane', city: 'Raipur' },
  { venue: 'Rosado', city: 'Jaipur' },
  { venue: 'Diego', city: 'Delhi' },
  { venue: 'Kingdom', city: 'Hyderabad' },
  { venue: 'Studio Xo', city: 'India' },
  { venue: 'Edo', city: 'Raipur' }
];

export const PLAYED_ALONGSIDE = [
  'DJ Chetas',
  'Jasleen Royal',
  'B Praak',
  'Shirley Setia',
  'Sunny Leone',
  'Baba Sehgal',
  'Riar Saab',
  'Kayan.',
  'Ma Faiza',
  'Ashmit Patel',
  'DJ Akhtar',
  'Simranjeet Singh',
  'Olly Esse',
  'Bhuvan Bam',
  'Progressive Brothers',
  'Siana Catherine',
  'Zaeden',
  'Fazilpuria',
  'Nikhil Chinappa',
  'Teri Miko',
  'Ali Merchant',
  'Lia Lisse',
  'Tech Panda x Kenzani',
  'Sartek',
  'Kawal',
  'Shameless Mani',
  'DJ Lijo',
  'Akbar Sami',
  'DJ Paroma',
  'Johnnie Ernest',
  'DJ Rawking',
  'DJ Harsh Bhutani',
  'Julia Bliss',
  'Axl Stace',
  'Ankytrixx',
  'DJ Aman Nagpal',
  'JD (Gullygang)',
  'NYK'
];

export const PRESS_CLIPPINGS = [
  {
    id: 'clip-hey-mr-dj',
    outlet: 'Mirchimix National DJ Hunt',
    headline: '“Hey, Mr DJ!” — National Finale Winner',
    summary:
      'Naveen Kumar Dwivedi (NKD) emerged as the deserving winner alongside Bappi Lahiri, adjudged by RJ Vipul and Rizwan Siddiqui.',
    src: '/images/press-hey-mr-dj.jpg'
  },
  {
    id: 'clip-toi-run',
    outlet: 'The Times of India (TOI)',
    headline: 'Single “Run” — DJ Annsh feat. NKD',
    summary:
      'Spotlighted by TOI Top Headlines as an anticipated EDM & Progressive Music anthem collaboration.',
    src: '/images/press-toi-run.jpg'
  },
  {
    id: 'clip-metro-edm',
    outlet: 'Dainik Bhaskar / City Feature',
    headline: 'Metro Club Hits & “My Symphony” Release',
    summary:
      'Profiled on original tracks including “My Symphony” and Bollywood-EDM remixes played by club DJs across Delhi and Mumbai.',
    src: '/images/press-metro-edm.jpg'
  },
  {
    id: 'clip-sayaji-av',
    outlet: 'Print Press Feature',
    headline: 'Audio-Video Track Fusion at Hotel Sayaji',
    summary:
      'Introduced live synchronized audio-video performance concepts combining Garba rhythms and EDM drops.',
    src: '/images/press-sayaji-av.jpg'
  },
  {
    id: 'clip-club-mirchi',
    outlet: 'Club Mirchi 98.3 FM',
    headline: 'Club Mirchi All Stars — New Year Special',
    summary:
      'Featured in the marquee on-air New Year artist roster alongside India’s leading club tastemakers.',
    src: '/images/press-club-mirchi.jpg'
  }
];

export const TECH_RIDER = {
  booth: {
    title: 'Booth & Audio Specification',
    subtitle: 'Standard Club & Festival Hardware Requirements',
    items: [
      { label: 'Media Players', value: 'Pioneer CDJ-3000 or CDJ-2000NXS2 (minimum 2–4 decks linked via Pro Link)' },
      { label: 'Mixer', value: 'Pioneer DJM-900NXS2, DJM-A9, or DJM-V10 (4-channel club standard)' },
      { label: 'Booth Monitoring', value: 'Dedicated stereo booth monitors angled at ear level with independent mixer booth control' },
      { label: 'Audio-Video Sets', value: 'HDMI / SDI feed to venue LED wall when booked for Audio-Video track sets' },
      { label: 'Soundcheck', value: 'Minimum 30-minute booth & PA check prior to event doors opening' }
    ]
  },
  duration: {
    title: 'Set Duration & Performance',
    subtitle: 'Live Performance Format',
    items: [
      { label: 'Set Duration', value: '90 – 120 Minutes' },
      { label: 'Musical Direction', value: 'House, Progressive EDM, Commercial Electronic & Signature Bollywood Remixes' },
      { label: 'Media Format', value: 'Rekordbox-prepared USB drives + optional synchronized video visual feeds' }
    ]
  },
  hospitality: {
    title: 'Travel & Hospitality',
    subtitle: 'Client-Borne Event Logistics',
    items: [
      { label: 'Expense Policy', value: 'All hospitality and travel expenses for the event will be borne by the client.' },
      { label: 'Air & Ground Travel', value: 'Round-trip air tickets + dedicated airport and hotel transfers.' },
      { label: 'Accommodation & Meals', value: 'Meals included; minimum 3–4 Star hotel property.' }
    ]
  },
  payment: {
    title: 'Payment & Cancellation Terms',
    subtitle: 'Confirmed Booking Policy',
    items: [
      { label: 'Booking Deposit', value: '50% of total amount required upfront for booking and confirming the event.' },
      { label: 'Final Settlement', value: 'Remaining 50% payable prior to reaching the venue on event day.' },
      { label: 'Cancellation Policy', value: 'If the event is cancelled due to any circumstances, the booking amount is non-refundable.' }
    ]
  }
};
