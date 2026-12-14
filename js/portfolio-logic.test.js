const test = require('node:test');
const assert = require('node:assert/strict');
const {
  PROJECTS,
  CATEGORIES,
  filterProjects,
  getCategoryCounts,
  validateInquiry,
} = require('./portfolio-logic');

const fs = require('node:fs');
const path = require('node:path');

test('catalog includes rezmo.online plus all 7 attached showcase builds with HD masters', () => {
  assert.equal(PROJECTS.length, 8);
  const rezmo = PROJECTS.find((p) => p.id === 'rezmo');
  assert.ok(rezmo);
  assert.equal(rezmo.domain, 'rezmo.online');

  const hdVideos = PROJECTS.filter((p) => p.video.startsWith('videos/hd/') && p.video.endsWith('-hd.mp4'));
  assert.equal(hdVideos.length, 8);

  const rootDir = path.resolve(__dirname, '..');
  for (const project of PROJECTS) {
    assert.ok(project.summary.length > 80, `Summary too short for ${project.id}`);
    assert.ok(project.poster.startsWith('images/'), `Missing poster for ${project.id}`);
    assert.ok(fs.existsSync(path.join(rootDir, project.video)), `Missing HD video file: ${project.video}`);
    assert.ok(fs.existsSync(path.join(rootDir, project.poster)), `Missing poster file: ${project.poster}`);
    assert.ok(Array.isArray(project.tags) && project.tags.length === 3);
  }
});

test('filterProjects filters accurately by category and returns all for "all"', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 8);
  assert.equal(filterProjects(PROJECTS, 'ai-cloud').length, 1);
  assert.equal(filterProjects(PROJECTS, 'commerce-luxury').length, 2);
  assert.equal(filterProjects(PROJECTS, 'hospitality-food').length, 3);
  assert.equal(filterProjects(PROJECTS, 'travel-wellness').length, 2);
  assert.equal(filterProjects(PROJECTS, 'nonexistent').length, 0);
});

test('getCategoryCounts totals match all defined categories', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.equal(counts.all, 8);
  const sum = CATEGORIES.filter((c) => c.id !== 'all').reduce(
    (acc, c) => acc + (counts[c.id] || 0),
    0
  );
  assert.equal(sum, PROJECTS.length);
});

test('validateInquiry catches missing or invalid fields and accepts clean payload', () => {
  const emptyResult = validateInquiry({ name: '', email: 'not-an-email', goal: 'hi' });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.goal);

  const okResult = validateInquiry({
    name: '  Elena Vance  ',
    email: 'elena@northstar.io',
    focus: 'AI Systems & Agents',
    goal: 'We want to automate lead qualification and cut our monthly LLM API bills.',
  });
  assert.equal(okResult.valid, true);
  assert.deepEqual(okResult.errors, {});
  assert.equal(okResult.sanitized.name, 'Elena Vance');
  assert.equal(okResult.sanitized.email, 'elena@northstar.io');
});

test('scroll choreography helpers clamp bounds and calculate reveal progress accurately', () => {
  const { clamp01, computeTrackProgress, computeWordRevealCount } = require('./portfolio-logic');
  assert.equal(clamp01(-0.4), 0);
  assert.equal(clamp01(0.5), 0.5);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(NaN), 0);

  assert.equal(computeTrackProgress(100, 1000), 0);
  assert.equal(computeTrackProgress(-500, 1000), 0.5);
  assert.equal(computeTrackProgress(-1400, 1000), 1);
  assert.equal(computeTrackProgress(-200, 0), 0);

  assert.equal(computeWordRevealCount(0, 18), 1);
  assert.equal(computeWordRevealCount(0.5, 18), 9);
  assert.equal(computeWordRevealCount(1, 18), 18);
});

test('hero copy rotator defines 4 clean slides without em dashes and cycles safely', () => {
  const { HERO_SLIDES, getNextSlideIndex } = require('./portfolio-logic');
  assert.equal(HERO_SLIDES.length, 4);
  for (const slide of HERO_SLIDES) {
    assert.ok(slide.line1.length >= 6);
    assert.ok(slide.line2.length >= 6);
    assert.ok(slide.sub.length >= 80);
    assert.equal(slide.line1.includes('—'), false);
    assert.equal(slide.line2.includes('—'), false);
    assert.equal(slide.sub.includes('—'), false);
  }
  assert.equal(getNextSlideIndex(0, 4, 1), 1);
  assert.equal(getNextSlideIndex(3, 4, 1), 0);
  assert.equal(getNextSlideIndex(0, 4, -1), 3);
  assert.equal(getNextSlideIndex(1, 0, 1), 0);
});

test('toolbox includes all 25 tools with valid local SVG assets and working category filters', () => {
  const { TOOLS, TOOL_CATEGORIES, filterTools, generateScatterTransforms } = require('./portfolio-logic');
  assert.equal(TOOLS.length, 25);
  assert.equal(TOOL_CATEGORIES.length, 5);

  const rootDir = path.resolve(__dirname, '..');
  const requiredNames = [
    'Google AI Studio',
    'Google Vertex AI',
    'Google Cloud (GCP)',
    'Microsoft Azure',
    'DeepSeek',
    'Kimi',
    'Claude',
    'OpenAI',
    'Cursor',
    'Grok',
    'Gemini',
    'Claude Code',
    'Slack',
    'Jira',
    'VS Code',
    'Antigravity',
    'GitHub',
    'Hugging Face',
    'YouTube',
    'Google Sheets',
  ];
  const toolNames = TOOLS.map((t) => t.name);
  for (const name of requiredNames) {
    assert.ok(toolNames.includes(name), `Missing required tool: ${name}`);
  }

  for (const tool of TOOLS) {
    assert.ok(fs.existsSync(path.join(rootDir, tool.icon)), `Missing tool icon SVG: ${tool.icon}`);
    assert.equal(tool.role.includes('—'), false);
  }

  assert.equal(filterTools(TOOLS, 'all').length, 25);
  assert.ok(filterTools(TOOLS, 'ai').length >= 8);
  assert.ok(filterTools(TOOLS, 'cloud').length >= 5);
  assert.ok(filterTools(TOOLS, 'dev').length >= 5);
  assert.ok(filterTools(TOOLS, 'ops').length >= 5);

  const scatterA = generateScatterTransforms(TOOLS, 1);
  const scatterB = generateScatterTransforms(TOOLS, 2);
  assert.equal(scatterA.length, 25);
  assert.notEqual(scatterA[0].rot, scatterB[0].rot);
});

test('services, why-work-with-me, and all 7 named client reviews are complete with zero em dashes', () => {
  const { SERVICES, WHY_WORK_WITH_ME, CLIENT_REVIEWS, filterReviews } = require('./portfolio-logic');
  assert.equal(SERVICES.length, 6);
  assert.equal(WHY_WORK_WITH_ME.length, 4);
  assert.equal(CLIENT_REVIEWS.length, 7);

  const clientNames = CLIENT_REVIEWS.map((r) => r.name);
  for (const required of ['Jephter', 'Emmanuel', 'Victor', 'Stephen', 'Kesta', 'Jennifer', 'Michael']) {
    assert.ok(clientNames.includes(required), `Missing client review for ${required}`);
  }

  for (const rev of CLIENT_REVIEWS) {
    assert.ok(rev.quote.length >= 100, `Quote too short for ${rev.name}`);
    assert.equal(rev.quote.includes('—'), false);
    assert.equal(rev.outcome.includes('—'), false);
  }

  for (const svc of SERVICES) {
    assert.equal(svc.summary.includes('—'), false);
    assert.equal(svc.deliverable.includes('—'), false);
  }

  assert.equal(filterReviews(CLIENT_REVIEWS, 'all').length, 7);
  assert.equal(filterReviews(CLIENT_REVIEWS, 'automation').length, 3);
  assert.equal(filterReviews(CLIENT_REVIEWS, 'web').length, 4);
});

test('footer social links have matching local SVG brand images on disk', () => {
  const rootDir = path.resolve(__dirname, '..');
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const expectedIcons = [
    'images/socials/linkedin.svg',
    'images/socials/github.svg',
    'images/socials/upwork.svg',
    'images/socials/gmail.svg',
  ];
  for (const iconPath of expectedIcons) {
    assert.ok(fs.existsSync(path.join(rootDir, iconPath)), `Missing social icon: ${iconPath}`);
    assert.ok(html.includes(iconPath), `index.html missing social icon reference: ${iconPath}`);
  }
  assert.equal(html.includes('—'), false, 'index.html must not contain em dashes');
});

test('page structure includes new hero statement, impact metrics, flagship priority, all 8 live app URLs, and elevated contact pull-quote', () => {
  const { IMPACT_METRICS } = require('./portfolio-logic');
  const rootDir = path.resolve(__dirname, '..');
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

  assert.ok(html.includes('I build AI systems'), 'Hero missing unified AI systems statement');
  assert.ok(html.includes('automated workflows.'), 'Hero missing automated workflows line');
  assert.ok(html.includes('custom tools like REZMO, tailored automation workflows, RAG systems, websites, and technical SEO'), 'Hero missing unified builder statement');
  assert.equal(html.includes('hero-timer-bar'), false, 'Hero timer should be removed');
  assert.ok(html.includes('id="impact-proof"'), 'Impact proof section missing');
  assert.ok(html.includes('data-testid="flagship-spotlight"'), 'Flagship spotlight card missing');
  assert.ok(html.includes('data-testid="contact-pull-quote"'), 'Contact pull-quote card missing');
  assert.ok(html.includes('What I build and deliver'), 'Merged services heading missing');
  assert.ok(html.includes('TOOLS I WORK WITH'), 'Tools heading should be updated');
  assert.ok(html.includes('SELECTED PROJECTS'), 'Projects heading should be updated');
  assert.ok(html.includes('CLIENT REVIEWS'), 'Client reviews heading should be updated');
  assert.ok(html.includes('id="modal-readmore-btn"'), 'Modal read-more toggle missing');
  assert.ok(html.includes('rel="canonical" href="https://victormoore.online/"'), 'Canonical link tag missing');
  assert.ok(html.includes('application/ld+json'), 'JSON-LD Person schema missing');
  assert.ok(html.includes('data-netlify="true"'), 'Netlify Forms attribute missing on inquiry form');
  assert.ok(html.includes('Agu_Chiedozie_Resume.pdf'), 'Downloadable Resume PDF link missing');
  assert.ok(fs.existsSync(path.join(rootDir, 'Agu_Chiedozie_Resume.pdf')), 'Agu_Chiedozie_Resume.pdf missing on disk');

  // Verify busy-founder priority order: Flagship -> Projects -> Reviews -> Services -> About -> Tools -> Contact
  const idxImpact = html.indexOf('id="impact-proof"');
  const idxProjects = html.indexOf('id="live-systems"');
  const idxReviews = html.indexOf('id="client-reviews"');
  const idxServices = html.indexOf('id="services"');
  const idxAbout = html.indexOf('id="about-me"');
  assert.ok(idxImpact < idxProjects && idxProjects < idxReviews && idxReviews < idxServices && idxServices < idxAbout, 'Sections should prioritize Flagship, Projects, and Reviews first');

  assert.equal(html.includes('—'), false, 'index.html must contain zero em dashes');

  assert.equal(IMPACT_METRICS.length, 4);
  for (const metric of IMPACT_METRICS) {
    assert.ok(typeof metric.value === 'number' && metric.value > 0);
    assert.equal(metric.detail.includes('—'), false);
  }

  for (const project of PROJECTS) {
    assert.ok(typeof project.liveUrl === 'string' && project.liveUrl.startsWith('https://'), `Missing liveUrl for ${project.id}`);
    assert.equal(project.liveUrl.includes(' '), false, `liveUrl must not contain spaces for ${project.id}`);
    assert.ok(typeof project.aboutSite === 'string' && project.aboutSite.length >= 100, `Missing aboutSite for ${project.id}`);
    assert.ok(typeof project.howItDrivesSales === 'string' && project.howItDrivesSales.length >= 100, `Missing howItDrivesSales for ${project.id}`);
    assert.equal(project.aboutSite.includes('—'), false, `Em dash in aboutSite for ${project.id}`);
    assert.equal(project.howItDrivesSales.includes('—'), false, `Em dash in howItDrivesSales for ${project.id}`);
  }
});

test('projects clearly label Live Product vs Concept Demo alongside Client Work deliveries and visible proof wall', () => {
  const { CLIENT_ENGAGEMENTS, PROOF_SUMMARY, getBuildTypeCounts } = require('./portfolio-logic');
  const rootDir = path.resolve(__dirname, '..');
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

  const typeCounts = getBuildTypeCounts(PROJECTS);
  assert.equal(typeCounts['live-product'], 1);
  assert.equal(typeCounts['concept-demo'], 7);
  assert.equal(typeCounts['client-work'], 4);

  const rezmo = PROJECTS.find((p) => p.id === 'rezmo');
  assert.equal(rezmo.buildType, 'live-product');
  assert.equal(rezmo.buildTypeLabel, 'Live Product');

  const concepts = PROJECTS.filter((p) => p.id !== 'rezmo');
  assert.equal(concepts.length, 7);
  for (const item of concepts) {
    assert.equal(item.buildType, 'concept-demo');
    assert.equal(item.buildTypeLabel, 'Concept Demo');
  }

  assert.equal(CLIENT_ENGAGEMENTS.length, 4);
  for (const item of CLIENT_ENGAGEMENTS) {
    assert.equal(item.badge, 'Client Work');
    assert.equal(item.deliverable.includes('—'), false);
  }

  assert.equal(PROOF_SUMMARY.length, 4);
  for (const stat of PROOF_SUMMARY) {
    assert.equal(stat.sub.includes('—'), false);
  }

  assert.ok(html.includes('data-testid="build-type-legend"'), 'Build type legend missing');
  assert.ok(html.includes('data-testid="client-deliveries"'), 'Client deliveries strip missing');
  assert.ok(html.includes('data-testid="reviews-summary"'), 'Proof summary strip missing');
  assert.ok(html.includes('data-testid="reviews-wall"'), 'Visible client proof wall missing');
  assert.ok(html.includes('services-bento-grid'), 'Compact 3x2 Services grid missing');
  assert.equal(html.includes('pillars-pin-shell'), false, 'Old 205vh pinned services scroll shell should be removed');
  assert.equal(html.includes('—'), false, 'index.html must contain zero em dashes');
});

test('mobile progressive disclosure helper, client headline metrics, and Optional Depth bridge are complete', () => {
  const { CLIENT_ENGAGEMENTS, getProgressiveSlice } = require('./portfolio-logic');
  const rootDir = path.resolve(__dirname, '..');
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

  // Verify pure progressive disclosure slicing
  const sample = [1, 2, 3, 4, 5, 6, 7, 8];
  const mobileCollapsed = getProgressiveSlice(sample, false, 3, true);
  assert.equal(mobileCollapsed.visible.length, 3);
  assert.equal(mobileCollapsed.hiddenCount, 5);
  assert.equal(mobileCollapsed.hasMore, true);

  const mobileExpanded = getProgressiveSlice(sample, true, 3, true);
  assert.equal(mobileExpanded.visible.length, 8);
  assert.equal(mobileExpanded.hiddenCount, 0);
  assert.equal(mobileExpanded.hasMore, false);

  const desktopFull = getProgressiveSlice(sample, false, 3, false);
  assert.equal(desktopFull.visible.length, 8);
  assert.equal(desktopFull.hasMore, false);

  // Verify bold headline metrics on all Client Work engagements
  for (const item of CLIENT_ENGAGEMENTS) {
    assert.ok(typeof item.metricHeadline === 'string' && item.metricHeadline.length >= 2, `Missing metricHeadline for ${item.id}`);
    assert.ok(typeof item.metricSub === 'string' && item.metricSub.length >= 8, `Missing metricSub for ${item.id}`);
    assert.equal(item.metricHeadline.includes('—'), false);
  }

  // Verify Optional Depth bridge & all 6 mobile progressive disclosure toggles
  assert.ok(html.includes('data-testid="depth-bridge"'), 'Optional Depth conversion bridge missing');
  const toggleIds = [
    'projects-mobile-toggle',
    'deliveries-mobile-toggle',
    'reviews-mobile-toggle',
    'services-mobile-toggle',
    'about-mobile-toggle',
    'tools-mobile-toggle',
  ];
  for (const id of toggleIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing mobile progressive disclosure toggle: ${id}`);
  }
  assert.ok(html.includes('id="services"'), 'Services section missing');
  assert.ok(html.includes('services-compact-section is-optional-depth is-mobile-collapsed'), 'Services should start collapsed on mobile');
  assert.ok(html.includes('data-testid="services-mobile-summary"'), 'Mobile What I Offer summary card missing');
  assert.ok(html.includes('What I Offer'), 'What I Offer label missing');
  assert.ok(html.includes('See All Services (6)'), 'See All Services mobile toggle label missing');
  assert.ok(html.includes('Show 6 more concept demos'), 'Mobile concept demo disclosure should hide 6 extra demos initially');

  const tightMobileSlice = getProgressiveSlice(sample, false, 2, true);
  assert.equal(tightMobileSlice.visible.length, 2);
  assert.equal(tightMobileSlice.hiddenCount, 6);
  assert.equal(html.includes('—'), false, 'index.html must contain zero em dashes');
});




