import test from 'node:test';
import assert from 'node:assert/strict';
import type {ProjectItem} from '../data/projects';
import {filterAndSortProjects, getFeaturedProjects} from './projectFilters';

const FIXTURE_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'Portfolio Web',
    cat: 'Coding',
    date: '2026-03',
    status: 'Selesai',
    desc: 'Website pribadi menggunakan React.',
    stack: ['React', 'TypeScript'],
    feat: true,
  },
  {
    id: 2,
    title: 'Mobile App UI',
    cat: 'UI/UX',
    date: '2026-05',
    status: 'Pengembangan',
    desc: 'Desain aplikasi catatan di Figma.',
    stack: ['Figma'],
    feat: true,
  },
  {
    id: 3,
    title: 'Lab Keamanan',
    cat: 'Cyber',
    date: '2026-09',
    status: 'Eksperimen',
    desc: 'Simulasi jaringan dengan Docker.',
    stack: ['Linux', 'Docker'],
  },
  {
    id: 4,
    title: 'Motion Reel',
    cat: 'Video',
    date: '2025-11',
    status: 'Arsip',
    desc: 'Kompilasi editing video.',
    stack: ['Premiere Pro'],
  },
];

test('getFeaturedProjects returns only featured items', () => {
  const featured = getFeaturedProjects(FIXTURE_PROJECTS);
  assert.equal(featured.length, 2);
  assert.deepEqual(
    featured.map((p) => p.id),
    [1, 2],
  );
});

test('filterAndSortProjects filters by category and sorts by newest date first', () => {
  const result = filterAndSortProjects(FIXTURE_PROJECTS, {
    category: 'Semua',
    query: '',
    sortBy: 'date',
  });
  assert.equal(result.length, FIXTURE_PROJECTS.length);
  assert.equal(result[0].date, '2026-09');
  assert.equal(result[result.length - 1].date, '2025-11');
});

test('filterAndSortProjects filters by search query across title, desc, and stack', () => {
  const byStack = filterAndSortProjects(FIXTURE_PROJECTS, {
    category: 'Semua',
    query: 'docker',
    sortBy: 'date',
  });
  assert.equal(byStack.length, 1);
  assert.equal(byStack[0].id, 3);

  const combined = filterAndSortProjects(FIXTURE_PROJECTS, {
    category: 'Coding',
    query: 'figma',
    sortBy: 'date',
  });
  assert.equal(combined.length, 0);
});

test('filterAndSortProjects sorts alphabetically by category when sortBy is cat', () => {
  const result = filterAndSortProjects(FIXTURE_PROJECTS, {
    category: 'Semua',
    query: '',
    sortBy: 'cat',
  });
  assert.equal(result[0].cat, 'Coding');
  assert.equal(result[result.length - 1].cat, 'Video');
});
