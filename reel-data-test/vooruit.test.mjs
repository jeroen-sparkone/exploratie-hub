import test from 'node:test';
import assert from 'node:assert/strict';
import { closestToDay7, isEligible, verdict } from './vooruit.mjs';

const now = Date.parse('2026-11-23T12:00:00Z');
const item = (target, scheduledAt = '2026-11-24T12:00:00Z', id = '32003') => ({ account: { id }, scheduledAt, draft: { target: { targetType: 'instagram', mediaType: 'reel', ...target } } });
const rows = (label, values) => values.map((index) => ({ label, index }));

test('alleen toekomstige gewone reels van @vinovonk tellen mee', () => {
  assert.equal(isEligible(item({}), now), true);
  assert.equal(isEligible(item({ trial: { graduationStrategy: 'MANUAL' } }), now), false);
  assert.equal(isEligible(item({}, '2026-11-22T12:00:00Z'), now), false);
  assert.equal(isEligible(item({}, undefined, '45095'), now), false);
});

test('kiest de meting het dichtst bij dag 7 binnen dag 5 tot 21', () => {
  const r = closestToDay7([{ views: 1, days_since_post: 3 }, { views: 2, days_since_post: 14 }, { views: 3, days_since_post: 8 }, { views: 4, days_since_post: 30 }]);
  assert.equal(r.views, 3);
  assert.equal(closestToDay7([{ views: 1, days_since_post: 2 }]), null);
});

test('onder de 20 metingen geen uitslag', () => {
  assert.equal(verdict([...rows('vraag', [9, 9, 9, 9, 9]), ...rows('getal', [1, 1, 1, 1, 1])]).uitslag, 'loopt nog');
});

test('te weinig reels in een groep is onbeslist', () => {
  assert.equal(verdict([...rows('vraag', [2, 2, 2, 2]), ...rows('getal', [1, 1, 1, 1, 1]), ...rows('cta', Array(11).fill(1))]).uitslag, 'onbeslist');
});

test('duidelijk verschil slaagt, geen verschil niet', () => {
  const neutral = rows('cta', Array(10).fill(1));
  assert.equal(verdict([...rows('vraag', [3, 3.1, 3.2, 3.3, 3.4]), ...rows('product', [1, 1.1, 1.2, 1.3, 1.4]), ...neutral]).uitslag, 'geslaagd');
  assert.equal(verdict([...rows('vraag', [1, 2, 3, 4, 5]), ...rows('product', [1, 2, 3, 4, 5]), ...neutral]).uitslag, 'niet geslaagd');
});
