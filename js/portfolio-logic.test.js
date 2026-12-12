const test = require('node:test');
const assert = require('node:assert/strict');
const {
  PROJECTS,
  CATEGORIES,
  filterProjects,
  getCategoryCounts,
  validateInquiry,
} = require('./portfolio-logic');

test('catalog includes rezmo.online plus all 7 attached showcase builds', () => {
  assert.equal(PROJECTS.length, 8);
  const rezmo = PROJECTS.find((p) => p.id === 'rezmo');
  assert.ok(rezmo);
  assert.equal(rezmo.domain, 'rezmo.online');

  const attachedVideos = PROJECTS.filter((p) => p.video.startsWith('/assets/aistudio/'));
  assert.equal(attachedVideos.length, 7);

  for (const project of PROJECTS) {
    assert.ok(project.summary.length > 80, `Summary too short for ${project.id}`);
    assert.ok(project.poster.startsWith('images/'), `Missing poster for ${project.id}`);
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
