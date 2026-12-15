import {
  items,
  teas,
  teaIds,
  ingredients,
  plants,
  brief,
  collections,
  wares,
  wareGroups,
  wareGroup,
  formatOf,
  packOptions,
} from './catalog.js';
import { btn, icon, clean, img, productArt, stepper, blendArt } from './markup.js';
import { scenes, sources, leafPhotos } from './credits.js';
import { meets, tastingSamples, sampleName } from './meetings.js';
import { recipe, recipeText } from './blend.js';

// Shared dialogs, cart and storage are bound once for the lifetime of the layout.
export function mountShop(router, setDraft, setTickets, setFilter) {
  const listeners = new AbortController();
  const { signal } = listeners;
  let activeFilter = 0,
    page = '',
    selection = [],
    mix = {},
    currentProduct,
    quantity = 1,
    showLab = false;
  function go(path) {
    popup.close();
    router.push('/' + path + '/');
  }
  function openProduct(p) {
    go(p.path);
  }
  function setBlend(ids, ratios) {
    setDraft(recipe(ids, ratios));
    go('custom');
  }
  function events(filter) {
    activeFilter = filter;
    setFilter(filter);
    setTickets([...shelf.tickets]);
  }
  const playback = () => document.dispatchEvent(new Event('geum:dialog'));
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const popup = $('#popup'),
    storageKey = 'geum.tea.demo.v4';
  let shelf = { blends: [], tickets: [] },
    persistent = true;
  try {
    const current = localStorage.getItem(storageKey);
    const saved = JSON.parse(current || localStorage.getItem('geumsan.tea.demo.v3'));
    if (Array.isArray(saved?.blends) && Array.isArray(saved?.tickets)) {
      // Old IDs 2 to 13 referred to fruit and classic tea before the herb collection expanded.
      if (!current)
        saved.blends.forEach((b) => {
          b.items = b.items.map((i) => (i < 2 ? i : i + 6));
        });
      shelf = saved;
    }
  } catch {
    persistent = false;
  }
  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(shelf));
      persistent = true;
    } catch {
      persistent = false;
    }
  }
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const masthead = $('#top');
  let scrollAnchor = 0;
  function header() {
    const y = Math.max(0, scrollY);
    masthead.classList.toggle('pinned', y > 34);
    if (page !== 'main' || y <= 44) {
      masthead.classList.remove('nav-hidden');
      scrollAnchor = y;
      return;
    }
    if (popup.open) return;
    // Ignore small changes of direction from touch and trackpad inertia.
    const dy = y - scrollAnchor;
    if (dy >= 14 || dy <= -8) {
      masthead.classList.toggle('nav-hidden', dy > 0);
      scrollAnchor = y;
    }
  }
  masthead.addEventListener(
    'focusin',
    () => {
      masthead.classList.remove('nav-hidden');
      scrollAnchor = Math.max(0, scrollY);
    },
    { signal },
  );
  const names = teas.map((t) => t[3]);
  // Play a single, reversible 3D lid movement. The crisp stills also work
  // on devices without animation support and with reduced motion enabled.
  const lidMotion = new WeakMap();
  function moveLid(card, opening) {
    const film = $('.tin-film img', card);
    if (!film || reduced.matches || !film.complete || !film.naturalWidth) return;
    const pack = film.closest('.tin-view');
    const grid = 4;
    let state = lidMotion.get(card);
    if (!state) {
      state = { p: opening ? 0 : 1, goal: opening ? 1 : 0, last: performance.now(), frame: 0 };
      lidMotion.set(card, state);
    }
    state.goal = opening ? 1 : 0;
    if (state.frame) return;
    function draw(time) {
      state.frame = 0;
      const diff = Math.min(55, Math.max(0, time - state.last));
      state.last = time;
      state.p = state.goal ? Math.min(1, state.p + diff / 490) : Math.max(0, state.p - diff / 390);
      const n = Math.round(state.p * (grid * grid - 1));
      if (!card.isConnected || reduced.matches || state.p === state.goal) {
        pack.classList.remove('turning');
        lidMotion.delete(card);
        return;
      }
      film.style.transform =
        'translate(' + (-100 * (n % grid)) / grid + '%,' + (-100 * Math.floor(n / grid)) / grid + '%)';
      pack.classList.add('turning');
      state.frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
  }
  function tinPointer(event) {
    if (event.pointerType === 'touch' || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const card = event.target.closest('.tea-item.tin');
    if (!card || card.contains(event.relatedTarget) || card.matches(':focus-visible')) return;
    moveLid(card, event.type === 'pointerover');
  }
  document.addEventListener('pointerover', tinPointer, { signal });
  document.addEventListener('pointerout', tinPointer, { signal });
  function productDetail(i) {
    openProduct(items[i]);
  }
  // One reversible browser transition for both miniature formats. Older browsers
  // keep the two-photo crossfade when sprite arithmetic is unavailable.
  const sharedPreview = (() => {
    if (!window.CSS?.registerProperty || !CSS.supports('width', 'calc(mod(round(down, 3, 1), 2) * 1px)'))
      return false;
    try {
      CSS.registerProperty({
        name: '--geum-progress',
        syntax: '<number>',
        initialValue: '0',
        inherits: true,
      });
    } catch (error) {
      if (error.name !== 'InvalidModificationError') return false;
    }
    return true;
  })();
  function ingredientDetail(i) {
    const [name, en, , copy] = plants[i];
    const related = teaIds.filter((j) => teas[j][2].includes(i));
    const links = related
      .map((j) =>
        btn(
          'teaInfo',
          productArt(j, 'ingredient') + '<span>' + teas[j][1] + '</span>' + icon('next'),
          j,
          'related-item',
        ),
      )
      .join('');
    modal(
      en,
      name,
      '<p>' +
        copy +
        '</p>' +
        btn('usePlant', '찻잔에 더하기', i) +
        '<h3 class="related-title">이 원료가 들어간 차</h3><div class="related">' +
        links +
        '</div>',
      'plant' + i,
      'ingredient-view',
    );
    if (sharedPreview) {
      $('.related', popup).classList.add('synced');
      for (const film of $$('.tin-film img', popup)) {
        film
          .decode()
          .then(() => film.closest('.mini-pack')?.classList.add('film-ready'))
          .catch(() => {});
      }
    }
  }
  const favKeys = () => shelf.favorites || [];
  function favMarkup() {
    const keys = favKeys().filter((k) => items[k]);
    return keys.length
      ? '<h3 class="shelf-head">찜한 상품</h3>' +
          keys
            .map((k) =>
              btn(
                'showFavorite',
                img(items[k].pictures[0]) + '<span>' + items[k].ko + '</span>' + icon('next'),
                k,
                'related-item',
              ),
            )
            .join('')
      : '';
  }
  function toggleFavorite() {
    const k = currentProduct.key;
    shelf.favorites = favKeys().includes(k) ? favKeys().filter((j) => k !== j) : [k, ...favKeys()];
    persist();
    const chosen = favKeys().includes(k);
    $('#favorite').setAttribute('aria-pressed', String(chosen));
    toast(chosen ? '나의 보관함에 담았습니다.' : '보관함에서 뺐습니다.');
  }
  function shareInfo() {
    const p = currentProduct;
    const text =
      'GEUM · ' +
      p.en +
      '  ' +
      p.ko +
      '\n' +
      p.copy +
      (location.protocol.startsWith('http') ? '\n' + location.href : '');
    modal(
      'GEUM',
      '상품 공유',
      '<textarea id="share-copy" readonly aria-label="공유할 상품 정보">' +
        clean(text) +
        '</textarea>' +
        btn('copyInfo', '상품 정보 복사'),
    );
  }
  async function copyInfo() {
    const field = $('#share-copy');
    field.select();
    try {
      await navigator.clipboard.writeText(field.value);
    } catch {
      if (!document.execCommand('copy')) {
        $('[data-act=copyInfo]').textContent = '선택한 내용을 복사해 주세요';
        return;
      }
    }
    popup.close();
    toast('상품 정보를 복사했습니다.');
  }
  const selectedWrap = () => +$('#package-select').value;
  const cartKey = 'geum.basket.v1';
  let cart = [],
    pending = null;
  function validCartLine(row) {
    if (!Number.isInteger(row?.qty) || row.qty < 1 || row.qty > 99) return false;
    if (!row.blend) return Number.isInteger(row.key) && !!items[row.key];
    const { items: ids, ratios } = row.blend;
    return (
      Array.isArray(ids) &&
      new Set(ids).size === ids.length &&
      ids.every(
        (id) => Number.isInteger(id) && ingredients[id] && Number.isInteger(ratios?.[id]) && ratios[id] > 0,
      ) &&
      ids.reduce((sum, id) => sum + ratios[id], 0) === 100
    );
  }
  try {
    cart = JSON.parse(localStorage.getItem(cartKey) || '[]').filter(validCartLine);
  } catch {}
  function updateBasket() {
    const count = cart.reduce((a, x) => a + x.qty, 0);
    $('#bag-count').textContent = count;
    $('#bag-count').hidden = !count;
    $('.bag-link').setAttribute('aria-label', count ? '장바구니 ' + count + '개' : '장바구니');
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch {}
  }
  updateBasket();
  function adjust(k, dir) {
    cart[k].qty = Math.min(99, Math.max(1, cart[k].qty + dir));
    const y = popup.scrollTop;
    updateBasket();
    basket();
    popup.scrollTop = y;
  }
  function addBlend() {
    if (!selection.length) return;
    const matches = (b) =>
      b?.items.length === selection.length && selection.every((id) => b.ratios?.[id] === mix[id]);
    const row = cart.find((r) => matches(r.blend));
    if (row?.qty === 99) {
      toast('같은 배합은 99개까지 담을 수 있어요.');
      return;
    }
    if (row) row.qty++;
    else
      cart.push({
        blend: { items: [...selection], ratios: { ...mix }, name: shelf.blends.find(matches)?.name },
        qty: 1,
      });
    updateBasket();
    basket();
  }
  function lines(rows, edit) {
    return rows
      .map(({ key, qty, wrap = 0, blend }, k) => {
        const p = items[key];
        const name = blend ? clean(blend.name || '커스텀 티') : p.ko;
        const details = blend
          ? recipeText(blend.items, blend.ratios)
          : (packOptions[wrap] || packOptions[0])[0];
        const art = blend
          ? blendArt([...blend.items].sort((a, b) => blend.ratios[b] - blend.ratios[a]).slice(0, 3))
          : img(p.pictures[0]);
        return (
          '<div class="order-row">' +
          art +
          '<div><strong>' +
          name +
          '</strong>' +
          (edit ? stepper(qty, k) : ' × ' + qty) +
          '<small>' +
          details +
          '</small></div>' +
          (edit
            ? '<button class="iconbtn" aria-label="' +
              name +
              ' 삭제" data-act="dropLine" data-n="' +
              k +
              '">' +
              icon('x') +
              '</button>'
            : '') +
          '</div>'
        );
      })
      .join('');
  }
  function basket() {
    modal(
      'GEUM',
      '장바구니',
      cart.length
        ? lines(cart, true) + btn('orderBag', '구매하기') + btn('close', '계속 둘러보기', 0, 'btn outline')
        : '<p>장바구니가 비어 있습니다.</p>' + btn('browseTea', '차 둘러보기'),
      '',
      'basket-view',
    );
  }
  function checkout(mode) {
    if (mode !== 'cart') quantity = Number($('.qty-line output').value);
    const gift = mode === 'gift',
      rows = mode === 'cart' ? cart : [{ key: currentProduct.key, qty: quantity, wrap: selectedWrap() }];
    if (!rows.length) return;
    pending = mode;
    modal(
      'GEUM · Preview',
      gift ? '선물하기' : '주문 확인',
      lines(rows, false) +
        (gift
          ? '<label>선물 메시지<input maxlength="80" id="gift-note" placeholder="함께 전할 한마디"></label>'
          : '') +
        '<p class="notice">해커톤 시연용입니다. 실제 결제나 발송은 이루어지지 않습니다.</p>' +
        btn('confirmDemo', gift ? '선물 미리보기' : '모의 주문 완료') +
        btn(mode === 'cart' ? 'basket' : 'close', '돌아가기', 0, 'btn outline'),
    );
  }
  const shopActions = {
    zoom: () =>
      modal(
        currentProduct.group,
        currentProduct.ko,
        '<div class="p-enlarge">' + $('.photo-slide[aria-hidden=false]').innerHTML + '</div>',
        '',
        'zoom-view',
      ),

    shareInfo,
    copyInfo,
    favorite: toggleFavorite,
    showFavorite: (k) => openProduct(items[k]),
    more: (k) => adjust(k, 1),
    less: (k) => adjust(k, -1),
    basket,
    bagAdd: () => {
      quantity = Number($('.qty-line output').value);
      let row = cart.find((x) => x.key === currentProduct.key && (x.wrap || 0) === selectedWrap());
      if (row && row.qty + quantity > 99) {
        toast('같은 포장 구성은 99개까지 담을 수 있어요.');
        return;
      }
      if (row) row.qty += quantity;
      else cart.push({ key: currentProduct.key, qty: quantity, wrap: selectedWrap() });
      updateBasket();
      basket();
    },
    dropLine: (k) => {
      cart.splice(k, 1);
      updateBasket();
      basket();
    },
    buy: () => checkout('buy'),
    gift: () => checkout('gift'),
    orderBag: () => checkout('cart'),
    confirmDemo: () => {
      const gift = pending === 'gift',
        note = gift ? clean($('#gift-note').value.trim()) : '';
      if (pending === 'cart') {
        cart = [];
        updateBasket();
      }
      modal(
        'GEUM · Preview',
        gift ? '선물 미리보기' : '모의 주문 완료',
        (gift
          ? img(currentProduct.pictures[0], currentProduct.ko, 'gift-image') +
            '<h3>' +
            currentProduct.ko +
            ' × ' +
            quantity +
            '</h3><p>' +
            note +
            '</p>'
          : '') +
          '<p class="notice">시연용으로 실제 결제나 발송은 진행되지 않았습니다.</p>' +
          btn('close', '확인'),
      );
      pending = null;
    },
  };
  function wareInfo(i) {
    openProduct(items[teas.length + i]);
  }
  function search() {
    modal(
      'GEUM',
      'Search',
      '<label class="searchbox">' +
        icon('search') +
        '<input id="query" type="search" autocomplete="off" aria-label="차, 재료, 다구 검색" placeholder="차, 재료, 다구를 검색하세요"></label><div id="matches" aria-live="polite"></div>',
      '',
      'finder',
    );
    const q = $('#query');
    function show() {
      const norm = (str) => str.toLowerCase().replaceAll(' ', '').trim();
      const word = norm(q.value);
      let list = teas
        .map(([type, name, items], i) => {
          const hay = [
            name,
            names[i],
            brief(i),
            formatOf(i),
            collections[type][0],
            ...items.flatMap((j) => ingredients[j].slice(0, 2)),
          ];
          return !word || hay.some((n) => norm(n).includes(word))
            ? btn(
                'teaInfo',
                productArt(i, 'search') +
                  '<span>' +
                  names[i] +
                  '<small>' +
                  name +
                  ' · ' +
                  formatOf(i) +
                  ' · ' +
                  collections[type][0] +
                  '</small></span>' +
                  icon('plus'),
                i,
                'result',
              )
            : '';
        })
        .join('');
      if (word)
        list += plants
          .map(([name, en, note], i) =>
            norm(name + en).includes(word)
              ? btn(
                  'ingredient',
                  img('add' + i) +
                    '<span>' +
                    en +
                    '<small>' +
                    name +
                    ' · ' +
                    note +
                    '</small></span>' +
                    icon('plus'),
                  i,
                  'result',
                )
              : '',
          )
          .join('');
      const wareResults = wares
        .map(([ko, en, material], i) => {
          const words = [
            ko,
            en,
            material,
            'Teaware',
            '다구',
            wareGroups[wareGroup(i)],
            ['다관', '잔', '다도 세트'][wareGroup(i)],
          ];
          return !word || words.some((s) => norm(s).includes(word))
            ? btn(
                'wareInfo',
                img('ware' + i) +
                  '<span>' +
                  en +
                  '<small>' +
                  ko +
                  ' · ' +
                  material +
                  '</small></span>' +
                  icon('plus'),
                i,
                'result',
              )
            : '';
        })
        .join('');
      list = page === 'teaware' ? wareResults + list : list + wareResults;
      $('#matches').innerHTML =
        list || '<p class="empty">검색 결과가 없습니다. 다른 이름으로 찾아보세요.</p>';
    }
    q.addEventListener('input', show);
    show();
    q.focus();
  }
  function ticket(i) {
    return shelf.tickets.find((t) => t.id === i);
  }
  function attendance(i) {
    return meets[i].count + (ticket(i)?.amount || 0);
  }
  function seats(i) {
    return meets[i].cap - attendance(i);
  }
  function modal(tag, title, contents, cover = '', cls = '') {
    popup.className = cls;
    $('.modal-inner').innerHTML =
      '<button class="iconbtn close" aria-label="닫기" data-act="close">' +
      icon('x') +
      '</button>' +
      (cover ? img(cover, title, 'modal-cover') : '') +
      '<div class="modal-body"><div class="overline">' +
      tag +
      '</div><h2 id="dialog-title" tabindex="-1">' +
      title +
      '</h2>' +
      contents +
      '</div>';
    if (!popup.open) popup.showModal();
    popup.scrollTop = 0;
    $('.close').focus({ preventScroll: true });
    playback();
  }
  const cite = (url, name) =>
    '<a class="citation" href="' + url + '" target="_blank" rel="noopener noreferrer">' + name + '</a>';
  function credits() {
    modal(
      'Credits',
      '영상과 사진 출처',
      '<p>금산군의 대둔산 낙조대 사진에 빛과 안개를 더하고, 충남문화관광재단의 신안사 드론 영상 일부를 이어 붙였습니다. 두 자료와 금산군의 적벽강·서대산 사진은 공공누리 제1유형으로 제공됩니다.</p>' +
        sources
          .slice(0, 1)
          .map(([url, title]) => cite(url, title))
          .join('') +
        scenes.map((s) => cite(s[5], s[4])).join('') +
        '<p>금산의 원료</p>' +
        sources
          .slice(1)
          .map(([url, title]) => cite(url, title))
          .join('') +
        '<h3 class="source-heading">찻잎과 꽃차 사진</h3><p>상세페이지에 표시된 찻잎과 꽃은 질감 예시입니다. 뚜껑이 열린 틴케이스는 기존 패키지와 실제 말린 차와 식물의 사진을 사용한 3D 시안입니다. 사진의 원료와 배합은 기획한 제품과 다를 수 있습니다. 위키미디어 공용의 사진을 잘라 크기를 조절하고 틴 안에 배치했습니다. 각 사진과 편집본에 아래 라이선스가 적용됩니다.</p>' +
        Object.entries(leafPhotos)
          .map(
            ([i, p]) =>
              '<div class="photo-credit"><strong>' +
              teas[i][1] +
              ' · ' +
              p.subject +
              ' 촬영본</strong>' +
              cite(p.href, p.name) +
              '<span>' +
              p.creator +
              ' · </span>' +
              cite(p.licenseURL, p.license) +
              '</div>',
          )
          .join('') +
        '<p class="notice">GEUM은 해커톤을 위한 브랜드 시안입니다. 패키지, 메인 원료, 커스텀 재료, 티백, 다구와 다회 이미지는 AI로 제작했습니다. 다구의 소재, 용량과 세트 구성은 기획 시안입니다. 원료별 맛과 향은 기획 단계의 예상입니다. 지역 통계는 일부 작물의 생산 현황을 보여줍니다. 제품화 전 산지별 수급과 원료의 식품용 규격, 사용 부위, 배합을 확인해야 합니다.</p>',
    );
  }

  function place(i) {
    const [name, title, cover, txt, source, url] = scenes[i];
    modal(
      'Geumsan, Korea',
      title,
      '<p>' +
        txt +
        '</p>' +
        cite(url, source) +
        '<div class="modal-actions"><button class="iconbtn" aria-label="이전 장소" data-act="place" data-n="' +
        ((i + 2) % 3) +
        '">' +
        icon('prev') +
        '</button><span>' +
        (i + 1) +
        ' / 3</span><button class="iconbtn" aria-label="다음 장소" data-act="place" data-n="' +
        ((i + 1) % 3) +
        '">' +
        icon('next') +
        '</button></div>',
      cover,
      'landscape-view',
    );
  }
  function meetingFacts(m) {
    return `<div class="meet-facts">
  <div class="meet-line">${icon('date')}<span>2026년 ${m.day} &nbsp; ${m.hour}</span></div>
  <div class="meet-line">${icon('pin')}${m.area} &nbsp;·&nbsp; 정원 ${m.cap}명</div>
 </div>`;
  }
  function meetingProgram(m) {
    return `<div class="meet-program">
  <h3>다회 순서 <span>${m.duration}</span></h3>
  <ol>${m.program.map(([time, activity]) => `<li><time>${time}</time><span>${activity}</span></li>`).join('')}</ol>
  <p>${m.tip}</p>
 </div>`;
  }
  function teaChoices(m, mine, editable) {
    return `<fieldset class="meet-teas${m.tea.length === 4 ? ' four-teas' : ''}">
  <legend>${editable ? '기대되는 차 <span>선택 · 여러 개 가능</span>' : '함께 마시는 차'}</legend>
  <div>${m.tea
    .map((k) => {
      const blend = tastingSamples[k];
      const sample = blend
        ? '<span class="sample-pair">' +
          blend.ids.map((id) => img('add' + id)).join('') +
          '</span><span>' +
          blend.name +
          '</span>' +
          (m.tea.every((key) => tastingSamples[key])
            ? '<small class="sample-note">' + blend.note + '</small>'
            : '<span class="sample-new">NEW</span>')
        : img(items[k].pictures[0]) + '<span>' + sampleName(k) + '</span>';
      return editable
        ? `<label><input type="checkbox" name="tea" value="${k}" ${mine?.tea?.includes(k) ? 'checked' : ''}>${sample}${icon('check')}</label>`
        : `<div>${sample}</div>`;
    })
    .join('')}</div>
 </fieldset>`;
  }
  function signupForm(i, mine) {
    const m = meets[i],
      limit = m.cap - m.count,
      amount = mine?.amount || 1;
    return `<form id="signup" data-n="${i}" data-edit="${!!mine}">
  ${teaChoices(m, mine, true)}
  <div class="guest-fields">
   <label>별명<input required maxlength="15" pattern=".*\\S.*" name="nickname" autocomplete="off" value="${clean(mine?.name || '')}" placeholder="다회에서 사용할 별명"></label>
   <div><label for="guest-amount">참여 인원</label>
    <div class="guest-count">
     <button type="button" data-act="guest" data-n="-1" aria-label="인원 줄이기" ${amount <= 1 ? 'disabled' : ''}>−</button>
     <output id="guest-amount" aria-live="polite">${amount}명</output>
     <input type="hidden" name="amount" value="${amount}" data-limit="${limit}">
     <button type="button" data-act="guest" data-n="1" aria-label="인원 늘리기" ${amount >= limit ? 'disabled' : ''}>+</button>
    </div>
   </div>
  </div>
  <button class="btn" type="submit">${mine ? '변경 사항 저장' : '다회 신청하기'}</button>
  ${mine ? btn('meet', '수정 취소', i, 'textlink') : ''}
  <small class="meet-privacy">시연용 신청으로 실제 예약 없이 ${persistent ? '이 브라우저에만' : '현재 탭에만'} 저장됩니다.</small>
 </form>`;
  }
  function changeGuests(step) {
    const input = $('#signup [name=amount]'),
      max = +input.dataset.limit;
    const amount = Math.max(1, Math.min(max, +input.value + step));
    input.value = amount;
    $('#guest-amount').value = amount + '명';
    $('.guest-count button:first-child').disabled = amount === 1;
    $('.guest-count button:last-child').disabled = amount === max;
  }
  function bookingInfo(i, mine) {
    const selected = (mine.tea || []).filter((k) => sampleName(k));
    const previous = selected.some((k) => !meets[i].tea.includes(k));
    return `<div class="meet-receipt">
  <dl><dt>신청자</dt><dd>${clean(mine.name)} 님 · ${mine.amount}명</dd>
  ${selected.length ? '<dt>기대되는 차</dt><dd>' + selected.map(sampleName).join(' · ') + '</dd>' : ''}</dl>
  ${previous ? '<small>시음할 차가 바뀌었습니다. 신청 정보 수정에서 새 차를 다시 고를 수 있어요.</small>' : ''}
  <small>시연용 신청 내역을 ${persistent ? '이 브라우저에' : '현재 탭에 임시로'} 저장했습니다. 실제 예약은 이루어지지 않습니다.</small>
  ${btn('editMeet', '신청 정보 수정', i)}${btn('cancel', '신청 취소하기', i, 'textlink')}
 </div>`;
  }
  function meet(i, mode = 'view') {
    const m = meets[i],
      mine = ticket(i),
      editing = mode === 'edit' && mine;
    const canBook = m.status === 1 && m.cap > m.count;
    const status =
      mode === 'saved'
        ? '다회 신청 완료'
        : mode === 'updated'
          ? '신청 정보 변경 완료'
          : editing
            ? '신청 정보 수정'
            : mine
              ? '내 신청 내역'
              : canBook
                ? '모집 중 · 잔여 ' + seats(i) + '석'
                : '진행 중 · 신청 마감';
    const body =
      mine && !editing
        ? bookingInfo(i, mine)
        : canBook
          ? signupForm(i, mine)
          : `<div class="meet-closed">${teaChoices(m, null, false)}<p>이미 시작한 연속 모임으로 신청이 마감됐습니다.</p>${btn('available', '모집 중인 다회 보기')}</div>`;
    const details = `<div class="meet-intro"><p>${m.text}</p>${meetingFacts(m)}</div>
  ${meetingProgram(m)}${body}`;
    modal(
      'Tea Ceremony <span role="status">' + status + '</span>',
      m.name,
      details,
      'gather' + i,
      'meeting-view',
    );
    $('#dialog-title').focus({ preventScroll: true });
  }
  function myMeetings() {
    const bookings = shelf.tickets
      .map((t) => {
        const m = meets[t.id];
        return `<button type="button" class="my-meet" data-act="meet" data-n="${t.id}">
   ${img('gather' + t.id)}<span><strong>${m.name}</strong><small>${m.day} · ${t.amount}명</small></span>${icon('next')}
  </button>`;
      })
      .join('');
    modal(
      'Tea Ceremony',
      '내 신청 내역',
      (bookings || '<p>아직 신청한 다회가 없습니다.</p>') +
        btn('available', '모집 중인 다회 보기') +
        '<small class="meet-privacy">시연용 신청 내역은 ' +
        (persistent ? '이 브라우저' : '현재 탭') +
        '에서만 볼 수 있습니다.</small>',
      '',
      'meet-history',
    );
  }
  function shelfView() {
    const blends = shelf.blends
      .map(
        (b, i) =>
          '<div class="shelf-item">' +
          btn(
            'restore',
            '<strong>' + clean(b.name) + '</strong><small>' + recipeText(b.items, b.ratios) + '</small>',
            i,
            '',
          ) +
          btn('restore', '불러오기', i, 'textlink') +
          btn('erase', '삭제', i, 'textlink') +
          '</div>',
      )
      .join('');
    const tickets = shelf.tickets
      .map(
        (t) =>
          '<div class="shelf-item"><div><strong>' +
          meets[t.id].name +
          '</strong><small>' +
          meets[t.id].day +
          ' · ' +
          t.amount +
          '명</small></div>' +
          btn('meet', '내역 보기', t.id, 'textlink') +
          '</div>',
      )
      .join('');
    modal(
      'My Tea House',
      '나의 보관함',
      favMarkup() +
        '<h3 class="shelf-head">저장한 차</h3>' +
        (blends || '<p>저장한 차가 없습니다.</p>' + btn('custom', '나만의 차 만들기', 0, 'textlink')) +
        '<h3 class="shelf-head">다회 신청 내역</h3>' +
        (tickets ||
          '<p>신청한 다회가 없습니다.</p>' + btn('available', '모집 중인 다회 보기', 0, 'textlink')) +
        '<p class="notice">' +
        (persistent
          ? '저장한 차와 다회 신청 내역은 이 브라우저에서만 볼 수 있습니다.'
          : '브라우저 저장소를 사용할 수 없어 현재 화면에만 임시로 저장됩니다.') +
        '</p>',
    );
  }
  let toastId;
  function toast(message) {
    const el = $('.toast');
    el.textContent = message;
    el.classList.add('on');
    clearTimeout(toastId);
    toastId = setTimeout(() => el.classList.remove('on'), 2900);
  }
  function save() {
    modal(
      'My Blend',
      '내 차 저장하기',
      '<p>' +
        recipeText(selection, mix) +
        '</p><form id="save-blend"><label>차 이름<input name="title" required maxlength="24" pattern=".*\\S.*" autocomplete="off" value="' +
        selection
          .map((i) => ingredients[i][0])
          .join(' ')
          .slice(0, 24) +
        '"></label><p class="notice">저장한 차는 오른쪽 위 보관함에서 다시 불러올 수 있습니다.</p><button type="submit" class="btn">보관함에 저장</button></form>',
    );
    $('input', popup).select();
  }
  popup.addEventListener(
    'submit',
    (e) => {
      e.preventDefault();
      const form = e.target,
        data = new FormData(form);
      if (form.id === 'save-blend') {
        const name = data.get('title').trim();
        if (!name || !selection.length) return;
        shelf.blends.unshift({ name, items: [...selection], ratios: { ...mix } });
        persist();
        popup.close();
        toast(persistent ? '나의 보관함에 저장했습니다.' : '현재 탭에 임시로 저장했습니다.');
      } else if (form.id === 'signup') {
        const id = +form.dataset.n,
          amount = +data.get('amount'),
          name = data.get('nickname').trim();
        const m = meets[id];
        const editing = form.dataset.edit === 'true',
          mine = ticket(id);
        if (
          !m ||
          !name ||
          !!mine !== editing ||
          !Number.isInteger(amount) ||
          amount < 1 ||
          amount > m.cap - m.count ||
          m.status !== 1
        )
          return;
        const tea = m.tea.filter((k) => data.getAll('tea').includes(String(k)));
        if (mine) Object.assign(mine, { name, amount, tea });
        else shelf.tickets.push({ id, amount, name, tea });
        persist();
        events(activeFilter);
        meet(id, editing ? 'updated' : 'saved');
      }
    },
    { signal },
  );
  function backTop() {
    $('#top .brand').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  const actions = {
    backTop,
    ...shopActions,
    close: () => popup.close(),
    shelf: shelfView,
    credits,
    search,
    dismiss: () => {
      $('#announcement').hidden = true;
    },

    place,
    ingredient: ingredientDetail,
    usePlant: (i) => setBlend([...new Set([...selection, i])]),
    wareInfo,
    browseTea: () => go('tea'),
    teaInfo: productDetail,
    useTea: (i) => setBlend(teas[i][2]),
    lab: () => {
      events(1);
      showLab = true;
      go('ceremony');
    },
    custom: () => go('custom'),
    addBlend,
    save,
    restore: (n) => setBlend(shelf.blends[n].items, shelf.blends[n].ratios),
    erase: (n) =>
      modal(
        'My Blend',
        '저장한 차를 삭제할까요?',
        '<p>' +
          clean(shelf.blends[n].name) +
          '</p>' +
          btn('deleteBlend', '삭제하기', n) +
          btn('shelf', '돌아가기', 0, 'btn outline'),
      ),
    deleteBlend: (n) => {
      shelf.blends.splice(n, 1);
      persist();
      shelfView();
    },
    events,
    meet,
    myMeetings,
    guest: changeGuests,
    editMeet: (i) => meet(i, 'edit'),
    available: () => {
      events(1);
      go('ceremony');
    },
    cancel: (i) =>
      modal(
        'Tea Ceremony',
        '신청을 취소할까요?',
        '<p>' +
          meets[i].name +
          '</p>' +
          btn('remove', '신청 취소하기', i) +
          btn('meet', '돌아가기', i, 'btn outline'),
      ),
    remove: (i) => {
      shelf.tickets = shelf.tickets.filter((t) => t.id !== i);
      persist();
      events(activeFilter);
      myMeetings();
    },
  };
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target.closest('[data-act]');
      if (target) {
        const { act, n } = target.dataset;
        if (Object.hasOwn(actions, act)) actions[act](n === undefined ? undefined : +n);
      }
      if (e.target === popup) popup.close();
    },
    { signal },
  );
  popup.addEventListener('close', playback, { signal });
  window.addEventListener('scroll', header, { passive: true, signal });
  events(0);
  return {
    enter(pathname) {
      popup.close();
      const path = pathname.split('/').filter(Boolean).join('/');
      currentProduct = items.find((p) => p.path === path);
      page = currentProduct ? 'product' : path.split('/')[0] || 'main';
      quantity = 1;
      if (currentProduct)
        $('#favorite')?.setAttribute('aria-pressed', String(favKeys().includes(currentProduct.key)));
      if (page === 'ceremony' && showLab) {
        showLab = false;
        meet(1);
      }
      scrollAnchor = scrollY;
      header();
    },
    syncDraft(draft) {
      selection = draft.ids;
      mix = draft.ratios;
    },
    destroy() {
      listeners.abort();
      clearTimeout(toastId);
    },
  };
}
