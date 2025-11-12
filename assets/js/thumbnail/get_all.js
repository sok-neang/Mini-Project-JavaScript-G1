(function () {
  const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
  const authToken = localStorage.getItem('token');

  const articlesContainer = document.getElementById('articles-container');
  const paginationInfo = document.getElementById('pagination-info');

  // state
  let state = { page: 1, per_page: 12, total: null, loading: false };

  function getArticles({ page = 1, per_page = 12 } = {}) {
    const params = new URLSearchParams({
      _page: String(page),
      _per_page: String(per_page)
    });

    const headers = { 'Content-Type': 'application/json' };
    if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

    return fetch(`${BASE_URL}/articles?${params.toString()}`, { method: 'GET', headers })
      .then(res => {
        const status = { ok: res.ok, code: res.status, text: res.statusText };
        return res.text().then(text => ({ text, status }));
      })
      .then(({ text, status }) => {
        let payload = null;
        try { payload = text ? JSON.parse(text) : null; } catch (e) { payload = text; }

        if (!status.ok) {
          const err = new Error(`HTTP ${status.code} ${status.text}`);
          err.payload = payload;
          throw err;
        }

        // Normalize to list + optional total
        let list = [];
        if (Array.isArray(payload)) list = payload;
        else if (payload && typeof payload === 'object') {
          const candidates = [
            payload.articles, payload.data, payload.items, payload.results, payload.rows, payload.docs,
            payload?.data?.items, payload?.payload?.items
          ];
          for (const c of candidates) if (Array.isArray(c)) { list = c; break; }

          if (!list.length) {
            const numericKeys = Object.keys(payload).filter(k => /^\d+$/.test(k));
            if (numericKeys.length) list = numericKeys.map(k => payload[k]);
          }
        }

        const total = payload && (payload.total || payload.count || payload.meta?.total || payload.meta?.totalItems) || null;
        return { list, total: total ? Number(total) : null, raw: payload };
      });
  }

  function createCard(article) {
    const col = document.createElement('div');
    col.className = 'col-md-3';

    const card = document.createElement('div');
    card.className = 'card border-0 shadow-sm h-100 cursor-pointer';
    card.style.transition = 'transform 0.15s ease';
    card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-4px)');
    card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0)');

    const img = document.createElement('img');
    img.className = 'card-img-top';
    img.loading = 'lazy';
    img.src = article.thumbnail_url || article.thumbnail || article.image || '/assets/images/logo.png';
    img.alt = article.title || 'Article image';
    img.style.objectFit = 'cover';
    img.style.height = '160px';

    const body = document.createElement('div');
    body.className = 'card-body d-flex flex-column';

    const h6 = document.createElement('h6');
    h6.className = 'fw-semibold';
    h6.textContent = article.title || 'Untitled';

    const p = document.createElement('p');
    p.className = 'flex-grow-1 text-muted small';
    const raw = article.content || article.summary || article.description || '';
    const textOnly = (typeof raw === 'string') ? raw.replace(/(<([^>]+)>)/gi, '') : '';
    p.textContent = textOnly.slice(0, 140);

    const footer = document.createElement('div');
    footer.className = 'd-flex align-items-center mt-2';

    const avatar = document.createElement('img');
    avatar.className = 'rounded-circle';
    avatar.src = article.author_avatar || article.authorImage || '/assets/images/user.png';
    avatar.alt = article.author_name || 'Author';
    avatar.style.width = '36px';
    avatar.style.height = '36px';
    avatar.style.objectFit = 'cover';
    avatar.style.marginRight = '8px';

    const author = document.createElement('div');
    author.className = 'small';
    author.textContent = article.author_name || article.author || 'Unknown';

    const dateEl = document.createElement('div');
    dateEl.className = 'text-muted small ms-auto';
    const dateVal = article.createdAt || article.created_at || article.publishedAt || article.published_at;
    dateEl.textContent = dateVal ? new Date(dateVal).toLocaleString() : '';

    footer.appendChild(avatar);
    footer.appendChild(author);
    footer.appendChild(dateEl);

    body.appendChild(h6);
    body.appendChild(p);
    body.appendChild(footer);

    card.appendChild(img);
    card.appendChild(body);

    // click navigates to article detail - adjust path if needed
    card.addEventListener('click', () => {
      const id = encodeURIComponent(article.id ?? article._id ?? '');
      if (id) window.location.href = `article.html?id=${id}`;
    });

    col.appendChild(card);
    return col;
  }

  // inject basic prev/next controls into paginationInfo container if not present
  function ensurePaginationControls() {
    // wipe existing controls area
    paginationInfo.innerHTML = '';

    const left = document.createElement('div');
    left.style.display = 'flex';
    left.style.alignItems = 'center';
    left.style.gap = '8px';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'btn btn-sm btn-outline-secondary';
    prevBtn.textContent = 'Prev';
    prevBtn.disabled = true;
    prevBtn.addEventListener('click', () => {
      if (state.page > 1) {
        state.page -= 1;
        loadArticles();
      }
    });

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-sm btn-outline-secondary';
    nextBtn.textContent = 'Next';
    nextBtn.disabled = true;
    nextBtn.addEventListener('click', () => {
      // if total known, prevent overflow
      if (state.total) {
        const max = Math.max(1, Math.ceil(state.total / state.per_page));
        if (state.page < max) { state.page += 1; loadArticles(); }
      } else {
        state.page += 1; loadArticles();
      }
    });

    const info = document.createElement('small');
    info.className = 'text-muted';
    info.id = '__dash_page_info';
    info.textContent = `Showing 0 entries`;

    left.appendChild(prevBtn);
    left.appendChild(nextBtn);

    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.justifyContent = 'space-between';
    container.style.alignItems = 'center';
    container.style.width = '100%';

    const leftWrap = document.createElement('div');
    leftWrap.appendChild(left);

    const rightWrap = document.createElement('div');
    rightWrap.appendChild(info);

    container.appendChild(leftWrap);
    container.appendChild(rightWrap);

    paginationInfo.appendChild(container);

    // expose buttons to state for UI updates
    state._prevBtn = prevBtn;
    state._nextBtn = nextBtn;
    state._infoEl = info;
  }

  function updatePaginationUi() {
    const prevBtn = state._prevBtn;
    const nextBtn = state._nextBtn;
    const info = state._infoEl;

    prevBtn.disabled = state.page <= 1;
    if (state.total) {
      const max = Math.max(1, Math.ceil(state.total / state.per_page));
      nextBtn.disabled = state.page >= max;
      const from = (state.page - 1) * state.per_page + 1;
      const to = Math.min(state.total, state.page * state.per_page);
      info.textContent = `Showing ${from} - ${to} of ${state.total} entries`;
    } else {
      nextBtn.disabled = false;
      info.textContent = `Page ${state.page} (per_page ${state.per_page})`;
    }
  }

  function loadArticles() {
    if (!articlesContainer) return console.warn('articles container missing');
    state.loading = true;
    // show skeleton-ish loader
    articlesContainer.innerHTML = '<div class="col-12 text-center text-muted py-5">Loading articles…</div>';

    getArticles({ page: state.page, per_page: state.per_page })
      .then(({ list, total }) => {
        state.loading = false;
        state.total = total;
        // render
        articlesContainer.innerHTML = ''; // clear
        if (!list || !list.length) {
          articlesContainer.innerHTML = '<div class="col-12 text-center text-muted py-5">No articles found.</div>';
        } else {
          const fragment = document.createDocumentFragment();
          list.forEach(article => {
            fragment.appendChild(createCard(article));
          });
          articlesContainer.appendChild(fragment);
        }
        updatePaginationUi();
      })
      .catch(err => {
        state.loading = false;
        console.error('Error loading articles', err);
        articlesContainer.innerHTML = `<div class="col-12 text-center text-danger py-5">Failed to load articles. Check console.</div>`;
        if (state._infoEl) state._infoEl.textContent = 'Failed to load articles';
      });
  }

  // init
  document.addEventListener('DOMContentLoaded', function () {
    ensurePaginationControls();
    loadArticles();
  });

})();