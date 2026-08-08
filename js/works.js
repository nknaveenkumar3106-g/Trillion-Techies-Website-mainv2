// ==================== WORKS PAGE: CLIENT-BASED PORTFOLIO ====================
// Each client category shows the full client story plus the services we provide
// for them, followed by a grid of their real deliverables.

const WORKS_CLIENTS = {
  amcet: {
    name: 'AMCET',
    fullName: 'Annai Mira College of Engineering and Technology (AMCET)',
    logo: 'assets/Clients logo/AMCET.png',
    tagline: 'Media Production & Digital Visibility',
    showOnly: 'video',
    description:
      'We support the college by capturing important academic, cultural, and technical events through professional videography and high-quality video editing. In addition, we improve the institution\u2019s digital reach by implementing Search Engine Optimization (SEO) strategies for its media content.',
    services: ['Event Videography', 'Professional Video Editing', 'Media SEO Optimization']
  },
  amws: {
    name: 'AMWS',
    fullName: 'Annai Mira World School',
    logo: 'assets/Clients logo/Annai mira world school.png',
    tagline: 'Admissions Marketing & Content Strategy',
    showOnly: 'video',
    description:
      'For Annai Mira World School, we create compelling promotional content that strengthens the school\u2019s admission campaigns. Through strategic storytelling and professional video production, we help communicate the school\u2019s values, facilities, and educational excellence to prospective parents.',
    services: ['Admission Campaign Content Writing', 'Promotional Video Production', 'Video Editing']
  },
  rbmhss: {
    name: 'RBMHSS',
    fullName: 'Rathinagiri Bageerathan Matric Higher Secondary School',
    logo: 'assets/Clients logo/RBMHS.jpeg',
    tagline: 'Complete Digital Marketing Partner',
    posterRatio: '3/4',
    description:
      'Trillion Techies serves as the school\u2019s dedicated digital marketing partner, managing its entire online communication strategy. From planning creative campaigns and producing engaging visual content to handling social media platforms, we help strengthen the school\u2019s digital identity and community engagement.',
    services: ['Social Media Management', 'Digital Marketing Strategy', 'Content Writing', 'Professional Videography', 'Video Editing', 'Creative Campaign Planning', 'Branding & Digital Presence']
  },
  sspl: {
    name: 'SSPL',
    fullName: 'Starvik Solutions Pvt Ltd',
    logo: 'assets/Clients logo/Starvik solutions.jpeg',
    tagline: 'Complete Digital Branding & Technology Partner',
    showOnly: 'video',
    description:
      'Trillion Techies manages Starvik Solutions\u2019 complete digital presence by building a strong and consistent brand identity across multiple platforms. Our team develops engaging content, manages social media, enhances online visibility, and creates professional visual content. We also designed and developed a customized education web application to support their digital learning initiatives.',
    services: ['Personal Branding', 'Company Branding & Online Visibility', 'Social Media Management', 'Education Web Application Development', 'Content Writing', 'Videography', 'Video Editing']
  },
  yi: {
    name: 'Young Indians',
    fullName: 'Young Indians (Yi)',
    logo: 'assets/Clients logo/Yi - white logo hq .png',
    tagline: 'National Event Digital Media Handling',
    showOnly: 'video',
    maxShow: 3,
    description:
      'We provided digital media support for the Environmental Climate Change Summit 2026, a national-level initiative organized by Young Indians. Our team managed social media communication, designed engaging digital content, and amplified the event\u2019s online reach through strategic campaigns and timely content distribution.',
    services: ['Social Media Management', 'Event Promotion', 'Digital Content Creation', 'Creative Design', 'Online Campaign Support', 'Brand Visibility Enhancement']
  }
};

const IG_POST_URL = 'https://www.instagram.com/p/';
const IG_REEL_URL = 'https://www.instagram.com/reel/';
const IG_TRACKING = '?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==';

const WORKS = [
  // --- Graphic Design ---
  { type: 'graphic', client: 'amcet', title: 'IDC Event',
    desc: 'Logo, palette, and social templates designed for a campus event launch.',
    tags: ['Canva', 'Branding'], link: IG_POST_URL + 'DVlgG7nEk6v/?hl=en' },
  { type: 'graphic', client: 'amcet', title: 'IDC Poster',
    desc: 'Event poster collection exploring bold color and layout systems.',
    tags: ['Canva', 'Print'], link: IG_POST_URL + 'DPs6gZBEtco/' + IG_TRACKING },
  { type: 'graphic', client: 'rbmhss', title: 'Friendship Day Poster',
    desc: 'Creative visual identity exploration with bold typography and color systems.',
    tags: ['Adobe Photoshop', 'IG Poster'], link: 'https://www.instagram.com/p/DbhctpRqyow/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    img: 'assets/Poster/friendshipday.jpg' },
  { type: 'graphic', client: 'rbmhss', title: 'Hiroshima Day Poster',
    desc: 'Event poster collection exploring bold color and layout systems.',
    tags: ['Graphic Design', 'Print'], link: 'https://www.instagram.com/p/DbqyeWbKvMX/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    img: 'assets/Poster/HiroshimaDay_02.png' },
  { type: 'graphic', client: 'rbmhss', title: 'Handloom Day Poster',
    desc: 'Event visual design with striking composition and layered graphics.',
    tags: ['Canva', 'Print'], link: 'https://www.instagram.com/p/DbuPP3XRXJQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    img: 'assets/Poster/National Handloom day.png' },
  { type: 'graphic', client: 'sspl', title: 'Online Event Design',
    desc: 'Product and brand mockup design with realistic presentation layouts.',
    tags: ['Canva', 'IG Poster'], link: IG_POST_URL + 'DPI7rxfCW2Y/' + IG_TRACKING },
  { type: 'graphic', client: 'yi', title: 'Coming Soon Poster',
    desc: 'Illustrative poster artwork blending typography and motion graphics.',
    tags: ['Adobe Photoshop', 'IG Poster'], link: IG_POST_URL + 'DTvOGyoku63/' + IG_TRACKING },

  // --- Reels ---
  { type: 'video', kind: 'reel', client: 'amcet', title: 'Workshop Event Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels'], link: 'https://www.instagram.com/reel/Da0TfIEv7VY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=='},
  { type: 'video', kind: 'reel', client: 'amcet', title: 'Nexus 24hrs Hackathon Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels'], link:  'https://www.instagram.com/reel/DUho6Bqj_zY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { type: 'video', kind: 'reel', client: 'amws', title: 'First Day of School Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels'], link: 'https://www.instagram.com/reel/DWYJDkBgGqD/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { type: 'video', kind: 'reel', client: 'amws', title: 'Admissions Campaign Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels'], link: 'https://www.instagram.com/reel/DWRGwhAgZeg/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { type: 'video', kind: 'reel', client: 'rbmhss', title: 'Vidyarambham Ceremony Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels', 'Videography'], link: 'https://www.instagram.com/reel/DZvG2WyBeBy/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { type: 'video', kind: 'reel', client: 'rbmhss', title: 'RBM FM 98.7 Series',
    desc: 'Short-form Instagram reel',
    tags: ['Video Editing', 'Reels', 'Content Writing'], link: 'https://www.instagram.com/reel/DbqMjPSKLcn/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=='  },
  { type: 'video', kind: 'reel', client: 'rbmhss', title: 'School Admissions Campaign',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels', 'Videography'], link: 'https://www.instagram.com/reel/DXTRg6XimZX/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=='},
  { type: 'video', kind: 'reel', client: 'amws', title: 'First Day of School Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels', 'Videography'], link: 'https://www.instagram.com/reel/DWL6hWrgad8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=='},
  { type: 'video', kind: 'reel', client: 'yi', title: 'National Summit Full Coverage',
    desc: 'Short-form Instagram reel with snappy cuts.',
    tags: ['Video Editing', 'Reels'], link: 'https://www.instagram.com/reel/DakP2FGO8P2/?hl=en' },

  // --- Long Video (YouTube edits) ---
  { type: 'video', kind: 'edit', client: 'sspl', title: 'Long format cinematic video edit',
    desc: 'Story-driven cinematic video edit cut to the beat.',
    tags: ['Video Editing', 'Long Video'], link: 'https://youtu.be/YPkPyG_csJI?si=FgwGo3iaew6tNEve', videoId: 'YPkPyG_csJI' },
  { type: 'video', kind: 'edit', client: 'sspl', title: 'Long format cinematic video edit',
    desc: 'Story-driven cinematic video edit cut to the beat.',
    tags: ['Video Editing', 'Long Video'], link: 'https://youtu.be/xnxgaU6vFTI?si=DDUsKH0E2IwgTSWV', videoId: 'bfbFTqsSUtE' },
  { type: 'video', kind: 'edit', client: 'sspl', title: 'Cinematic Studio Setups Video',
    desc: 'Story-driven cinematic video edit cut to the beat.',
    tags: ['Video Editing', 'Long Video'], link: 'https://youtu.be/wCKIfTBN2EY?si=dhwaR1H9h5tiHjgh', videoId: 'wCKIfTBN2EY' },
  { type: 'video', kind: 'edit', client: 'sspl', title: 'Cinematic Studio Setups Video',
    desc: 'Story-driven cinematic video edit cut to the beat.',
    tags: ['Video Editing', 'Long Video'], link: 'https://youtu.be/bfbFTqsSUtE?si=gCObM3iHutIak_Mb', videoId: 'zu4EiJ1tkR4' },

  // --- Glimpse edits ---
  // { type: 'video', kind: 'glimpse', client: 'yi', title: 'Glimpse Edit 1',
  //   desc: 'Short glimpse edit with quick cuts.',
  //   tags: ['Video Editing', 'Glimpse'], link: IG_REEL_URL + 'DW8xaoYT5OQ/' + IG_TRACKING },
  // { type: 'video', kind: 'glimpse', client: 'yi', title: 'Glimpse Edit 2',
  //   desc: 'Short glimpse edit with quick cuts.',
  //   tags: ['Video Editing', 'Glimpse'], link: IG_REEL_URL + 'DVlnadCjxTc/' + IG_TRACKING },
  // { type: 'video', kind: 'glimpse', client: 'yi', title: 'Glimpse Edit 3',
  //   desc: 'Short glimpse edit with quick cuts.',
  //   tags: ['Video Editing', 'Glimpse'], link: IG_REEL_URL + 'DVGrTtvD-vM/' + IG_TRACKING },
  // { type: 'video', kind: 'glimpse', client: 'yi', title: 'Glimpse Edit 4',
  //   desc: 'Short glimpse edit with quick cuts.',
  //   tags: ['Video Editing', 'Glimpse'], link: IG_REEL_URL + 'DU8BaAoklwb/' + IG_TRACKING }
];

const ICON_INSTAGRAM =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-1.15.05-1.77.24-2.19.4-.55.22-.94.47-1.35.88-.41.41-.66.8-.88 1.35-.16.42-.35 1.04-.4 2.19C2.36 10.48 2.35 10.85 2.35 14s.01 3.52.07 4.76c.05 1.15.24 1.77.4 2.19.22.55.47.94.88 1.35.41.41.8.66 1.35.88.42.16 1.04.35 2.19.4 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.15-.05 1.77-.24 2.19-.4.55-.22.94-.47 1.35-.88.41-.41.66-.8.88-1.35.16-.42.35-1.04.4-2.19.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.15-.24-1.77-.4-2.19a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.42-.16-1.04-.35-2.19-.4C15.52 4.01 15.15 4 12 4zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06zm0 8.14A3.2 3.2 0 1 0 8.8 12 3.2 3.2 0 0 0 12 15.2zm6.34-8.36a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15z"/></svg>';

const ICON_YOUTUBE =
  '<svg viewBox="0 0 24 24" class="yt-icon" aria-hidden="true"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (ch) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[ch];
  });
}

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join('');
}

function buildWorksCard(item, index) {
  const stagger = 'stagger-' + Math.min(index + 1, 3);
  const tags = item.tags.map(function (t) { return '<span>' + escapeHTML(t) + '</span>'; }).join('');

  if (item.type === 'graphic') {
    const client = WORKS_CLIENTS[item.client];
    const ratio = client.posterRatio ? ';aspect-ratio:' + client.posterRatio : '';
    const image = item.img
      ? item.img.replace(/ /g, '%20')
      : 'https://placehold.co/600x750/1A1A1A/FDC634?text=' + encodeURIComponent(item.title);
    return (
      '<article class="work-card reveal ' + stagger + '">' +
        '<a class="work-preview" href="' + item.link + '" target="_blank" rel="noopener" ' +
          'style="background-image:url(\'' + image + '\');background-size:cover;background-position:center' + ratio + ';">' +
          '<span class="work-preview__tag">Graphic</span>' +
        '</a>' +
        '<h3>' + escapeHTML(item.title) + '</h3>' +
        '<p class="work-desc">' + escapeHTML(item.desc) + '</p>' +
        '<div class="card-tags">' + tags + '</div>' +
        '<a class="card-repo" href="' + item.link + '" target="_blank" rel="noopener">' + ICON_INSTAGRAM + ' View Post</a>' +
      '</article>'
    );
  }

  if (item.kind === 'edit') {
    return (
      '<article class="work-card reveal ' + stagger + '">' +
        '<div class="work-video">' +
          '<iframe src="https://www.youtube-nocookie.com/embed/' + item.videoId + '" title="YouTube video edit" ' +
            'frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
        '</div>' +
        '<h3>' + escapeHTML(item.title) + '</h3>' +
        '<p class="work-desc">' + escapeHTML(item.desc) + '</p>' +
        '<div class="card-tags">' + tags + '</div>' +
        '<a class="card-repo" href="' + item.link + '" target="_blank" rel="noopener">' + ICON_YOUTUBE + ' View on YouTube</a>' +
      '</article>'
    );
  }

  const label = item.kind === 'glimpse' ? 'Glimpse' : 'Reels';
  return (
    '<article class="work-card reveal ' + stagger + '">' +
      '<a class="work-preview work-preview--video work-preview--reel" href="' + item.link + '" target="_blank" rel="noopener">' +
        '<span class="work-preview__tag">' + label + '</span>' +
        '<span class="play-badge">&#9658;</span>' +
      '</a>' +
      '<h3>' + escapeHTML(item.title) + '</h3>' +
      '<p class="work-desc">' + escapeHTML(item.desc) + '</p>' +
      '<div class="card-tags">' + tags + '</div>' +
      '<a class="card-repo" href="' + item.link + '" target="_blank" rel="noopener">' + ICON_INSTAGRAM + ' View Post</a>' +
    '</article>'
  );
}

function renderWorksPanel() {
  const client = WORKS_CLIENTS[currentClient];
  document.getElementById('panel-logo').innerHTML = client.logo
    ? '<img src="' + client.logo + '" alt="' + escapeHTML(client.fullName) + '">'
    : '<span>' + initials(client.name) + '</span>';
  document.getElementById('panel-name').textContent = client.fullName;
  document.getElementById('panel-tagline').textContent = client.tagline;
  document.getElementById('panel-desc').textContent = client.description;
  document.getElementById('panel-services').innerHTML = client.services
    .map(function (s) { return '<span class="client-service-chip">' + escapeHTML(s) + '</span>'; })
    .join('');
}

function renderWorksGrid() {
  const client = WORKS_CLIENTS[currentClient];
  const items = WORKS.filter(function (w) {
    return w.client === currentClient && (!client.showOnly || w.type === client.showOnly);
  });
  const visibleItems = client.maxShow ? items.slice(0, client.maxShow) : items;
  const grid = document.getElementById('work-grid');
  const empty = document.getElementById('works-empty');
  const count = document.getElementById('works-count');

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    count.textContent = '0 projects';
    return;
  }

  empty.style.display = 'none';
  grid.innerHTML = visibleItems.map(buildWorksCard).join('');
  count.textContent = visibleItems.length + (visibleItems.length === 1 ? ' project' : ' projects');

  if (typeof revealOnScroll === 'function') {
    setTimeout(revealOnScroll, 120);
  }
}

let currentClient = 'amcet';

function updateWorksState() {
  const subFilters = document.querySelectorAll('#work-subfilters .filter-btn.sub');

  subFilters.forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.filter === currentClient);
  });

  renderWorksPanel();
  renderWorksGrid();
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('#work-subfilters .filter-btn.sub').forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentClient = btn.dataset.filter;
      updateWorksState();
    });
  });

  updateWorksState();
});
