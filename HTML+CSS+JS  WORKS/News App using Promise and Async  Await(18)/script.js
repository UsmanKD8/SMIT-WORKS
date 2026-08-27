let currentType = 'general';
let currentKey = 'world';
let currentRelationTag = 'All Bilateral Corridors';
let currentSearch = '';
let countdown = 30;
let timerInterval = null;

const newsGrid = document.getElementById('newsGrid');
const loader = document.getElementById('loader');
const sectionHeading = document.getElementById('sectionHeading');
const relationTag = document.getElementById('relationTag');
const articleCount = document.getElementById('articleCount');
const lastSyncTime = document.getElementById('lastSyncTime');
const refreshTimer = document.getElementById('refreshTimer');
const manualRefreshBtn = document.getElementById('manualRefreshBtn');
const searchInput = document.getElementById('searchInput');
const categoryPills = document.querySelectorAll('.cat-pill');

// Real-time Feeds mapped to Global & Bilateral Relation Streams
const STREAMS = {
  // Global Topics
  world: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
    image: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=600&q=80',
    title: 'Global Headlines & Diplomatic Affairs'
  },
  technology: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    title: 'Global Tech, AI & Cyber Geopolitics'
  },
  economy: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Economy.xml',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    title: 'International Markets, Inflation & Global Trade'
  },

  // US & Country-Specific Bilateral Relations
  china: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml',
    filterKeywords: ['china', 'beijing', 'taiwan', 'tariff', 'trade war', 'xi jinping', 'chips', 'sanction', 'indo-pacific'],
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=600&q=80',
    title: 'US-China Relations (Trade Wars, Technology Bans & Military Deterrence)'
  },
  russia: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml',
    filterKeywords: ['russia', 'moscow', 'ukraine', 'putin', 'sanctions', 'nato', 'nuclear', 'kremlin'],
    image: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=600&q=80',
    title: 'US-Russia Dynamics (NATO Frontier, Sanctions & Geopolitical Tensions)'
  },
  southasia: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml',
    filterKeywords: ['pakistan', 'india', 'imf', 'south asia', 'delhi', 'islamabad', 'modi', 'trade'],
    image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80',
    title: 'US-Pakistan & India Relations (IMF Aid, Quad Ties, Counter-Terrorism & Trade)'
  },
  mideast: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/MiddleEast.xml',
    filterKeywords: ['israel', 'gaza', 'iran', 'saudi', 'oil', 'red sea', 'houthis', 'syria', 'middle east'],
    image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=600&q=80',
    title: 'US-Middle East Corridor (Energy Security, Treaties & Defense Coalitions)'
  },
  europe: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml',
    filterKeywords: ['nato', 'european union', 'eu', 'germany', 'uk', 'france', 'alliance', 'brussels'],
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80',
    title: 'US-European Union Alliance (NATO Readiness, Defense Budgets & Bilateral Commerce)'
  },
  latam: {
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Americas.xml',
    filterKeywords: ['mexico', 'border', 'immigration', 'brazil', 'latin america', 'cartel', 'trade pact'],
    image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80',
    title: 'US-Latin America Dynamics (Border Treaties, Nearshoring & Economic Pacts)'
  }
};

// Async live fetch function
async function fetchNewsStream(key = 'world', type = 'general', search = '') {
  showLoader(true);
  manualRefreshBtn.classList.add('spinning');

  const streamConfig = STREAMS[key] || STREAMS.world;
  sectionHeading.textContent = streamConfig.title;

  try {
    const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(streamConfig.url)}&t=${Date.now()}`;
    const response = await fetch(endpoint);
    
    if (!response.ok) throw new Error('Live broadcast unreachable');

    const data = await response.json();
    let articles = data.items || [];

    // Filter country relation topics
    if (type === 'relation' && streamConfig.filterKeywords) {
      const keywords = streamConfig.filterKeywords;
      const filtered = articles.filter(art => {
        const text = `${art.title} ${art.description}`.toLowerCase();
        return keywords.some(kw => text.includes(kw));
      });
      // Fallback if specific filtered batch is small
      articles = filtered.length > 0 ? filtered : articles.slice(0, 10);
    }

    // Filter search queries
    if (search) {
      const query = search.toLowerCase();
      articles = articles.filter(art => 
        (art.title && art.title.toLowerCase().includes(query)) ||
        (art.description && art.description.toLowerCase().includes(query))
      );
    }

    if (articles.length > 0) {
      renderArticles(articles, streamConfig.image);
      lastSyncTime.textContent = `Live diplomatic wire updated at ${new Date().toLocaleTimeString()}`;
    } else {
      renderEmptyState('No updates found for this specific query.');
    }
  } catch (err) {
    console.warn('Realtime fetch warning:', err.message);
    renderEmptyState('Re-establishing satellite news feed...');
  } finally {
    showLoader(false);
    manualRefreshBtn.classList.remove('spinning');
    resetAutoRefreshTimer();
  }
}

// Render dynamic cards
function renderArticles(articles, defaultThumb) {
  articleCount.textContent = `Streaming ${articles.length} verified dispatches`;

  newsGrid.innerHTML = articles.map(art => {
    const img = art.thumbnail || (art.enclosure && art.enclosure.link) || defaultThumb;
    const cleanDesc = art.description ? art.description.replace(/<[^>]*>?/gm, '').trim() : 'Review official report link for full details.';
    const dateStr = art.pubDate ? new Date(art.pubDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }) : 'Live Wire';

    return `
      <article class="news-card">
        <div class="news-thumb">
          <img src="${img}" alt="${escapeHtml(art.title)}" loading="lazy" onerror="this.src='${defaultThumb}'">
          <span class="source-tag">${escapeHtml(art.author || 'Global Desk')}</span>
        </div>
        <div class="news-body">
          <span class="published-date"><i class="fa-regular fa-clock"></i> ${dateStr}</span>
          <h3 class="news-title">${escapeHtml(art.title)}</h3>
          <p class="news-desc">${escapeHtml(cleanDesc)}</p>
          <a href="${art.link}" target="_blank" rel="noopener noreferrer" class="read-more-btn">
            Full Intelligence Report <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </article>
    `;
  }).join('');
}

function renderEmptyState(message) {
  articleCount.textContent = '0 dispatches';
  newsGrid.innerHTML = `
    <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #64748b;">
      <i class="fa-solid fa-globe" style="font-size: 38px; margin-bottom: 12px; display: block; color:#94a3b8;"></i>
      <p>${message}</p>
    </div>
  `;
}

function showLoader(isLoading) {
  loader.classList.toggle('active', isLoading);
  if (isLoading) newsGrid.innerHTML = '';
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 30s auto-refresh
function resetAutoRefreshTimer() {
  clearInterval(timerInterval);
  countdown = 30;
  refreshTimer.textContent = `Auto-sync: ${countdown}s`;

  timerInterval = setInterval(() => {
    countdown--;
    refreshTimer.textContent = `Auto-sync: ${countdown}s`;
    if (countdown <= 0) {
      clearInterval(timerInterval);
      fetchNewsStream(currentKey, currentType, currentSearch);
    }
  }, 1000);
}

// Category and Relations Pill Switching
categoryPills.forEach(pill => {
  pill.addEventListener('click', () => {
    categoryPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    currentType = pill.getAttribute('data-type');
    currentKey = pill.getAttribute('data-key');
    currentRelationTag = pill.getAttribute('data-tag') || 'Global Stream';
    relationTag.textContent = currentRelationTag;

    currentSearch = '';
    searchInput.value = '';
    fetchNewsStream(currentKey, currentType);
  });
});

// Manual refresh click
manualRefreshBtn.addEventListener('click', () => {
  fetchNewsStream(currentKey, currentType, currentSearch);
});

// Search debounce
let searchDebounce;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchDebounce);
  const term = e.target.value.trim();

  searchDebounce = setTimeout(() => {
    currentSearch = term;
    fetchNewsStream(currentKey, currentType, currentSearch);
  }, 400);
});

// Initialization
fetchNewsStream(currentKey, currentType);