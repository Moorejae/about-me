(function () {
  'use strict';

  var logic = window.VictorMooreLogic;
  if (!logic) return;

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    activeCategory: 'all',
    activeProjectId: logic.PROJECTS[0] ? logic.PROJECTS[0].id : null,
    expandedReadMore: {},
    modalProject: null,
    pillarStep: 0,
  };

  /* ---------- DOM References ---------- */
  var headerEl = document.getElementById('site-header');
  var darkZoneEl = document.getElementById('dark-zone');
  var revealSectionEl = document.getElementById('reveal-section');
  var revealWords = Array.from(document.querySelectorAll('.reveal-word'));
  var kineticMarqueeEl = document.getElementById('kinetic-marquee-track');

  var pillarsShellEl = document.getElementById('services');
  var pillarsTrackEl = document.getElementById('pillars-track');
  var pillarsCounterEl = document.getElementById('pillars-counter');
  var pillarPrevBtn = document.getElementById('pillar-prev');
  var pillarNextBtn = document.getElementById('pillar-next');
  var pillarCards = [];

  var filterBarEl = document.getElementById('project-filters');
  var systemsListEl = document.getElementById('systems-list');
  var stageFrameEl = document.getElementById('showcase-media-frame');
  var stageOpenBtn = document.getElementById('stage-open-btn');
  var stagePosterEl = document.getElementById('stage-poster');
  var stageVideoEl = document.getElementById('stage-video');
  var stageTitleEl = document.getElementById('stage-title');
  var stageMetaEl = document.getElementById('stage-meta');
  var stageMetricEl = document.getElementById('stage-metric');
  var stageLiveLinkEl = document.getElementById('stage-live-link');

  var ctaSectionEl = document.getElementById('start-project');
  var kshLine1 = document.getElementById('ksh-line-1');
  var kshLine2 = document.getElementById('ksh-line-2');
  var skylineImgEl = document.getElementById('footer-skyline-img');

  var modalBackdropEl = document.getElementById('walkthrough-modal');
  var modalCloseEl = document.getElementById('modal-close');
  var modalTitleEl = document.getElementById('modal-title');
  var modalMetaEl = document.getElementById('modal-meta');
  var modalVideoEl = document.getElementById('modal-video');
  var modalSummaryEl = document.getElementById('modal-summary');
  var modalReadMoreBtnEl = document.getElementById('modal-readmore-btn');
  var modalReadMorePanelEl = document.getElementById('modal-readmore-panel');
  var modalAboutSiteEl = document.getElementById('modal-about-site');
  var modalDrivesSalesEl = document.getElementById('modal-drives-sales');
  var modalHighlightsEl = document.getElementById('modal-highlights');
  var modalLiveLinkEl = document.getElementById('modal-live-link');
  var modalStartBtnEl = document.getElementById('modal-start-btn');

  var inquiryFormEl = document.getElementById('inquiry-form');
  var formStatusEl = document.getElementById('form-status');
  var submitBtnEl = document.getElementById('inquiry-submit');
  var backToTopBtn = document.getElementById('back-to-top');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Filter Tabs & Fairline Interactive Split Showcase ---------- */
  function renderFilters() {
    if (!filterBarEl) return;
    var counts = logic.getCategoryCounts(logic.PROJECTS);
    filterBarEl.innerHTML = logic.CATEGORIES.map(function (cat) {
      var count = counts[cat.id] || 0;
      var activeClass = state.activeCategory === cat.id ? ' is-active' : '';
      var pressed = state.activeCategory === cat.id ? 'true' : 'false';
      return (
        '<button type="button" class="filter-btn' +
        activeClass +
        '" data-category="' +
        escapeHtml(cat.id) +
        '" aria-pressed="' +
        pressed +
        '">' +
        escapeHtml(cat.label) +
        ' (' +
        count +
        ')</button>'
      );
    }).join('');
  }

  function updateStage(project) {
    if (!project || !stagePosterEl) return;
    stageFrameEl.classList.remove('is-video-ready');
    stagePosterEl.src = project.poster;
    stagePosterEl.alt = project.title + ' (' + project.domain + ')';
    stageTitleEl.textContent = project.title;
    stageMetaEl.textContent = project.domain;
    stageMetricEl.textContent = project.metric;
    stageOpenBtn.setAttribute('data-open-project', project.id);
    stageOpenBtn.setAttribute('aria-label', 'Watch walkthrough for ' + project.title);

    if (project.liveUrl) {
      stageLiveLinkEl.href = project.liveUrl;
      stageLiveLinkEl.textContent = project.liveLabel || 'Open Live App ↗';
      stageLiveLinkEl.style.display = 'inline-flex';
    } else {
      stageLiveLinkEl.style.display = 'none';
    }

    if (stageVideoEl && !reducedMotion) {
      stageVideoEl.pause();
      stageVideoEl.removeAttribute('src');
      stageVideoEl.poster = project.poster;
      stageVideoEl.setAttribute('data-src', project.video);
    }
  }

  function renderSystemsList() {
    if (!systemsListEl) return;
    var visible = logic.filterProjects(logic.PROJECTS, state.activeCategory);
    if (!visible.length) return;

    var hasActive = visible.some(function (p) {
      return p.id === state.activeProjectId;
    });
    if (!hasActive) {
      state.activeProjectId = visible[0].id;
    }

    systemsListEl.innerHTML = visible
      .map(function (project, idx) {
        var isActive = project.id === state.activeProjectId;
        var num = String(idx + 1).padStart(2, '0');
        var tagsHtml = project.tags
          .map(function (t) {
            return '<span>' + escapeHtml(t) + '</span>';
          })
          .join('<span class="sep" aria-hidden="true">·</span>');

        var liveLink = project.liveUrl
          ? '<a class="stage-live-link" href="' +
            escapeHtml(project.liveUrl) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(project.liveLabel || 'Open Live App ↗') +
            '</a>'
          : '';

        var isReadMoreOpen = Boolean(state.expandedReadMore[project.id]);
        var readMoreId = 'readmore-' + project.id;

        return (
          '<article class="system-row' +
          (isActive ? ' is-active' : '') +
          '" data-project-id="' +
          escapeHtml(project.id) +
          '">' +
          '<button type="button" class="system-row-trigger" data-select-project="' +
          escapeHtml(project.id) +
          '" aria-expanded="' +
          (isActive ? 'true' : 'false') +
          '">' +
          '<span class="system-row-num">' +
          num +
          '</span>' +
          '<span class="system-row-name">' +
          escapeHtml(project.title) +
          '</span>' +
          '<span class="system-row-domain">' +
          escapeHtml(project.domain) +
          '</span>' +
          '</button>' +
          '<div class="system-row-panel">' +
          '<div class="system-row-panel-inner">' +
          '<div class="system-row-body">' +
          '<div class="system-row-tags">' +
          tagsHtml +
          '</div>' +
          '<p class="system-row-summary">' +
          escapeHtml(project.summary) +
          '</p>' +
          '<div class="row-readmore-panel' +
          (isReadMoreOpen ? ' is-open' : '') +
          '" id="' +
          escapeHtml(readMoreId) +
          '">' +
          '<div class="row-readmore-panel-inner">' +
          '<div class="row-readmore-grid">' +
          '<div class="row-readmore-block">' +
          '<span class="row-readmore-label">What this website is about</span>' +
          '<p>' +
          escapeHtml(project.aboutSite || project.summary) +
          '</p>' +
          '</div>' +
          '<div class="row-readmore-block">' +
          '<span class="row-readmore-label">How it drives sales</span>' +
          '<p>' +
          escapeHtml(project.howItDrivesSales || '') +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="system-row-actions">' +
          '<button type="button" class="row-readmore-btn' +
          (isReadMoreOpen ? ' is-open' : '') +
          '" data-toggle-readmore="' +
          escapeHtml(project.id) +
          '" aria-expanded="' +
          (isReadMoreOpen ? 'true' : 'false') +
          '" aria-controls="' +
          escapeHtml(readMoreId) +
          '">' +
          '<span>' +
          (isReadMoreOpen ? 'Show less' : 'Read more') +
          '</span>' +
          '<span class="rm-chevron" aria-hidden="true">' +
          (isReadMoreOpen ? '−' : '+') +
          '</span>' +
          '</button>' +
          '<button type="button" class="row-demo-btn" data-open-project="' +
          escapeHtml(project.id) +
          '" aria-label="Open ' +
          escapeHtml(project.title) +
          ' walkthrough">Watch walkthrough →</button>' +
          liveLink +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    var current = visible.find(function (p) {
      return p.id === state.activeProjectId;
    });
    updateStage(current || visible[0]);
  }

  /* Hovering the stage plays a quiet muted preview of the active build */
  if (stageFrameEl && stageVideoEl && !reducedMotion) {
    stageFrameEl.addEventListener('mouseenter', function () {
      var src = stageVideoEl.getAttribute('data-src');
      if (!src) return;
      if (stageVideoEl.getAttribute('src') !== src) {
        stageVideoEl.setAttribute('src', src);
      }
      var p = stageVideoEl.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          stageFrameEl.classList.add('is-video-ready');
        }).catch(function () {});
      }
    });
    stageFrameEl.addEventListener('mouseleave', function () {
      stageFrameEl.classList.remove('is-video-ready');
      stageVideoEl.pause();
    });
  }

  /* ---------- Fullscreen Walkthrough Modal ---------- */
  function openModal(projectId) {
    var project = logic.PROJECTS.find(function (p) {
      return p.id === projectId;
    });
    if (!project || !modalBackdropEl) return;

    state.modalProject = project;
    modalTitleEl.textContent = project.title + ' · ' + project.domain;
    modalMetaEl.textContent = project.tags.join(' · ');
    modalSummaryEl.textContent = project.summary;
    if (modalAboutSiteEl) modalAboutSiteEl.textContent = project.aboutSite || project.summary;
    if (modalDrivesSalesEl) modalDrivesSalesEl.textContent = project.howItDrivesSales || '';
    if (modalReadMorePanelEl && modalReadMoreBtnEl) {
      modalReadMorePanelEl.classList.remove('is-open');
      modalReadMoreBtnEl.classList.remove('is-open');
      modalReadMoreBtnEl.setAttribute('aria-expanded', 'false');
      var modalRmLabel = modalReadMoreBtnEl.querySelector('span:first-child');
      var modalRmIcon = modalReadMoreBtnEl.querySelector('.rm-chevron');
      if (modalRmLabel) modalRmLabel.textContent = 'Read more: What it is & how it drives sales';
      if (modalRmIcon) modalRmIcon.textContent = '+';
    }
    modalHighlightsEl.innerHTML = project.highlights
      .map(function (line) {
        return '<li>' + escapeHtml(line) + '</li>';
      })
      .join('');

    if (project.liveUrl) {
      modalLiveLinkEl.href = project.liveUrl;
      modalLiveLinkEl.textContent = project.liveLabel || 'Open Live App ↗';
      modalLiveLinkEl.style.display = 'inline-flex';
    } else {
      modalLiveLinkEl.style.display = 'none';
    }

    modalVideoEl.poster = project.poster;
    modalVideoEl.src = project.video;
    modalVideoEl.currentTime = 0;

    modalBackdropEl.classList.add('is-open');
    modalBackdropEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var playPromise = modalVideoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () {});
    }

    if (modalCloseEl) modalCloseEl.focus();
  }

  function closeModal() {
    if (!modalBackdropEl || !modalBackdropEl.classList.contains('is-open')) return;
    modalBackdropEl.classList.remove('is-open');
    modalBackdropEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalVideoEl) {
      modalVideoEl.pause();
      modalVideoEl.removeAttribute('src');
      modalVideoEl.load();
    }
    state.modalProject = null;
  }

  /* ---------- Fairline Scroll Choreography Engine ---------- */
  var ticking = false;

  function runScrollEffects() {
    ticking = false;
    var winH = window.innerHeight || 900;
    var winW = window.innerWidth || 1440;
    var scrollY = window.scrollY || window.pageYOffset || 0;

    /* 1. Sticky Header State + Dark Zone Adaptation */
    if (headerEl) {
      headerEl.classList.toggle('is-scrolled', scrollY > 18);
      if (darkZoneEl) {
        var darkRect = darkZoneEl.getBoundingClientRect();
        var inDark = darkRect.top <= 72 && darkRect.bottom >= 72;
        headerEl.classList.toggle('is-dark-header', inDark);
      }
    }

    /* 2. Scroll-Linked Word-by-Word Ink Reveal */
    if (revealSectionEl && revealWords.length && !reducedMotion) {
      var revRect = revealSectionEl.getBoundingClientRect();
      var revProgress = logic.clamp01((winH * 0.82 - revRect.top) / (revRect.height * 0.72 + winH * 0.25));
      var litCount = logic.computeWordRevealCount(revProgress, revealWords.length);
      for (var i = 0; i < revealWords.length; i++) {
        revealWords[i].classList.toggle('is-lit', i < litCount);
      }
    } else if (reducedMotion) {
      revealWords.forEach(function (w) {
        w.classList.add('is-lit');
      });
    }

    /* 3. Dual-Style Kinetic Marquee Horizontal Drift */
    if (kineticMarqueeEl && !reducedMotion) {
      var shiftX = -((scrollY * 0.28) % 620);
      kineticMarqueeEl.style.transform = 'translate3d(' + shiftX.toFixed(1) + 'px, 0, 0)';
    }

    /* 4. Pinned Horizontal Services Track with Subtle 3D Tilt (Desktop > 1080px) */
    if (pillarsShellEl && pillarsTrackEl && pillarCards.length && winW > 1080) {
      var shellRect = pillarsShellEl.getBoundingClientRect();
      var scrollable = pillarsShellEl.offsetHeight - winH;
      var progress = logic.computeTrackProgress(shellRect.top, scrollable);
      var maxTranslate = Math.max(0, pillarsTrackEl.scrollWidth - (pillarsTrackEl.parentElement.clientWidth || 720) + 12);
      var currentX = -(progress * maxTranslate);

      if (!reducedMotion) {
        pillarsTrackEl.style.transform = 'translate3d(' + currentX.toFixed(1) + 'px, 0, 0)';
        var tiltAngle = (progress - 0.5) * -4.2;
        pillarCards.forEach(function (card, idx) {
          var offsetY = Math.sin(progress * Math.PI + idx * 0.85) * 6;
          card.style.transform =
            'rotateY(' + tiltAngle.toFixed(2) + 'deg) translateY(' + offsetY.toFixed(1) + 'px)';
        });
      }

      var activeIdx = Math.min(pillarCards.length, Math.max(1, Math.round(progress * (pillarCards.length - 1)) + 1));
      state.pillarStep = activeIdx - 1;
      if (pillarsCounterEl) {
        pillarsCounterEl.textContent = String(activeIdx).padStart(2, '0') + ' / ' + String(pillarCards.length).padStart(2, '0');
      }
    }

    /* 5. Kinetic Opposing Split Closing Headline */
    if (ctaSectionEl && kshLine1 && kshLine2 && !reducedMotion) {
      var ctaRect = ctaSectionEl.getBoundingClientRect();
      var ctaP = logic.clamp01((winH - ctaRect.top) / (winH * 0.95));
      var offset = (1 - ctaP) * 56;
      kshLine1.style.transform = 'translate3d(' + (-offset).toFixed(1) + 'px, 0, 0)';
      kshLine2.style.transform = 'translate3d(' + offset.toFixed(1) + 'px, 0, 0)';
    }

    /* 7. Watercolor Skyline Gentle Parallax */
    if (skylineImgEl && !reducedMotion) {
      var skyRect = skylineImgEl.getBoundingClientRect();
      if (skyRect.top < winH && skyRect.bottom > 0) {
        var skyP = logic.clamp01((winH - skyRect.top) / (winH + skyRect.height));
        var yShift = (skyP - 0.5) * 18;
        skylineImgEl.style.transform = 'translate3d(0, ' + yShift.toFixed(1) + 'px, 0) scale(1.03)';
      }
    }
  }

  function requestScrollTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(runScrollEffects);
    }
  }

  /* Scroll-based Prev/Next stepping for the pinned 4-pillar track */
  function stepPillar(delta) {
    if (!pillarsShellEl) return;
    var nextStep = Math.max(0, Math.min(pillarCards.length - 1, state.pillarStep + delta));
    var shellTop = pillarsShellEl.getBoundingClientRect().top + window.scrollY;
    var scrollable = Math.max(0, pillarsShellEl.offsetHeight - window.innerHeight);
    var targetY = shellTop + (nextStep / (pillarCards.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  /* ---------- Inquiry Form Validation & Submission ---------- */
  function clearFormErrors() {
    ['name', 'email', 'goal'].forEach(function (field) {
      var errEl = document.getElementById('error-' + field);
      if (errEl) errEl.textContent = '';
    });
    if (formStatusEl) {
      formStatusEl.className = 'form-status';
      formStatusEl.textContent = '';
    }
  }

  function handleInquirySubmit(event) {
    event.preventDefault();
    clearFormErrors();

    var payload = {
      name: document.getElementById('inquiry-name').value,
      email: document.getElementById('inquiry-email').value,
      focus: document.getElementById('inquiry-focus').value,
      goal: document.getElementById('inquiry-goal').value,
    };

    var result = logic.validateInquiry(payload);
    if (!result.valid) {
      Object.keys(result.errors).forEach(function (key) {
        var errEl = document.getElementById('error-' + key);
        if (errEl) errEl.textContent = result.errors[key];
      });
      formStatusEl.className = 'form-status is-error';
      formStatusEl.textContent = 'Please fix the highlighted fields before sending your brief.';
      return;
    }

    submitBtnEl.disabled = true;
    submitBtnEl.textContent = 'Sending brief...';

    fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(result.sanitized),
    })
      .then(function (res) {
        return res.json().then(function (body) {
          return { ok: res.ok, body: body };
        });
      })
      .then(function (response) {
        if (!response.ok) {
          throw new Error(response.body.error || 'Could not send brief right now.');
        }
        formStatusEl.className = 'form-status is-success';
        formStatusEl.innerHTML =
          'Brief received for <strong>' +
          escapeHtml(result.sanitized.name) +
          '</strong> (' +
          escapeHtml(result.sanitized.focus) +
          '). I reply within one working day, or email <a href="mailto:aguchiedoxie@gmail.com" style="text-decoration:underline;">aguchiedoxie@gmail.com</a> directly.';
        inquiryFormEl.reset();
      })
      .catch(function (err) {
        formStatusEl.className = 'form-status is-error';
        formStatusEl.textContent = err.message || 'Something went wrong. Please email aguchiedoxie@gmail.com directly.';
      })
      .finally(function () {
        submitBtnEl.disabled = false;
        submitBtnEl.textContent = 'Start a Project →';
      });
  }

  /* ---------- Event Wiring ---------- */
  if (filterBarEl) {
    filterBarEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-category]');
      if (!btn) return;
      state.activeCategory = btn.getAttribute('data-category');
      renderFilters();
      renderSystemsList();
    });
  }

  if (systemsListEl) {
    systemsListEl.addEventListener('click', function (e) {
      var readMoreBtn = e.target.closest('[data-toggle-readmore]');
      if (readMoreBtn) {
        var rmId = readMoreBtn.getAttribute('data-toggle-readmore');
        var nextOpen = !state.expandedReadMore[rmId];
        state.expandedReadMore[rmId] = nextOpen;
        var panel = document.getElementById('readmore-' + rmId);
        if (panel) panel.classList.toggle('is-open', nextOpen);
        readMoreBtn.classList.toggle('is-open', nextOpen);
        readMoreBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        var labelSpan = readMoreBtn.querySelector('span:first-child');
        var iconSpan = readMoreBtn.querySelector('.rm-chevron');
        if (labelSpan) labelSpan.textContent = nextOpen ? 'Show less' : 'Read more';
        if (iconSpan) iconSpan.textContent = nextOpen ? '−' : '+';
        return;
      }
      var openBtn = e.target.closest('[data-open-project]');
      if (openBtn) {
        openModal(openBtn.getAttribute('data-open-project'));
        return;
      }
      var selectBtn = e.target.closest('[data-select-project]');
      if (selectBtn) {
        var id = selectBtn.getAttribute('data-select-project');
        if (state.activeProjectId !== id) {
          state.activeProjectId = id;
          renderSystemsList();
        }
      }
    });
  }

  if (modalReadMoreBtnEl && modalReadMorePanelEl) {
    modalReadMoreBtnEl.addEventListener('click', function () {
      var isOpen = !modalReadMorePanelEl.classList.contains('is-open');
      modalReadMorePanelEl.classList.toggle('is-open', isOpen);
      modalReadMoreBtnEl.classList.toggle('is-open', isOpen);
      modalReadMoreBtnEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      var labelSpan = modalReadMoreBtnEl.querySelector('span:first-child');
      var iconSpan = modalReadMoreBtnEl.querySelector('.rm-chevron');
      if (labelSpan) {
        labelSpan.textContent = isOpen ? 'Show less' : 'Read more: What it is & how it drives sales';
      }
      if (iconSpan) {
        iconSpan.textContent = isOpen ? '−' : '+';
      }
    });
  }

  if (stageOpenBtn) {
    stageOpenBtn.addEventListener('click', function () {
      var id = stageOpenBtn.getAttribute('data-open-project');
      if (id) openModal(id);
    });
  }

  /* Flagship spotlight and footer quick-open buttons for live systems */
  document.querySelectorAll('.flagship-card [data-open-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-open-project'));
    });
  });

  document.querySelectorAll('[data-footer-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-footer-project'));
    });
  });

  var footerSendBtn = document.getElementById('footer-send-message');
  if (footerSendBtn) {
    footerSendBtn.addEventListener('click', function () {
      var nameInput = document.getElementById('inquiry-name');
      if (nameInput) {
        window.setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 450);
      }
    });
  }

  if (pillarPrevBtn) pillarPrevBtn.addEventListener('click', function () { stepPillar(-1); });
  if (pillarNextBtn) pillarNextBtn.addEventListener('click', function () { stepPillar(1); });

  if (modalCloseEl) modalCloseEl.addEventListener('click', closeModal);
  if (modalBackdropEl) {
    modalBackdropEl.addEventListener('click', function (e) {
      if (e.target === modalBackdropEl) closeModal();
    });
  }

  if (modalStartBtnEl) {
    modalStartBtnEl.addEventListener('click', function () {
      var proj = state.modalProject;
      closeModal();
      var goalInput = document.getElementById('inquiry-goal');
      if (proj && goalInput && !goalInput.value.trim()) {
        goalInput.value = 'I want to build a system similar to ' + proj.title + ' for my business.';
      }
      if (ctaSectionEl) ctaSectionEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  if (inquiryFormEl) inquiryFormEl.addEventListener('submit', handleInquirySubmit);

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick);

  /* ---------- Services Horizontal Pinned Track ---------- */
  function initServices() {
    var trackEl = pillarsTrackEl;
    var services = logic.SERVICES || [];
    if (!trackEl || !services.length) return;

    trackEl.innerHTML = services
      .map(function (svc, idx) {
        var cardTone = 'pillar-card-' + ((idx % 6) + 1);
        return (
          '<article class="pillar-card ' + cardTone + '">' +
          '<div>' +
          '<div class="pillar-top">' +
          '<span class="pillar-num">' + escapeHtml(svc.num) + '</span>' +
          '<span class="pillar-tag">' + escapeHtml(svc.kicker) + '</span>' +
          '</div>' +
          '<h3 class="pillar-card-title">' + escapeHtml(svc.title) + '</h3>' +
          '<p class="pillar-card-body">' + escapeHtml(svc.summary) + '</p>' +
          '</div>' +
          '<div class="pillar-outcome-box">' +
          '<span class="pillar-outcome-kicker">What you get</span>' +
          '<span class="pillar-outcome-text">' + escapeHtml(svc.deliverable) + '</span>' +
          '<button type="button" class="pillar-inquire-btn" data-service-focus="' + escapeHtml(svc.inquiryFocus) + '">' +
          'Start this service →' +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    pillarCards = Array.from(trackEl.querySelectorAll('.pillar-card'));
    if (pillarsCounterEl) {
      pillarsCounterEl.textContent = '01 / ' + String(pillarCards.length).padStart(2, '0');
    }

    trackEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-service-focus]');
      if (!btn) return;
      var focusVal = btn.getAttribute('data-service-focus');
      var focusSelect = document.getElementById('inquiry-focus');
      var targetSec = document.getElementById('start-project');
      if (focusSelect && focusVal) {
        focusSelect.value = focusVal;
      }
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      var nameInput = document.getElementById('inquiry-name');
      if (nameInput) {
        window.setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 350);
      }
    });
  }

  /* ---------- Interactive Scattered Lego Toolbox ---------- */
  function initToolbox() {
    var trayEl = document.getElementById('toolbox-tray');
    var filtersEl = document.getElementById('toolbox-filters');
    var rescatterBtn = document.getElementById('toolbox-rescatter');
    var tidyBtn = document.getElementById('toolbox-tidy');
    var activeNameEl = document.getElementById('toolbox-active-name');
    var activeRoleEl = document.getElementById('toolbox-active-role');

    var tools = logic.TOOLS || [];
    var categories = logic.TOOL_CATEGORIES || [];
    if (!trayEl || !tools.length) return;

    var activeCategory = 'all';
    var isTidy = false;
    var scatterSeed = 1;
    var pinnedToolId = null;

    function setReadout(tool) {
      if (!activeNameEl || !activeRoleEl) return;
      if (!tool) {
        activeNameEl.textContent = 'Hover or tap any piece';
        activeRoleEl.textContent = 'All ' + tools.length + ' AI, cloud, coding, and growth tools ready for production.';
        return;
      }
      activeNameEl.textContent = tool.name;
      activeRoleEl.textContent = tool.role;
    }

    function renderToolFilters() {
      if (!filtersEl) return;
      filtersEl.innerHTML = categories
        .map(function (cat) {
          var isSelected = cat.id === activeCategory;
          return (
            '<button type="button" class="toolbox-filter-btn' +
            (isSelected ? ' is-active' : '') +
            '" data-tool-cat="' +
            cat.id +
            '" aria-pressed="' +
            (isSelected ? 'true' : 'false') +
            '">' +
            escapeHtml(cat.label) +
            '</button>'
          );
        })
        .join('');
    }

    function renderBricks() {
      trayEl.innerHTML = tools
        .map(function (tool) {
          return (
            '<div class="lego-slot">' +
            '<button type="button" class="lego-brick" data-tool-id="' +
            escapeHtml(tool.id) +
            '" data-tool-category="' +
            escapeHtml(tool.category) +
            '" style="--brick-rot:' +
            tool.rot +
            'deg;--brick-dx:' +
            tool.dx +
            'px;--brick-dy:' +
            tool.dy +
            'px;--brick-accent:' +
            tool.accent +
            ';" aria-label="' +
            escapeHtml(tool.name) +
            ': ' +
            escapeHtml(tool.role) +
            '">' +
            '<span class="lego-studs" aria-hidden="true"><span></span><span></span></span>' +
            '<span class="lego-face">' +
            '<img class="lego-icon" src="' +
            escapeHtml(tool.icon) +
            '" alt="' +
            escapeHtml(tool.name) +
            '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
            '</span>' +
            '<span class="lego-tooltip" role="tooltip">' +
            escapeHtml(tool.name) +
            '</span>' +
            '</button>' +
            '</div>'
          );
        })
        .join('');
    }

    function applyFilterState() {
      var bricks = trayEl.querySelectorAll('.lego-brick');
      bricks.forEach(function (brick) {
        var cat = brick.getAttribute('data-tool-category');
        var matches = activeCategory === 'all' || cat === activeCategory;
        brick.classList.toggle('is-dimmed', !matches);
      });
    }

    function syncPinnedClass() {
      var bricks = trayEl.querySelectorAll('.lego-brick');
      bricks.forEach(function (brick) {
        var id = brick.getAttribute('data-tool-id');
        brick.classList.toggle('is-pinned', id === pinnedToolId);
      });
    }

    renderToolFilters();
    renderBricks();

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-tool-cat]');
        if (!btn) return;
        activeCategory = btn.getAttribute('data-tool-cat') || 'all';
        renderToolFilters();
        applyFilterState();
      });
    }

    if (rescatterBtn) {
      rescatterBtn.addEventListener('click', function () {
        scatterSeed += 1;
        isTidy = false;
        trayEl.classList.remove('is-tidy');
        if (tidyBtn) {
          tidyBtn.classList.remove('is-active');
          tidyBtn.setAttribute('aria-pressed', 'false');
        }
        var transforms = logic.generateScatterTransforms(tools, scatterSeed);
        var map = {};
        transforms.forEach(function (t) {
          map[t.id] = t;
        });
        trayEl.querySelectorAll('.lego-brick').forEach(function (brick) {
          var id = brick.getAttribute('data-tool-id');
          var t = map[id];
          if (t) {
            brick.style.setProperty('--brick-rot', t.rot + 'deg');
            brick.style.setProperty('--brick-dx', t.dx + 'px');
            brick.style.setProperty('--brick-dy', t.dy + 'px');
          }
        });
      });
    }

    if (tidyBtn) {
      tidyBtn.addEventListener('click', function () {
        isTidy = !isTidy;
        trayEl.classList.toggle('is-tidy', isTidy);
        tidyBtn.classList.toggle('is-active', isTidy);
        tidyBtn.setAttribute('aria-pressed', isTidy ? 'true' : 'false');
      });
    }

    trayEl.addEventListener('mouseover', function (e) {
      var brick = e.target.closest('.lego-brick');
      if (!brick) return;
      var id = brick.getAttribute('data-tool-id');
      var tool = tools.find(function (t) {
        return t.id === id;
      });
      if (tool) setReadout(tool);
    });

    trayEl.addEventListener('focusin', function (e) {
      var brick = e.target.closest('.lego-brick');
      if (!brick) return;
      var id = brick.getAttribute('data-tool-id');
      var tool = tools.find(function (t) {
        return t.id === id;
      });
      if (tool) setReadout(tool);
    });

    trayEl.addEventListener('mouseleave', function () {
      if (pinnedToolId) {
        var pinned = tools.find(function (t) {
          return t.id === pinnedToolId;
        });
        setReadout(pinned || null);
      } else {
        setReadout(null);
      }
    });

    trayEl.addEventListener('click', function (e) {
      var brick = e.target.closest('.lego-brick');
      if (!brick) return;
      var id = brick.getAttribute('data-tool-id');
      pinnedToolId = pinnedToolId === id ? null : id;
      syncPinnedClass();
      var tool = tools.find(function (t) {
        return t.id === pinnedToolId;
      });
      setReadout(tool || null);
    });
  }

  /* ---------- Redesigned Editorial Client Reviews (Spotlight + Roster) ---------- */
  function initClientReviews() {
    var filtersEl = document.getElementById('reviews-filters');
    var rosterEl = document.getElementById('review-roster');
    var rosterCountEl = document.getElementById('review-roster-count');
    var counterEl = document.getElementById('review-spotlight-counter');
    var metaEl = document.getElementById('review-spotlight-meta');
    var bodyEl = document.getElementById('review-spotlight-body');
    var quoteEl = document.getElementById('review-spotlight-quote');
    var avatarEl = document.getElementById('review-spotlight-avatar');
    var nameEl = document.getElementById('review-spotlight-name');
    var roleEl = document.getElementById('review-spotlight-role');
    var prevBtn = document.getElementById('review-prev');
    var nextBtn = document.getElementById('review-next');

    var reviews = logic.CLIENT_REVIEWS || [];
    if (!rosterEl || !quoteEl || !reviews.length) return;

    var activeFilter = 'all';
    var activeIndex = 0;
    var swapTimer = null;

    var filterTabs = [
      { id: 'all', label: 'All Reviews', count: reviews.length },
      { id: 'automation', label: 'YouTube & Automation', count: logic.filterReviews(reviews, 'automation').length },
      { id: 'web', label: 'Websites & Web Apps', count: logic.filterReviews(reviews, 'web').length },
    ];

    function getVisibleReviews() {
      return logic.filterReviews(reviews, activeFilter);
    }

    function renderReviewFilters() {
      if (!filtersEl) return;
      filtersEl.innerHTML = filterTabs
        .map(function (tab) {
          var isSelected = tab.id === activeFilter;
          return (
            '<button type="button" class="reviews-filter-btn' +
            (isSelected ? ' is-active' : '') +
            '" data-review-filter="' +
            tab.id +
            '" aria-pressed="' +
            (isSelected ? 'true' : 'false') +
            '">' +
            escapeHtml(tab.label) +
            ' (' +
            tab.count +
            ')</button>'
          );
        })
        .join('');
    }

    function renderSpotlight(animate) {
      var visible = getVisibleReviews();
      if (!visible.length) return;
      if (activeIndex >= visible.length) activeIndex = 0;
      var rev = visible[activeIndex];

      function applyContent() {
        if (counterEl) {
          counterEl.textContent =
            String(activeIndex + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
        }
        if (metaEl) {
          metaEl.textContent = rev.projectType + ' · ' + rev.outcome;
        }
        if (quoteEl) {
          quoteEl.textContent = rev.quote;
        }
        if (avatarEl) {
          avatarEl.textContent = rev.initials;
        }
        if (nameEl) {
          nameEl.textContent = rev.name;
        }
        if (roleEl) {
          roleEl.textContent = 'Client · ' + rev.projectType;
        }
      }

      if (swapTimer) {
        window.clearTimeout(swapTimer);
        swapTimer = null;
      }

      if (animate && bodyEl && !reducedMotion) {
        bodyEl.classList.add('is-switching');
        swapTimer = window.setTimeout(function () {
          applyContent();
          bodyEl.classList.remove('is-switching');
        }, 140);
      } else {
        applyContent();
        if (bodyEl) bodyEl.classList.remove('is-switching');
      }
    }

    function renderRoster() {
      var visible = getVisibleReviews();
      if (rosterCountEl) {
        rosterCountEl.textContent = visible.length + (visible.length === 1 ? ' Verified Client' : ' Verified Clients');
      }
      rosterEl.innerHTML = visible
        .map(function (rev, idx) {
          var isSelected = idx === activeIndex;
          return (
            '<button type="button" class="review-roster-item' +
            (isSelected ? ' is-active' : '') +
            '" role="tab" aria-selected="' +
            (isSelected ? 'true' : 'false') +
            '" data-review-index="' +
            idx +
            '">' +
            '<span class="roster-num">' +
            String(idx + 1).padStart(2, '0') +
            '</span>' +
            '<span class="roster-avatar" aria-hidden="true">' +
            escapeHtml(rev.initials) +
            '</span>' +
            '<span class="roster-info">' +
            '<span class="roster-name">' +
            escapeHtml(rev.name) +
            '</span>' +
            '<span class="roster-meta">' +
            escapeHtml(rev.projectType) +
            '</span>' +
            '</span>' +
            '<span class="roster-arrow" aria-hidden="true">→</span>' +
            '</button>'
          );
        })
        .join('');
    }

    function selectReview(nextIdx, animate) {
      var visible = getVisibleReviews();
      if (!visible.length) return;
      activeIndex = logic.getNextSlideIndex(nextIdx, visible.length, 0);
      renderRoster();
      renderSpotlight(animate);
    }

    renderReviewFilters();
    renderRoster();
    renderSpotlight(false);

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-review-filter]');
        if (!btn) return;
        activeFilter = btn.getAttribute('data-review-filter') || 'all';
        activeIndex = 0;
        renderReviewFilters();
        renderRoster();
        renderSpotlight(true);
      });
    }

    rosterEl.addEventListener('click', function (e) {
      var item = e.target.closest('[data-review-index]');
      if (!item) return;
      var idx = parseInt(item.getAttribute('data-review-index'), 10);
      if (!Number.isNaN(idx) && idx !== activeIndex) {
        selectReview(idx, true);
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        var visible = getVisibleReviews();
        var nextIdx = logic.getNextSlideIndex(activeIndex, visible.length, -1);
        selectReview(nextIdx, true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var visible = getVisibleReviews();
        var nextIdx = logic.getNextSlideIndex(activeIndex, visible.length, 1);
        selectReview(nextIdx, true);
      });
    }
  }

  /* ---------- Pop-Out Impact Metrics Strip ---------- */
  function initImpactMetrics() {
    var gridEl = document.getElementById('impact-metrics-grid');
    var metrics = logic.IMPACT_METRICS || [];
    if (!gridEl || !metrics.length) return;

    gridEl.innerHTML = metrics
      .map(function (item, idx) {
        return (
          '<article class="impact-metric-card" style="--pop-delay:' +
          idx * 85 +
          'ms">' +
          '<div class="impact-metric-num" data-target-val="' +
          escapeHtml(item.value) +
          '" data-suffix="' +
          escapeHtml(item.suffix) +
          '">' +
          escapeHtml(item.value + item.suffix) +
          '</div>' +
          '<h3 class="impact-metric-label">' +
          escapeHtml(item.label) +
          '</h3>' +
          '<p class="impact-metric-detail">' +
          escapeHtml(item.detail) +
          '</p>' +
          '</article>'
        );
      })
      .join('');

    var cards = Array.from(gridEl.querySelectorAll('.impact-metric-card'));
    var nums = Array.from(gridEl.querySelectorAll('.impact-metric-num'));

    function revealAll(animateCount) {
      cards.forEach(function (c) {
        c.classList.add('is-popped');
      });
      if (!animateCount || reducedMotion) return;
      nums.forEach(function (el) {
        var target = parseInt(el.getAttribute('data-target-val'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        if (Number.isNaN(target)) return;
        var duration = 680;
        var start = performance.now();
        function step(now) {
          var t = logic.clamp01((now - start) / duration);
          var eased = 1 - Math.pow(1 - t, 3);
          var current = Math.max(1, Math.round(eased * target));
          el.textContent = (t >= 1 ? target : current) + suffix;
          if (t < 1) {
            window.requestAnimationFrame(step);
          }
        }
        window.requestAnimationFrame(step);
      });
    }

    if (reducedMotion || typeof window.IntersectionObserver !== 'function') {
      revealAll(false);
      return;
    }

    var triggered = false;
    var observer = new window.IntersectionObserver(
      function (entries) {
        if (triggered) return;
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            triggered = true;
            revealAll(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(gridEl);
  }

  /* ---------- Initialize ---------- */
  initImpactMetrics();
  renderFilters();
  renderSystemsList();
  initServices();
  initToolbox();
  initClientReviews();
  runScrollEffects();
})();
