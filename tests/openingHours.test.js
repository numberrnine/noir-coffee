import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  isOpenAt,
  suggestions,
  lastMinute,
  todayISO,
} from '../src/data/openingHours.js'

test('Cheboksary daily opening interval, including manual minute input', () => {
  for (const time of ['10:00', '10:30', '15:00', '21:30', '21:59']) {
    assert.equal(isOpenAt(time), true, time)
  }
  for (const time of [
    '00:00',
    '06:00',
    '09:59',
    '22:00',
    '22:01',
    '23:59',
    '',
    '10',
    '1:00',
    '10:0',
    '10:60',
    '12:99',
    '24:00',
    '22:00:00',
    '12:00 ',
    'bad',
    null,
    undefined,
    1200,
  ]) {
    assert.equal(isOpenAt(time), false, String(time))
  }
})

test('24 suggestions, without imposing a last seating cutoff', () => {
  assert.equal(suggestions.length, 24)
  assert.equal(suggestions.at(-1), '21:30')
  assert.equal(lastMinute, '21:59')
  suggestions.forEach((time, i) => {
    assert.equal(time, Math.floor(10 + i / 2) + ':' + (i % 2 ? '30' : '00'))
    assert.ok(isOpenAt(time))
  })
})

test('local date rolls over at midnight in Cheboksary', () => {
  assert.equal(todayISO(new Date('2026-12-31T20:59:59Z')), '2026-12-31')
  assert.equal(todayISO(new Date('2026-12-31T21:00:00Z')), '2027-01-01')
})
