// THE HY LIFE: the wheel map.
// Each item is either a group (opens another wheel) or a pod (slides in from the right).
// "brief" lines are drafts for Halston to edit.

const C = window.CAMPAIGNS;
const campaignPod = (id, title, brief, extra = {}) => ({
  label: title,
  pod: { kind: 'gallery', title, client: 'Nostalgia & Noise', when: C[id].when, brief,
         stats: C[id].results.length ? C[id].results : C[id].totals, posts: C[id].posts, ...extra }
});

// Halston, Dec 9: the background reel behind Graphics plays these, in this order
const GRAPHICS_REEL = ['ig-dzl6mc9nxzi', 'ig-dzqgbsbidvh', 'ig-db5pnpndke', 'ig-dbehjiocbfk', 'ig-dznrwszcc1r', 'ig-dypxs6airq2', 'ig-da0k8znm1o'];

window.WHEEL = {
  label: 'THE HY LIFE',
  children: [
    {
      label: 'Interviews',
      children: [
        { label: 'Artists', pod: { kind: 'gallery', title: 'Artists', client: 'Nostalgia & Noise',
          brief: 'Short interviews introducing featured artists before each show.',
          posts: ['nn-marta', 'nn-jessica', 'nn-nick', 'nn-parkside',
                  'ig-ddz1wocbsu', 'ig-ddkvurrjrlb', 'ig-ddpohqfizt', 'ig-deexnv2neya', 'ig-deh6eqscfk', 'ig-dekrrlmidbx', 'my-artist'] } },
        { label: 'Musicians', pod: { kind: 'gallery', title: 'Musicians', client: 'Nostalgia & Noise',
          brief: 'The people behind the sound, before and after the show.',
          posts: ['ig-dco2ividqw', 'ig-dcmxdhlbpx', 'ig-dcwuje6cz0l', 'my-cameron', 'ig-dzitskcca2i', 'ig-deaqz3gcabd'] } },
        { label: 'DJs', pod: { kind: 'gallery', title: 'DJs', client: 'Nostalgia & Noise',
          brief: 'Sets, setups and the stories behind them.',
          posts: ['nn-gpl', 'ig-dznrwszcc1r', 'ig-db9f0cscujo', 'my-dj'] } },
        { label: 'Tastemakers', pod: { kind: 'gallery', title: 'Tastemakers', client: 'Nostalgia & Noise',
          brief: 'The people setting the tone in Dallas.',
          sections: [
            { title: 'Creative directors', posts: ['my-fambo', 'ph-da6jlksiakt'] },
            { title: 'Fashion influencers', posts: [] },
            { title: 'Designers', posts: ['nn-stanii'] },
            { title: 'Photographers', posts: [] },
            { title: 'Athletes', posts: ['ph-da3c0ddal', 'ph-da6wmidcxp4'] },
            { title: 'Founders', posts: ['ig-db5pnpndke', 'ph-da3v19xivgf', 'ph-dxmva9xdekt'] },
            { title: 'Brands', posts: ['nn-rivian', 'nn-rodeo', 'nn-reset'] } ] } }
      ]
    },
    {
      label: 'Event campaigns',
      children: [
        campaignPod('hangar', 'Nostalgia Airways', 'Nostalgia Airways\u2019 Hangar Experience, from the first clue to the landing.', { sections: [
          { title: 'Rollout', posts: ['ha-clues', 'ha-global', 'ha-boarding', 'ha-saturday', 'ha-content', 'ha-vault', 'ha-finalcall'] },
          { title: 'Event graphics', posts: ['ph-dfgg1hdglpx', 'ph-dfnmjxggjpc', 'ph-df0fv05mvql'] },
          { title: 'Event recap', posts: ['ha-landed', 'ha-oneword'] } ] }),
        campaignPod('garden', 'Garden Gallery', 'Exhibition-night coverage for the second annual Garden Gallery.', { sections: [
          { title: 'The shoot', posts: [] },
          { title: 'Content', posts: [] },
          { title: 'Event graphics', posts: ['nn-gg-returns', 'nn-gg-expect', 'nn-gg-eastdock', 'nn-gg-here'] },
          { title: 'Artist spotlights', posts: [] },
          { title: 'Event recap', posts: ['nn-gg-nightone', 'nn-gg-morning', 'nn-gg-thanks'] } ] }),
        campaignPod('www', 'Without White Walls', 'The third annual Without White Walls: what to expect, artist stories, a giveaway and the recap.', { sections: [
          { title: 'The shoot', posts: [] },
          { title: 'Content', posts: [] },
          { title: 'Event graphics', posts: ['nn-www-open', 'nn-www-two', 'ph-dw7apmzddz9'] },
          { title: 'Artist spotlights', posts: ['nn-marta', 'ph-dw4yz4kaspj'] },
          { title: 'Giveaway', posts: ['nn-giveaway'] },
          { title: 'Event recap', posts: ['nn-www-recap'] } ] }),
        campaignPod('saturdays', 'Studio Saturdays', 'Live music, art and featured artists at Nostalgia Studio, Saturday after Saturday.', {
          stats: C.saturdays.results.length ? C.saturdays.results : [], sections: [
          { title: 'Event graphics', posts: [] },
          { title: 'Featured artists', posts: C.saturdays.posts },
          { title: 'Katiana Castro', posts: [] },
          { title: 'Vitruvian Man × Cure for Paranoia', posts: C.vitruvian.posts },
          { title: 'River Jude', posts: [] },
          { title: 'Billy White', posts: ['ig-deaqz3gcabd', 'ig-decuyboidh2'] },
          { title: 'Rude Boy Finesse', posts: ['ig-dzitskcca2i', 'ig-dzvb21zbdqn'] },
          { title: 'Concerts', posts: C.concerts.posts.filter(k => !['ig-deaqz3gcabd', 'ig-decuyboidh2', 'ig-dzitskcca2i', 'ig-dzvb21zbdqn'].includes(k)) },
          { title: 'Event recap', posts: [] } ] }),
        campaignPod('fair', 'Art & Music Fair', 'Vendor calls, partner spotlights and night-of coverage.', { sections: [
          { title: 'Event graphics', posts: ['ph-dx92yo3ibba', 'ph-dyabbh2iwbj', 'ph-dynlqwgdtqt', 'ph-dypg2wzflyz', 'ig-dypxs6airq2'] },
          { title: 'Spotlights', posts: ['nn-gpl', 'ig-dyvwmgait5t'] },
          { title: 'Event recap', posts: ['ig-dylgllzjrvl'] } ] }),
        campaignPod('skyline', 'Summer on the Skyline', 'A rooftop night at the Thompson Hotel.', { sections: [
          { title: 'Rollout', posts: ['ig-dzgewq7cxol', 'ig-dzl6mc9nxzi', 'ig-dzqgbsbidvh'] },
          { title: 'Spotlights', posts: ['ig-dznrwszcc1r'] },
          { title: 'Event recap', posts: ['ig-dzvnhz2pnm'] } ] }),
        campaignPod('artsports', 'Art & Sports', 'Where art and sports meet, at Catbird.', { sections: [
          { title: 'Event graphics', posts: ['ph-dallvymcafu'] },
          { title: 'Spotlights', posts: ['ph-da3v19xivgf', 'ph-da3c0ddal', 'ph-da6jlksiakt', 'ph-da6wmidcxp4', 'ig-da58ixniyr'] },
          { title: 'Event recap', posts: ['ig-daqmxn1jvdr', 'ig-da0k8znm1o'] } ] })
      ]
    },
    {
      label: 'Social media management',
      children: [
        { label: 'Nostalgia & Noise', pod: { kind: 'feed', title: 'Nostalgia & Noise', handle: '@nostalgiaandnoise', account: 'nostalgiaandnoise', client: 'Instagram · since Feb 23, 2026',
          brief: 'I run the Nostalgia & Noise Instagram: strategy, shooting, editing, posting and community.',
          stats: [['Views', '3.3M+'], ['Followers', '+50%'], ['Unique viewers', '340.9K'], ['Profile visits', '47K'], ['Link taps', '5,245'], ['Interactions', '72.1K']],
          posts: Object.keys(window.POSTS).filter(k => /^(nn|ig|ph)-/.test(k)) } },
        { label: 'Nostalgia Airways', pod: { kind: 'feed', title: 'Nostalgia Airways', handle: '@nostalgiaairways', account: 'nostalgiaairways', client: 'Instagram · Oct 22 – Nov 18, 2026',
          brief: '30 posts in 25 days to launch The Hangar Experience.',
          stats: C.hangar.results, posts: C.hangar.posts } },
        { label: 'STIMA', pod: { kind: 'soon', title: 'STIMA', brief: 'Coming soon.' } },
        { label: 'Beautyfor', pod: { kind: 'soon', title: 'Beautyfor', brief: 'Coming soon.' } },
        { label: 'Epic Western', pod: { kind: 'soon', title: 'Epic Western', brief: 'Coming soon.' } }
      ]
    },
    {
      label: 'UGC',
      children: [
        { label: 'Event coverage', pod: { kind: 'gallery', title: 'Event coverage', client: 'Shot entirely by me',
          brief: 'Recaps that make you wish you were there.',
          posts: ['my-performance', 'my-festival', 'my-crowd', 'my-rooftop', 'my-crying', 'my-panel', 'my-film-night', 'my-rooftop-body-art'] } },
        { label: 'Trends', pod: { kind: 'gallery', title: 'Trends', client: 'Nostalgia & Noise',
          brief: 'Trends, done my way.', posts: [] } },
        { label: 'Product', pod: { kind: 'gallery', title: 'Product', client: 'Shot entirely by me',
          brief: 'Products in real hands, in real places.',
          sections: [{ title: 'Epic Western', posts: ['x-DdRmLg8AdCa', 'x-DfC-WUVgNxB', 'my-epic-western'] },
            { title: 'Caption Collection', posts: ['x-DcUf_uoxb8Q','x-Ddpf9G9kXeX','x-Dcw0qXdRN3W','x-DbrTiK5RFMJ','x-DbozfGSRha4','x-DbEHm-qRu8p','x-Da6ZJufEfRA','x-Da1RgPkRtQB','x-Dal8OMGxzY-','x-DaeKDkcz4yu','x-DaRKENbB3vN','x-DaOvZQ7zjrm','x-DaB6FaIxVLv','x-DZnMxCpkd2E','x-DZYnFiMkdCv'] }] } }
      ]
    },
    {
      label: 'Graphics', reel: 'photo',
      reelPosts: GRAPHICS_REEL,
      children: [
        { label: 'Nostalgia & Noise', reelPosts: GRAPHICS_REEL, pod: { kind: 'gallery', title: 'Graphics', client: 'Nostalgia & Noise',
          brief: 'Flyers for every event, plus the features: interviews, research and trends.',
          sections: [
            { title: 'Flyers & announcements', posts: ['ph-dfnmjxggjpc', 'ph-dfgg1hdglpx', 'ph-df0fv05mvql', 'ph-ddut1ieit64', 'ph-dzwg8twdzbn', 'ph-dyabbh2iwbj', 'ph-dypg2wzflyz',
                    'ph-dabjw2iixxp', 'ph-dauc6mjay', 'ph-da0nta4cznj', 'ph-dzylsq1ibbs', 'ph-dx92yo3ibba', 'ph-dw7apmzddz9'] },
            { title: 'Interviews', posts: [] },
            { title: 'Research', posts: [] },
            { title: 'Trends', posts: [] } ] } },
        { label: 'STIMA', pod: { kind: 'soon', title: 'STIMA', brief: 'Coming soon.' } },
        { label: 'Beautyfor', pod: { kind: 'soon', title: 'Beautyfor', brief: 'Coming soon.' } }
      ]
    }
  ]
};

// THE HY LIFESTYLE: the personal side (from the Google Doc "The HY Life"). Drafts for Halston to edit.
// Halston sorted every Nostalgia & Noise post in the sorter (sorted.js). Her picks decide which spot each reviewed post sits in;
// posts she did not review (her own footage, Nostalgia Airways-only posts) stay where they were.
(function applySorted() {
  const S = window.SORTED; if (!S) return;
  const reviewed = new Set(S.reviewed);
  const pick = (id, old) => { const mine = S.spots[id] || []; return [...mine, ...(old || []).filter(k => !reviewed.has(k) && !mine.includes(k))]; };
  (function walk(node, path) {
    (node.children || []).forEach(ch => {
      const p = [...path, ch.label];
      if (ch.children) return walk(ch, p);
      const pod = ch.pod; if (!pod || pod.kind === 'feed' || pod.kind === 'soon') return;
      if (pod.sections) pod.sections.forEach(s => { s.posts = pick([...p, s.title].join(' › '), s.posts); });
      else pod.posts = pick(p.join(' › '), pod.posts);
    });
  })(window.WHEEL, []);
  Object.entries(S.views || {}).forEach(([k, v]) => { const p = window.POSTS[k]; if (p && !/views/.test(p.nums || '')) p.nums = [v.replace(/[^\d,.KkMm]/g, '') + ' views', p.nums].filter(Boolean).join(' · '); });
})();

// Interviews on the site: Musicians and DJs are one spot, and Tastemakers has three short chapters.
(function consolidateInterviews() {
  if (/_sorter/.test(location.pathname)) return;
  const iv = window.WHEEL.children.find(c => c.label === 'Interviews'); if (!iv) return;
  const mus = iv.children.find(c => c.label === 'Musicians'), djs = iv.children.find(c => c.label === 'DJs');
  if (mus && djs) {
    mus.label = mus.pod.title = 'Musicians & DJs';
    mus.pod.brief = 'The people behind the sound, before and after the show.';
    mus.pod.posts = [...new Set([...mus.pod.posts, ...djs.pod.posts])].filter(k => k !== 'my-dj');
    mus.pod.pin = ['ig-dco2ividqw']; // the Cameron McCloud post that went viral leads
    iv.children = iv.children.filter(c => c !== djs);
  }
  // Tastemakers is one section (no chapters), best posts first
  const tm = iv.children.find(c => c.label === 'Tastemakers');
  if (tm && tm.pod.sections) { tm.pod.posts = [...new Set(tm.pod.sections.flatMap(s => s.posts || []))]; delete tm.pod.sections; }
  // Marta lives in Artists; Rivian is event coverage
  if (tm) tm.pod.posts = [...tm.pod.posts.filter(k => !['nn-marta', 'nn-rivian'].includes(k)), 'x-DgieDSuhaX6']; // + STIMA founders (her first STIMA piece)
  const ugc = window.WHEEL.children.find(c => c.label === 'UGC');
  const cov = ugc && ugc.children.find(c => c.label === 'Event coverage');
  if (cov && !cov.pod.posts.includes('nn-rivian')) cov.pod.posts.push('nn-rivian');
})();

// Graphics has two chapters on the site: Flyers (event flyers and announcements) and Features (interview, research and trend carousels).
(function consolidateGraphics() {
  if (/_sorter/.test(location.pathname)) return;
  const g = window.WHEEL.children.find(c => c.label === 'Graphics'); if (!g) return;
  g.children.forEach(c => {
    const pod = c.pod; if (!pod || !pod.sections) return;
    const flyers = [], features = [];
    pod.sections.forEach(s => (s.posts || []).forEach(k => (/^Flyers/.test(s.title) ? flyers : features).push(k)));
    // Halston, Dec 9: the Art & Sports "parallels" post and "_______ lives here." sit in Flyers
    // (both also stay in their campaign recaps)
    const FLYERS = c.label === 'Nostalgia & Noise' ? ['ig-da0k8znm1o', 'ph-dzylsq1ibbs'] : [];
    flyers.unshift(...FLYERS);
    const feat = [...new Set(features)].filter(k => !FLYERS.includes(k));
    pod.sections = [{ title: 'Flyers', posts: [...new Set(flyers)].filter(k => !feat.includes(k)) }, { title: 'Features', posts: feat }];
  });
})();

// Every event campaign has two chapters: Rollout (everything before and around the event) → Event recap.
// The sorter keeps its detailed spots; the site folds them together here and shows each post only once per campaign.
(function consolidateCampaigns() {
  if (/_sorter/.test(location.pathname)) return;
  const CHAPTER = new Proxy({ 'Event recap': 'Event recap' }, { get: (o, t) => o[t] || 'Rollout' });
  const ORDER = ['Rollout', 'Event recap'];
  const MOVE = { 'x-DWH0jlpieul': 'Rollout' }; // Halston: the Garden Gallery Saturday-morning schedule is rollout, not recap
  const KEEP = ['Event recap', 'Rollout']; // a post tagged as a recap goes to Event recap
  const camps = (window.WHEEL.children.find(c => c.label === 'Event campaigns') || {}).children || [];
  camps.forEach(c => {
    const pod = c.pod; if (!pod || !pod.sections) return;
    const home = {};
    pod.sections.forEach(s => (s.posts || []).forEach(k => {
      const ch = CHAPTER[s.title] || s.title;
      if (!home[k] || KEEP.indexOf(ch) < KEEP.indexOf(home[k])) home[k] = ch;
    }));
    Object.keys(home).forEach(k => { if (MOVE[k]) home[k] = MOVE[k]; });
    const titles = [...ORDER, ...pod.sections.map(s => CHAPTER[s.title] || s.title).filter(t => !ORDER.includes(t))];
    pod.sections = [...new Set(titles)].map(t => ({ title: t, posts: Object.keys(home).filter(k => home[k] === t) }));
  });
  // the campaign is The Hangar Experience (Nostalgia Airways is the brand); renamed here so the sorter's saved spots still match
  const hangar = camps.find(c => c.label === 'Nostalgia Airways');
  if (hangar) { hangar.label = 'The Hangar Experience'; Object.assign(hangar.pod, { title: 'The Hangar Experience', client: 'Nostalgia Airways' }); }
  // Halston's role, where the venue was, and the partners ranked biggest name first (from the event captions on Instagram, Dec 8)
// one line per campaign: what it was + what she did (Halston, Dec 9: the old two-line version felt too long)
const ROLE = 'Creative direction, content and strategy by me.';
const ROLE2 = 'Content and strategy by me.'; // rollouts where she didn't creative direct a shoot
// [name, Instagram handle]; the handle finds the logo in media/logos/p/
const INFO = {
  'The Hangar Experience': { brief: '1,500+ passengers. 5 DJs. Zero turbulence. ' + ROLE, venue: 'Dallas Executive Airport', partners: [
    ['Jack Daniel’s', 'jackdaniels_us'], ['Stella Artois', 'stellaartois'], ['Corona', 'corona'], ['Bloom Nutrition', 'bloomsupps'],
    ['Manhattan Project\nBeer Co.', 'manhattanprojectbeer'], ['Spiked Ade', 'drinkspikedade'], ['Vamos', 'drinkvamos'], ['FK Body', 'fkbodyfit'],
    ['Gallery DeFi', 'gallerydefi'], ['Nosta', 'withnosta'], ['VVAULT', 'vaultvv']] },
  'Garden Gallery': { brief: 'Art in full bloom inside a 62,000 sq. ft. historic dock. ' + ROLE, venue: 'East Dock', partners: [ ['East Dock', 'east.dock'],
    ['vitaminwater', 'vitaminwater'], ['smartwater', 'smartwater'], ['Monaco', 'drinkmonaco'], ['Montucky Cold Snacks', 'montuckycoldsnacks'],
    ['Loverboy', 'drinkloverboy'], ['Elevate Coffee Trading', 'elevatecoffeetrading'], ['Kota Wellness', 'kota.wellness'], ['Tea Notes', 'teanotes.co']] },
  'Without White Walls': { brief: 'Where the crowd became the canvas. ' + ROLE, venue: 'Green Light Social', partners: [['Green Light Social', 'greenlightsocialdtx']] },
  'Studio Saturdays': { brief: 'Dallas’ creative community, one Saturday at a time. ' + ROLE2, venue: 'Nostalgia Studio', partners: [
    ['High Noon', 'highnoonsunsips'], ['Monaco', 'drinkmonaco'], ['Epic Western', 'epicwestern'], ['Four Corners Brewing', 'fcbrewing'],
    ['The Stewpot', 'stewpotdallas'], ['GPL House Series', 'gplhouseseries'], ['Studio Sessions', 'studiosessionsdtx'], ['VVAULT', 'vaultvv']] },
  'Art & Music Fair': { brief: 'Two days of live bands, DJs and art under one brewery roof. ' + ROLE2, venue: 'Four Corners Brewing', partners: [
    ['JD Sports', 'jdsportsus'], ['Four Corners Brewing', 'fcbrewing'], ['GPL House Series', 'gplhouseseries'], ['CD Club', 'cdclubuncut'],
    ['Courtesy Of', 'courtesy.of__'], ['While We’re Young', 'whilewereyoung____'], ['Astre', 'astre.is']] },
  'Summer on the Skyline': { brief: 'Open bar, poolside DJs and the whole skyline at the Thompson Hotel. ' + ROLE2, venue: 'Thompson Hotel Dallas', partners: [
    ['Tito’s Handmade Vodka', 'titosvodka'], ['LALO Tequila', 'lalospirits'], ['Thompson Dallas', 'thompsonhoteldallas'], ['SWMWR by Courtney', 'swmwrbycourtney']] },
  'Art & Sports': { brief: '11 of Dallas’ creatives and athletes on where art and sports meet, at Catbird. ' + ROLE2, venue: 'Catbird, Thompson Hotel Dallas', partners: [
    ['Thompson Dallas', 'thompsonhoteldallas'], ['Catbird', 'catbirddallas']] }
};
  camps.forEach(c => { if (INFO[c.label] && c.pod) Object.assign(c.pod, INFO[c.label]); });
})();

window.WHEEL_STYLE = {
  label: 'THE HY LIFESTYLE',
  children: [
    { label: 'My story', pod: { kind: 'soon', title: 'My story', brief: 'Coming soon.' } },
    { label: 'The HY Mindset', pod: { kind: 'soon', title: 'The HY Mindset', brief: 'A planner with guided affirmations and space to organize your thoughts. Coming soon.' } },
    { label: 'Blog', pod: { kind: 'soon', title: 'Blog', brief: 'Coming soon.' } },
    { label: 'Events', pod: { kind: 'soon', title: 'Events', brief: 'Bringing like-minded people together. Coming soon.' } }
  ]
};

// Top menu (always one click away, not on the wheel)
window.NAV = {
  children: [
    { label: 'About', pod: { kind: 'about', title: 'About' } },
    { label: 'Services', pod: { kind: 'services', title: 'Services' } },
    { label: "Let's work together", pod: { kind: 'contact', title: "Let's work together" } }
  ]
};

// Top menu on THE HY LIFESTYLE side
window.NAV_STYLE = {
  children: [
    { label: 'Join the movement', pod: { kind: 'join', title: 'Join the movement' } }
  ]
};

// Client logos shown at the top of each pod (drop files in media/logos/). Until a logo exists, the client name shows instead.
window.LOGOS = {
  'Nostalgia & Noise': 'media/logos/nostalgia-and-noise.svg', // her NN Box Logo (Desktop)
};

// Names shown on each post instead of the date (people first). Posts not listed show their caption.
window.NAMES = {
  'x-DcUf_uoxb8Q': 'Built for everyday',
  'x-Ddpf9G9kXeX': 'Game days',
  'x-Dcw0qXdRN3W': 'Night out',
  'x-DbrTiK5RFMJ': 'Blue & White drop',
  'x-DbozfGSRha4': 'New color teaser',
  'x-DbEHm-qRu8p': 'The Red Snapback',
  'x-Da6ZJufEfRA': 'Cream & Brown',
  'x-Da1RgPkRtQB': 'The everyday hat',
  'x-Dal8OMGxzY-': 'Black & Cream',
  'x-DaeKDkcz4yu': 'Red & White, USMNT',
  'x-DaRKENbB3vN': 'Game night',
  'x-DaOvZQ7zjrm': 'Summer restock',
  'x-DaB6FaIxVLv': 'Game time',
  'x-DZnMxCpkd2E': 'Restock day',
  'x-DZYnFiMkdCv': 'Restock teaser',
  'yt-VAJT3Ju5wRg': 'Daniel Allan',
  'yt-YzxOjjZzUzs': 'D.O.D',
  'yt-Kk3NBiappxA': 'Wuki',
  'yt-Re3KlBQhoxs': 'Ray Volpe',
  'yt-Am1j8PSXRGE': 'Trivecta',
  'yt-2yqSuoiY1I4': 'Big Gigantic',
  'yt-XwIPhfjKU34': 'Levity',
  'yt-8qOxLgYspZ4': 'YDG',
  'yt-ohzPEsVR6xc': 'Gryffin',
  'yt-P6AUUp6Mk9s': 'NIIKO X SWAE',
  'yt-8B5kwMiOdYs': 'James Hype',
  'yt-lqYSxFOiTnk': 'Subtronics',
  'yt-vf_vrGD8NWI': 'Skilah',
  'yt-FtftU0F_-HU': 'Grabbitz',
  'yt-JxM3iDK-ves': 'Sullivan King',
  'yt-CqmQda4Z-ZY': 'Cassian',
  'yt-EkZ1N0ei7TU': 'Devault',
  'yt-AiPb5eeXQpc': 'Loud Luxury',
  'x-DdRmLg8AdCa': 'SMU tailgates', 'x-DfC-WUVgNxB': 'Vodka Lemonade',
  'x-DgieDSuhaX6': 'STIMA',
  'ig-dcmxdhlbpx': 'Will von Bolton', 'ig-dcjl5wyizi9': 'Will von Bolton',
  'my-artist': 'Marta Suárez', 'my-cameron': 'Cameron McCloud', 'ig-dco2ividqw': 'Cameron McCloud',
  'nn-marta': 'Marta Suárez', 'nn-stanii': 'Teeyum Bastani', 'nn-jessica': 'Jessica Taylor', 'nn-nick': 'Nick Sanders',
  'nn-parkside': 'Parkside Portraits', 'nn-courtesyof': 'Courtesy Of',
  'ig-ddz1wocbsu': 'Vaibhav Velagapudi', 'ig-ddkvurrjrlb': 'Jayna Long', 'ig-ddpohqfizt': 'Tiara Unique Francois',
  'ig-deexnv2neya': 'Justin Brown', 'ig-deh6eqscfk': 'William Kale', 'ig-dekrrlmidbx': 'Adeline Woods',
  'ig-dco2ividqw': 'Cameron McCloud', 'ig-dcwuje6cz0l': 'Cure for Paranoia', 'my-cameron': 'Cameron McCloud',
  'ig-dzitskcca2i': '@rudeboyfinesse', 'ig-deaqz3gcabd': 'Billy White', 'my-fambo': 'FAMBO',
  'nn-gpl': 'GPL House Series', 'ig-dznrwszcc1r': 'A/Front',
  'ig-db5pnpndke': 'RaSun Kazadi', 'ph-da3v19xivgf': 'Alexandria Williams', 'ph-da3c0ddal': 'Tanoh “TK” Kpassagnon',
  'ph-da6jlksiakt': 'Hance Taplin', 'ph-da6wmidcxp4': 'MacKenzee “Golden” McDonald', 'ph-dxmva9xdekt': 'Nosheen Iqbal',
  'nn-rivian': 'Rivian', 'nn-rodeo': 'Second Rodeo Collective', 'ph-dw4yz4kaspj': 'Teeyum Bastani'
};

// Breakaway's Always On (YouTube): Halston did the interview prep for every artist (Dec 8, 2026)
(function alwaysOn() {
  const iv = window.WHEEL.children.find(c => c.label === 'Interviews'); if (!iv) return;
  iv.children.push({ label: 'Always On', pod: { kind: 'gallery', title: 'Always On', client: 'Breakaway · YouTube series',
    brief: 'I prepped every artist on the series: deep research, questions they\u2019d never been asked. Many called it the best interview they\u2019ve ever had.',
    posts: ['yt-VAJT3Ju5wRg','yt-YzxOjjZzUzs','yt-Kk3NBiappxA','yt-Re3KlBQhoxs','yt-Am1j8PSXRGE','yt-2yqSuoiY1I4','yt-XwIPhfjKU34','yt-8qOxLgYspZ4','yt-ohzPEsVR6xc','yt-P6AUUp6Mk9s','yt-8B5kwMiOdYs','yt-lqYSxFOiTnk','yt-vf_vrGD8NWI','yt-FtftU0F_-HU','yt-JxM3iDK-ves','yt-CqmQda4Z-ZY','yt-EkZ1N0ei7TU','yt-AiPb5eeXQpc'] } });
})();

// Wheel order (Halston, Dec 8): Social media management, Event campaigns, Interviews, then the rest
(function orderWheel() {
  const FIRST = ['Social media management', 'Event campaigns', 'Interviews'];
  const kids = window.WHEEL.children;
  window.WHEEL.children = [...FIRST.map(l => kids.find(c => c.label === l)).filter(Boolean), ...kids.filter(c => !FIRST.includes(c.label))];
})();

// Posts Halston marked "Not mine" on her numbers page (window.NOT_MINE, from views.js) come off the site.
(function dropNotMine() {
  if (/_sorter/.test(location.pathname)) return;
  const nm = new Set(window.NOT_MINE || []); if (!nm.size) return;
  const bad = k => { const p = window.POSTS[k]; return nm.has(k.replace(/^x-/, '')) || (p && nm.has(p.code)); };
  (function walk(node) {
    (node.children || []).forEach(ch => {
      if (ch.children) walk(ch);
      const pod = ch.pod; if (!pod) return;
      if (pod.posts) pod.posts = pod.posts.filter(k => !bad(k));
      if (pod.pin) pod.pin = pod.pin.filter(k => !bad(k));
      if (pod.sections) pod.sections.forEach(s => { if (s.posts) s.posts = s.posts.filter(k => !bad(k)); });
    });
  })(window.WHEEL);
  for (const tiles of Object.values(window.FEEDS || {})) for (let i = tiles.length - 1; i >= 0; i--) if (nm.has(tiles[i].c)) tiles.splice(i, 1);
})();
