import test from 'node:test';
import assert from 'node:assert/strict';
import {PROJECTS} from '../data/projects';
import {filterAndSortProjects, getFeaturedProjects} from './projectFilters';

test('getFeaturedProjects returns only featured items', () => {
  const featured = getFeaturedProjects(PROJECTS);
  assert.equal(featured.length, 3);
  assert.deepEqual(
    featured.map((p) => p.id),
    [1, 2, 5],
  );
});

test('filterAndSortProjects filters by category and sorts by newest date first', () => {
  const result = filterAndSortProjects(PROJECTS, {
    category: 'Semua',
    query: '',
    sortBy: 'date',
  });
  assert.equal(result.length, PROJECTS.length);
  assert.equal(result[0].date, '2026-10');
  assert.equal(result[result.length - 1].date, '2026-03');
});

test('filterAndSortProjects filters by search query across title, desc, and stack', () => {
  const byStack = filterAndSortProjects(PROJECTS, {
    category: 'Semua',
    query: 'docker',
    sortBy: 'date',
  });
  assert.equal(byStack.length, 1);
  assert.equal(byStack[0].id, 5);

  const combined = filterAndSortProjects(PROJECTS, {
    category: 'Coding',
    query: 'figma',
    sortBy: 'date',
  });
  assert.equal(combined.length, 0);
});

test('filterAndSortProjects sorts alphabetically by category when sortBy is cat', () => {
  const result = filterAndSortProjects(PROJECTS, {
    category: 'Semua',
    query: '',
    sortBy: 'cat',
  });
  assert.equal(result[0].cat, 'Coding');
  assert.equal(result[result.length - 1].cat, 'Video');
});
