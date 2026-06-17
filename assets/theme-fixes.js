/* ============================================================
   HANLABAN THEME FIXES v2 - swatch painter + card interactions
   1. Paints fashion color names to real hexes (no blank circles)
   2. Clickable card swatches: swap card image + retarget links
   3. Hover-scroller images click through to the product page
   ============================================================ */
(function () {
  var MAP = {
    'black':'#1a1a1a','white':'#ffffff','ivory':'#fffbef','cream':'#f5f0e1','champagne':'#f0e6d2','nude':'#e3c4a8','beige':'#e8dcc8','tan':'#d2b48c','camel':'#c19a6b','taupe':'#b9a89b',
    'brown':'#6f4e37','dark-brown':'#4a3526','chocolate':'#4e342e','cocoa':'#5c4033','mocha':'#7b5e57','coffee':'#6f4e37','espresso':'#3c2f2f','caramel':'#b07a45','rust':'#b7410e','terracotta':'#cc6b49','brick':'#9c4a3c',
    'orange':'#e8743b','burnt-orange':'#c45c26','apricot':'#fbceb1','peach':'#ffcba4','coral':'#ff7f6e','salmon':'#fa8072',
    'red':'#c0392b','wine':'#722f37','wine-red':'#722f37','burgundy':'#800020','maroon':'#800000','garnet':'#7b1e3b','berry':'#8e4585','cherry':'#990f2b','plum':'#6b3fa0',
    'purple':'#7d4f9e','violet':'#8a5fbf','lilac':'#c8a2c8','lavender':'#b6a4d4','fuchsia':'#d63384','magenta':'#c2185b',
    'hot-pink':'#e91e8c','pink':'#e6a4b4','blush':'#f4c2c2','dusty-pink':'#d4a5a5','dusty-rose':'#c08081','rose':'#d87093','baby-pink':'#f4c8d8','light-pink':'#f6c9d4',
    'baby-blue':'#a8cfe7','sky-blue':'#87ceeb','light-blue':'#add8e6','blue':'#3b5ba5','royal-blue':'#2a52be','cobalt':'#1f4e9e','navy':'#1f2a44','navy-blue':'#1f2a44','denim':'#4a6792',
    'teal':'#2a7f7f','turquoise':'#40c4c4','aqua':'#7fd4d4','mint':'#aaddcc','sage':'#9caf88','seafoam':'#a3c9b8',
    'olive':'#6b8e23','khaki':'#b7a878','green':'#3e7a4f','emerald':'#2e8b57','forest-green':'#2e5339','hunter-green':'#355e3b','dark-green':'#2f4f3a','lime':'#9acd32',
    'yellow':'#e7c648','mustard':'#cda434','gold':'#b8943e','butter':'#f4e8b0','lemon':'#f3e96b',
    'silver':'#c0c0c0','grey':'#8c8c8c','gray':'#8c8c8c','charcoal':'#444444','light-grey':'#cfcfcf','light-gray':'#cfcfcf','stone':'#a8a29a','heather-grey':'#a7a7ad',
    'leopard':'#a47551','animal':'#a47551','multi':'#cccccc','floral':'#d9a7b8'
  };

  function handleize(s) {
    return (s || '').toString().trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function lookup(name) {
    var key = handleize(name);
    if (MAP[key]) return MAP[key];
    var parts = key.split('-');
    if (parts.length > 1) {
      var last = parts[parts.length - 1];
      if (MAP[last]) return MAP[last];
      var first = parts[0];
      if (MAP[first]) return MAP[first];
    }
    var probe = new Option().style;
    probe.color = key;
    if (probe.color !== '') return key;
    return null;
  }

  function paint(root) {
    root = root || document;
    var cardSwatches = root.querySelectorAll('.product-card__swatch');
    for (var i = 0; i < cardSwatches.length; i++) {
      var el = cardSwatches[i];
      if (el.__painted) continue; el.__painted = true;
      var hex = lookup(el.getAttribute('title'));
      if (hex) { el.style.backgroundColor = hex; el.removeAttribute('data-swatch-unknown'); }
      else { el.setAttribute('data-swatch-unknown', ''); }
    }
    var pdpSwatches = root.querySelectorAll('.color-swatch');
    for (var j = 0; j < pdpSwatches.length; j++) {
      var wrap = pdpSwatches[j];
      var dot = wrap.querySelector('.color-swatch__dot');
      if (!dot || dot.__painted) continue; dot.__painted = true;
      var nameEl = wrap.querySelector('.color-swatch__name');
      var name = (nameEl && nameEl.textContent) || dot.getAttribute('title') || (wrap.querySelector('input') && wrap.querySelector('input').value);
      var hx = lookup(name);
      if (hx) { dot.style.backgroundColor = hx; dot.removeAttribute('data-swatch-unknown'); }
      else { dot.setAttribute('data-swatch-unknown', ''); }
    }
  }

  /* --- 2. Clickable card swatches --- */
  document.addEventListener('click', function (e) {
    var sw = e.target.closest && e.target.closest('[data-card-swatch]');
    if (!sw) return;
    e.preventDefault();
    e.stopPropagation();
    var card = sw.closest('.product-card');
    if (!card) return;
    var img = card.querySelector('.product-card__image--primary');
    var newSrc = sw.getAttribute('data-image');
    if (img && newSrc) {
      img.src = newSrc;
      img.srcset = '';
      var hoverImg = card.querySelector('.product-card__image--hover');
      if (hoverImg) hoverImg.style.display = 'none';
    }
    var url = sw.getAttribute('data-url');
    if (url) {
      var imageLink = card.querySelector('.product-card__image-link');
      var titleLink = card.querySelector('[data-card-title-link]');
      if (imageLink) imageLink.href = url;
      if (titleLink) titleLink.href = url;
    }
    var siblings = card.querySelectorAll('[data-card-swatch]');
    for (var i = 0; i < siblings.length; i++) siblings[i].classList.remove('is-selected');
    sw.classList.add('is-selected');
  }, true);

  /* --- 3. Scroller images click through to the product --- */
  document.addEventListener('click', function (e) {
    if (e.target.closest && (e.target.closest('[data-scroller-prev]') || e.target.closest('[data-scroller-next]') || e.target.closest('[data-scroller-dot]'))) return;
    var slide = e.target.closest && e.target.closest('.product-card__scroller-slide');
    if (!slide) return;
    var card = slide.closest('.product-card');
    var link = card && card.querySelector('.product-card__image-link');
    if (link && link.href) window.location.href = link.href;
  });

  /* --- 4. Hover/Touch Stateful Image Toggle --- */
  var activeCard = null;

  function activateCard(card) {
    if (activeCard && activeCard !== card) {
      activeCard.classList.remove('is-swapped');
    }
    card.classList.toggle('is-swapped');
    if (card.classList.contains('is-swapped')) {
      activeCard = card;
    } else {
      activeCard = null;
    }
  }

  function initHoverToggle(root) {
    root = root || document;
    var cards = root.querySelectorAll('.product-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.__hoverToggleInit) continue;
      card.__hoverToggleInit = true;

      var hoverImg = card.querySelector('.product-card__image--hover');
      if (!hoverImg) continue;

      (function (c) {
        c.addEventListener('mouseenter', function () {
          activateCard(c);
        });

        var touchStartX = 0;
        var touchStartY = 0;
        var touchMoved = false;

        c.addEventListener('touchstart', function (e) {
          var touch = e.touches[0];
          touchStartX = touch.clientX;
          touchStartY = touch.clientY;
          touchMoved = false;
        }, { passive: true });

        c.addEventListener('touchmove', function (e) {
          var touch = e.touches[0];
          if (Math.abs(touch.clientX - touchStartX) > 10 || Math.abs(touch.clientY - touchStartY) > 10) {
            touchMoved = true;
          }
        }, { passive: true });

        c.addEventListener('touchend', function (e) {
          var target = e.target;
          var interactive = target.closest('button, [data-card-swatch], [data-card-size], [data-action], form');
          if (interactive) {
            return;
          }

          if (touchMoved) {
            activateCard(c);
          } else {
            var link = c.querySelector('.product-card__image-link');
            if (link && link.href) {
              e.preventDefault();
              e.stopPropagation();
              window.location.href = link.href;
            }
          }
        });
      })(card);
    }
  }

  /* --- 5. Search Drawer Toggle --- */
  function initSearchDrawer() {
    var searchDrawer = document.getElementById('SearchDrawer');
    if (!searchDrawer) return;
    var searchInput = searchDrawer.querySelector('.search-drawer__input');

    function openSearch() {
      searchDrawer.setAttribute('aria-hidden', 'false');
      if (searchInput) {
        setTimeout(function() { searchInput.focus(); }, 150);
      }
    }

    function closeSearch() {
      searchDrawer.setAttribute('aria-hidden', 'true');
      if (searchInput) {
        searchInput.value = '';
      }
    }

    document.addEventListener('click', function(e) {
      var openBtn = e.target.closest('[data-action="open-search"]');
      if (openBtn) {
        e.preventDefault();
        openSearch();
      }

      var closeBtn = e.target.closest('[data-action="close-search"]');
      if (closeBtn) {
        e.preventDefault();
        closeSearch();
      }
    });
  }

  if (document.readyState !== 'loading') { paint(); initHoverToggle(); initSearchDrawer(); }
  else document.addEventListener('DOMContentLoaded', function () { paint(); initHoverToggle(); initSearchDrawer(); });
  document.addEventListener('cards:rendered', function (e) {
    var root = e.detail && e.detail.root;
    paint(root);
    initHoverToggle(root);
  });
  setTimeout(function () { paint(); initHoverToggle(); }, 1500);
  setTimeout(function () { paint(); initHoverToggle(); }, 4000);
})();
