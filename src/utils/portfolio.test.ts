import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../data/studioData';
import { filterPortfolioItems, getAdjacentPortfolioIndex } from './portfolio';

test('filterPortfolioItems returns all projects when All is selected', () => {
  const items = filterPortfolioItems(PORTFOLIO_PROJECTS, 'All');
  assert.equal(items.length, PORTFOLIO_PROJECTS.length);
});

test('filterPortfolioItems filters by exact architectural category', () => {
  const villas = filterPortfolioItems(PORTFOLIO_PROJECTS, 'Modern Villas');
  assert.equal(villas.length, 1);
  assert.equal(villas[0]?.category, 'Modern Villas');
});

test('getAdjacentPortfolioIndex wraps safely at boundaries', () => {
  assert.equal(getAdjacentPortfolioIndex(0, 6, 'prev'), 5);
  assert.equal(getAdjacentPortfolioIndex(5, 6, 'next'), 0);
  assert.equal(getAdjacentPortfolioIndex(0, 0, 'next'), -1);
});
