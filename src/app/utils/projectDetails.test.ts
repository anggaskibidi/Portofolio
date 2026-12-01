import test from 'node:test';
import assert from 'node:assert/strict';
import type {ProjectItem} from '../data/projects';
import {buildProjectDetailSections} from './projectDetails';

test('buildProjectDetailSections skips missing or blank sections', () => {
  const project: ProjectItem = {
    id: 1,
    title: 'RPL TOOLKIT',
    cat: 'Coding',
    date: '2026-09-17',
    status: 'Pengembangan Awal',
    desc: 'Kumpulan utilitas siswa RPL.',
    stack: ['Python', 'C++'],
    details: {
      overview: 'Inisiatif open-source untuk siswa RPL.',
      problemAndObjectives: '   ',
      challengesAndSolutions: 'Menjaga dokumentasi tetap jujur.',
    },
  };

  const {beforeStack, afterStack} = buildProjectDetailSections(project);

  assert.deepEqual(
    beforeStack.map((s) => s.key),
    ['overview'],
  );
  assert.deepEqual(
    afterStack.map((s) => s.key),
    ['challengesAndSolutions'],
  );
});

test('buildProjectDetailSections returns empty lists when details are absent', () => {
  const project: ProjectItem = {
    id: 2,
    title: 'Minimal Project',
    cat: 'Other',
    date: '2026',
    status: 'Konsep',
    desc: 'Deskripsi singkat.',
    stack: [],
  };

  const {beforeStack, afterStack} = buildProjectDetailSections(project);
  assert.equal(beforeStack.length, 0);
  assert.equal(afterStack.length, 0);
});

test('buildProjectDetailSections preserves expected section order when all fields exist', () => {
  const project: ProjectItem = {
    id: 3,
    title: 'Complete Project',
    cat: 'Coding',
    date: '2026',
    status: 'Selesai',
    desc: 'Deskripsi.',
    stack: ['React'],
    details: {
      overview: 'A',
      problemAndObjectives: 'B',
      developmentProcess: 'C',
      challengesAndSolutions: 'D',
      finalResults: 'E',
      keyLearning: 'F',
    },
  };

  const {beforeStack, afterStack} = buildProjectDetailSections(project);
  assert.deepEqual(
    beforeStack.map((s) => s.heading),
    ['Overview', 'Problem & Objectives', 'Development Process'],
  );
  assert.deepEqual(
    afterStack.map((s) => s.heading),
    ['Challenges & Solutions', 'Final Results', 'Key Learning'],
  );
});
