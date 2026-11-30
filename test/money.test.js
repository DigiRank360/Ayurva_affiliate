import test from 'node:test'
import assert from 'node:assert/strict'
import { money } from '../src/lib/money.js'

test('formats package prices returned as MongoDB decimals', () => {
  assert.equal(money({ $numberDecimal: '1250.50' }), money(1250.5))
  assert.equal(money({ $numberDecimal: '0' }), money(0))
  assert.equal(money('42.50'), money(42.5))
})

test('does not present missing or invalid prices as a monetary value', () => {
  assert.equal(money(null), '—')
  assert.equal(money(undefined), '—')
  assert.equal(money({ $numberDecimal: 'invalid' }), '—')
})
