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
    mobileExpanded: {
      projects: false,
      deliveries: false,
      reviews: false,
      services: false,
      about: false,
      tools: false,
    },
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
  var stageTypeBadgeEl = document.getElementById('stage-type-badge');
  var stageMetricEl = document.getElementById('stage-metric');
  var stageLiveLinkEl = document.getElementById('stage-live-link');

  var ctaSectionEl = document.getElementById('start-project');
  var kshLine1 = document.getElementById('ksh-line-1');
  var kshLine2 = document.getElementById('ksh-line-2');
  var skylineImgEl = document.getElementById('footer-skyline-img');

  var modalBackdropEl = document.getElementById('walkthrough-modal');
  var modalCloseEl = document.getElementById('modal-close');
  var modalTitleEl = document.getElementById('modal-title');
  var modalTypeBadgeEl = document.getElementById('modal-type-badge');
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
    if (stageTypeBadgeEl) {
      var isLive = project.buildType === 'live-product';
      stageTypeBadgeEl.textContent = project.buildTypeLabel || (isLive ? 'Live Product' : 'Concept Demo');
      stageTypeBadgeEl.className = 'stage-type-badge ' + (isLive ? 'is-live-product' : 'is-concept-demo');
    }
    stageMetricEl.textContent = project.metric;
    stageOpenBtn.setAttribute('data-open-project', project.id);
    stageOpenBtn.setAttribute('aria-label', 'Watch walkthrough for ' + project.title);

    if (project.liveUrl) {
      stageLiveLinkEl.href = project.liveUrl;
      stageLiveLinkEl.textContent = project.liveLabel || 'Open Concept App ↗';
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
        var isLiveBuild = project.buildType === 'live-product';
        var isMobileHidden = !state.mobileExpanded.projects && idx >= 2;
        var typeBadgeHtml =
          '<span class="build-type-badge ' +
          (isLiveBuild ? 'is-live-product' : 'is-concept-demo') +
          '">' +
          escapeHtml(project.buildTypeLabel || (isLiveBuild ? 'Live Product' : 'Concept Demo')) +
          '</span>';

        return (
          '<article class="system-row' +
          (isActive ? ' is-active' : '') +
          (isMobileHidden ? ' is-mobile-hidden' : '') +
          '" data-project-id="' +
          escapeHtml(project.id) +
          '" data-build-type="' +
          escapeHtml(project.buildType || 'concept-demo') +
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
          '<span class="system-row-meta-col">' +
          typeBadgeHtml +
          '<span class="system-row-domain">' +
          escapeHtml(project.domain) +
          '</span>' +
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

    var projToggleBtn = document.getElementById('projects-mobile-toggle');
    if (projToggleBtn) {
      var hiddenProjCount = Math.max(0, visible.length - 2);
      if (hiddenProjCount === 0) {
        projToggleBtn.classList.add('is-empty-toggle');
      } else {
        projToggleBtn.classList.remove('is-empty-toggle');
        projToggleBtn.setAttribute('aria-expanded', state.mobileExpanded.projects ? 'true' : 'false');
        projToggleBtn.textContent = state.mobileExpanded.projects
          ? 'Show fewer projects ↑'
          : 'Show ' + hiddenProjCount + ' more concept demos ↓';
      }
    }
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
    if (modalTypeBadgeEl) {
      var isModalLive = project.buildType === 'live-product';
      modalTypeBadgeEl.textContent = project.buildTypeLabel || (isModalLive ? 'Live Product' : 'Concept Demo');
      modalTypeBadgeEl.className = 'build-type-badge ' + (isModalLive ? 'is-live-product' : 'is-concept-demo');
    }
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

    /* 4. Services section now uses a compact scannable 3x2 grid (no pinned scroll trap) */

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

    var payload = result.sanitized;
    var mailtoSubject = encodeURIComponent('Project Brief: ' + payload.focus + ' (' + payload.name + ')');
    var mailtoBody = encodeURIComponent(
      'Name: ' + payload.name + '\n' +
      'Email: ' + payload.email + '\n' +
      'Focus: ' + payload.focus + '\n\n' +
      'Goal:\n' + payload.goal
    );
    var mailtoHref = 'mailto:aguchiedoxie@gmail.com?subject=' + mailtoSubject + '&body=' + mailtoBody;

    var isLocalHost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    var submitPromise;
    if (isLocalHost) {
      submitPromise = fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).then(function (res) {
        return res.json().then(function (body) {
          if (!res.ok) throw new Error(body.error || 'Could not send brief right now.');
          return body;
        });
      });
    } else {
      var formBody = new URLSearchParams({
        'form-name': 'project-brief',
        name: payload.name,
        email: payload.email,
        focus: payload.focus,
        goal: payload.goal,
      }).toString();

      submitPromise = fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody,
      }).then(function (res) {
        if (!res.ok) throw new Error('Static form endpoint unavailable.');
        return { ok: true };
      });
    }

    submitPromise
      .then(function () {
        formStatusEl.className = 'form-status is-success';
        formStatusEl.innerHTML =
          'Brief received for <strong>' +
          escapeHtml(payload.name) +
          '</strong> (' +
          escapeHtml(payload.focus) +
          '). I reply within 24 hours, or you can email <a href="' +
          mailtoHref +
          '" style="text-decoration:underline;">aguchiedoxie@gmail.com</a> directly.';
        inquiryFormEl.reset();
      })
      .catch(function () {
        formStatusEl.className = 'form-status is-error';
        formStatusEl.innerHTML =
          'Could not submit automatically right now. <a href="' +
          mailtoHref +
          '" style="text-decoration:underline;font-weight:700;">Click here to send your pre-filled brief via email</a> to aguchiedoxie@gmail.com.';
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

  /* ---------- Compact 3x2 Services Bento Grid ---------- */
  function initServices() {
    var trackEl = pillarsTrackEl;
    var servicesSec = document.getElementById('services');
    var toggleBtn = document.getElementById('services-mobile-toggle');
    var services = logic.SERVICES || [];
    if (!trackEl || !services.length) return;

    function syncServicesDisclosure() {
      if (servicesSec) {
        servicesSec.classList.toggle('is-mobile-collapsed', !state.mobileExpanded.services);
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', state.mobileExpanded.services ? 'true' : 'false');
        toggleBtn.textContent = state.mobileExpanded.services
          ? 'Hide Services −'
          : 'See All Services (' + services.length + ') +';
      }
    }

    function renderServicesCards() {
      trackEl.innerHTML = services
        .map(function (svc, idx) {
          var cardTone = 'pillar-card-' + ((idx % 6) + 1);
          return (
            '<article class="pillar-card ' +
            cardTone +
            '">' +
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
      syncServicesDisclosure();
    }

    renderServicesCards();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        state.mobileExpanded.services = !state.mobileExpanded.services;
        syncServicesDisclosure();
      });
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

  /* ---------- Shipped Client Systems Strip ---------- */
  function initClientDeliveries() {
    var gridEl = document.getElementById('client-deliveries-grid');
    var toggleBtn = document.getElementById('deliveries-mobile-toggle');
    var items = logic.CLIENT_ENGAGEMENTS || [];
    if (!gridEl || !items.length) return;

    function renderDeliveries() {
      gridEl.innerHTML = items
        .map(function (item, idx) {
          var isMobileHidden = !state.mobileExpanded.deliveries && idx >= 2;
          return (
            '<article class="client-delivery-card' +
            (isMobileHidden ? ' is-mobile-hidden' : '') +
            '">' +
            '<div class="cdc-top">' +
            '<span class="cdc-client">' +
            escapeHtml(item.client) +
            '</span>' +
            '<span class="build-type-badge is-client-work">' +
            escapeHtml(item.badge) +
            '</span>' +
            '</div>' +
            '<div class="cdc-metric-row">' +
            '<span class="cdc-metric-val">' +
            escapeHtml(item.metricHeadline || '') +
            '</span>' +
            '<span class="cdc-metric-sub">' +
            escapeHtml(item.metricSub || '') +
            '</span>' +
            '</div>' +
            '<h4 class="cdc-title">' +
            escapeHtml(item.title) +
            '</h4>' +
            '<p class="cdc-desc">' +
            escapeHtml(item.deliverable) +
            '</p>' +
            '<div class="cdc-footer">' +
            '<span class="cdc-outcome">' +
            escapeHtml(item.outcome) +
            '</span>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      if (toggleBtn) {
        var extraCount = Math.max(0, items.length - 2);
        toggleBtn.setAttribute('aria-expanded', state.mobileExpanded.deliveries ? 'true' : 'false');
        toggleBtn.textContent = state.mobileExpanded.deliveries
          ? 'Show fewer client systems ↑'
          : 'Show ' + extraCount + ' more client systems ↓';
      }
    }

    renderDeliveries();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        state.mobileExpanded.deliveries = !state.mobileExpanded.deliveries;
        renderDeliveries();
      });
    }
  }

  /* ---------- High-Volume Visible Wall of Client Proof ---------- */
  function initClientReviews() {
    var filtersEl = document.getElementById('reviews-filters');
    var summaryEl = document.getElementById('reviews-summary-bar');
    var wallEl = document.getElementById('reviews-wall');
    var toggleBtn = document.getElementById('reviews-mobile-toggle');

    var reviews = logic.CLIENT_REVIEWS || [];
    var summaryItems = logic.PROOF_SUMMARY || [];
    if (!wallEl || !reviews.length) return;

    if (summaryEl && summaryItems.length) {
      summaryEl.innerHTML = summaryItems
        .map(function (item) {
          return (
            '<div class="proof-summary-item">' +
            '<span class="psi-value">' +
            escapeHtml(item.value) +
            '</span>' +
            '<span class="psi-label">' +
            escapeHtml(item.label) +
            '</span>' +
            '<span class="psi-sub">' +
            escapeHtml(item.sub) +
            '</span>' +
            '</div>'
          );
        })
        .join('');
    }

    var activeFilter = 'all';

    var filterTabs = [
      { id: 'all', label: 'All Reviews', count: reviews.length },
      { id: 'automation', label: 'YouTube & Automation', count: logic.filterReviews(reviews, 'automation').length },
      { id: 'web', label: 'Websites & Web Apps', count: logic.filterReviews(reviews, 'web').length },
    ];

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

    function renderProofWall() {
      var visible = logic.filterReviews(reviews, activeFilter);
      wallEl.innerHTML = visible
        .map(function (rev, idx) {
          var isLead = idx === 0 && visible.length >= 4;
          var isMobileHidden = !state.mobileExpanded.reviews && idx >= 2;
          return (
            '<article class="review-proof-card' +
            (isLead ? ' is-lead-proof' : '') +
            (isMobileHidden ? ' is-mobile-hidden' : '') +
            '" data-review-id="' +
            escapeHtml(rev.id) +
            '">' +
            '<div class="rpc-top">' +
            '<span class="rpc-stars" aria-label="5 out of 5 stars">★★★★★</span>' +
            '<span class="rpc-badge">Client Work · ' +
            escapeHtml(rev.projectType) +
            '</span>' +
            '</div>' +
            '<blockquote class="rpc-quote">“' +
            escapeHtml(rev.quote) +
            '”</blockquote>' +
            '<div class="rpc-footer">' +
            '<div class="rpc-person">' +
            '<span class="rpc-avatar" aria-hidden="true">' +
            escapeHtml(rev.initials) +
            '</span>' +
            '<div>' +
            '<strong class="rpc-name">' +
            escapeHtml(rev.name) +
            '</strong>' +
            '<span class="rpc-outcome">' +
            escapeHtml(rev.outcome) +
            '</span>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      if (toggleBtn) {
        var extraCount = Math.max(0, visible.length - 2);
        if (extraCount === 0) {
          toggleBtn.classList.add('is-empty-toggle');
        } else {
          toggleBtn.classList.remove('is-empty-toggle');
          toggleBtn.setAttribute('aria-expanded', state.mobileExpanded.reviews ? 'true' : 'false');
          toggleBtn.textContent = state.mobileExpanded.reviews
            ? 'Show fewer reviews ↑'
            : 'Read ' + extraCount + ' more client reviews ↓';
        }
      }
    }

    renderReviewFilters();
    renderProofWall();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        state.mobileExpanded.reviews = !state.mobileExpanded.reviews;
        renderProofWall();
      });
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-review-filter]');
        if (!btn) return;
        activeFilter = btn.getAttribute('data-review-filter') || 'all';
        renderReviewFilters();
        renderProofWall();
      });
    }
  }

  /* ---------- Mobile Progressive Disclosure for Optional Depth Sections ---------- */
  function initMobileDisclosures() {
    var projToggleBtn = document.getElementById('projects-mobile-toggle');
    if (projToggleBtn) {
      projToggleBtn.addEventListener('click', function () {
        state.mobileExpanded.projects = !state.mobileExpanded.projects;
        renderSystemsList();
      });
    }

    var aboutSec = document.getElementById('about-me');
    var aboutToggle = document.getElementById('about-mobile-toggle');
    if (aboutSec && aboutToggle) {
      aboutToggle.addEventListener('click', function () {
        state.mobileExpanded.about = !state.mobileExpanded.about;
        aboutSec.classList.toggle('is-mobile-collapsed', !state.mobileExpanded.about);
        aboutToggle.setAttribute('aria-expanded', state.mobileExpanded.about ? 'true' : 'false');
        aboutToggle.textContent = state.mobileExpanded.about
          ? 'Hide About & Process −'
          : 'Read About & Process +';
      });
    }

    var toolsSec = document.getElementById('tools');
    var toolsToggle = document.getElementById('tools-mobile-toggle');
    if (toolsSec && toolsToggle) {
      toolsToggle.addEventListener('click', function () {
        state.mobileExpanded.tools = !state.mobileExpanded.tools;
        toolsSec.classList.toggle('is-mobile-collapsed', !state.mobileExpanded.tools);
        toolsToggle.setAttribute('aria-expanded', state.mobileExpanded.tools ? 'true' : 'false');
        toolsToggle.textContent = state.mobileExpanded.tools
          ? 'Hide 25-Tool Stack −'
          : 'Show 25-Tool Stack +';
      });
    }

    // Auto-expand collapsed mobile drawers when a visitor jumps straight to them via CTA links
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (href === '#services' && !state.mobileExpanded.services) {
        var svcBtn = document.getElementById('services-mobile-toggle');
        if (svcBtn) svcBtn.click();
      } else if (href === '#about-me' && !state.mobileExpanded.about && aboutToggle) {
        aboutToggle.click();
      } else if (href === '#tools' && !state.mobileExpanded.tools && toolsToggle) {
        toolsToggle.click();
      }
    });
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
  initClientDeliveries();
  initServices();
  initToolbox();
  initClientReviews();
  initMobileDisclosures();
  runScrollEffects();
})();
