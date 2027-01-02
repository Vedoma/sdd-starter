// Tests for spec-lint's ADR registry and merge gate (scripts/spec-lint.mjs, section 3), the
// registry update in .github/scripts/adr-status.mjs that has to keep it green, and the
// `## Status history` line that script writes.
//
// These test the scaffold's own tooling, not your project: each case runs spec-lint on a
// minimal filled-in project (see spec-lint-fixture.mjs). Stock Node only: `node --test`.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { lint, repoFile, errorLines } from './spec-lint-fixture.mjs'

const adr = (status, n = '0001') =>
  `---\nstatus: '${status}'\ndate: 2026-01-01\ndecision-makers: [ada]\n---\n\n# ADR-${n}: A decision\n\n## Status history\n\n- 2026-01-01 - proposed by @ada\n`
const registry = (rows, header = '| ID | Title | Status | Date | Deciders | Superseded By |\n| --- | --- | --- | --- | --- | --- |') =>
  `# Architecture Decision Records - Index\n\n## Decision Registry\n\n${header}\n${rows.join('\n')}\n`
const row = (n, status, by = '') => `| ADR-${n} | A decision | ${status} | 2026-01-01 | ada | ${by} |`
const project = (adrs, rows, header) => ({
  'docs/adr/README.md': registry(rows, header),
  ...Object.fromEntries(Object.entries(adrs).map(([n, status]) => [`docs/adr/ADR-${n}-decision.md`, adr(status, n)])),
})

test('a registry that agrees with the front matter passes', () => {
  const r = lint({ files: project({ '0001': 'accepted', '0002': 'superseded by ADR-0003', '0003': 'accepted' }, [row('0001', 'accepted'), row('0002', 'superseded', 'ADR-0003'), row('0003', '**Accepted**')]) })
  assert.equal(r.code, 0, r.out)
})

test('a missing row, a disagreeing row and a row without a file fail', () => {
  assert.match(lint({ files: project({ '0001': 'accepted' }, ['| 0001 | A decision | accepted | | | |']) }).out, /missing a registry row for ADR-0001 .* the row's ID cell must say ADR-0001/)
  assert.match(lint({ files: project({ '0001': 'accepted' }, [row('0001', 'proposed')]) }).out, /lists ADR-0001 as "proposed", but .* says "accepted"/)
  assert.match(lint({ files: project({}, [row('0005', 'accepted')]) }).out, /lists ADR-0005, but no docs\/adr\/ADR-0005-\*\.md exists/)
})

test('a status outside the lifecycle fails, and so does superseded without a successor', () => {
  assert.match(lint({ files: project({ '0001': 'banana' }, [row('0001', 'banana')]) }).out, /has status 'banana' - expected/)
  assert.match(lint({ files: project({ '0001': 'superseded' }, [row('0001', 'superseded')]) }).out, /has status 'superseded' - expected/)
})

test('the successor of a superseded ADR must be another ADR that exists', () => {
  const by = (n) => lint({ files: project({ '0001': `superseded by ADR-${n}`, '0002': 'accepted' }, [row('0001', 'superseded', `ADR-${n}`), row('0002', 'accepted')]) })
  assert.equal(by('0002').code, 0)
  for (const n of ['0020', '0001', '0000']) {
    const r = by(n)
    assert.equal(r.code, 1, `ADR-${n}:\n${r.out}`)
    assert.match(r.out, new RegExp(`ADR-0001-decision\\.md is superseded by ADR-${n}, but no other ADR has that number`))
  }
})

test('a successor must have been accepted: proposed and rejected fail, later states pass', () => {
  const successor = (status, listed = status, by = '') =>
    lint({ files: project({ '0001': 'superseded by ADR-0002', '0002': status, '0003': 'accepted' }, [row('0001', 'superseded', 'ADR-0002'), row('0002', listed, by), row('0003', 'accepted')]) })
  for (const status of ['proposed', 'rejected']) assert.match(successor(status).out, new RegExp(`superseded by ADR-0002, but ADR-0002-decision\\.md is ${status} - .* accept it \\(/adr accept\\), or correct the status of ADR-0001`))
  for (const r of [successor('deprecated'), successor('superseded by ADR-0003', 'superseded', 'ADR-0003')]) assert.equal(r.code, 0, r.out)
  // An unreadable status is reported once, on the successor itself.
  assert.equal(errorLines(successor('banana').out).length, 1)
})

test('a PR that changes an ADR still proposed fails; outside a PR it does not', () => {
  const files = project({ '0001': 'proposed' }, [row('0001', 'proposed')])
  assert.equal(lint({ files }).code, 0)
  const r = lint({ files, env: { CHANGED_FILES: 'docs/adr/ADR-0001-decision.md' } })
  assert.match(r.out, /ADR-0001-decision\.md is still status: 'proposed'/)
})

test('known gap (C4): a status edited to accepted by hand passes', () => {
  const r = lint({ files: project({ '0001': 'accepted' }, [row('0001', 'accepted')]), env: { CHANGED_FILES: 'docs/adr/ADR-0001-decision.md' } })
  assert.equal(r.code, 0, r.out)
})

// Runs adr-status.mjs on `files` as the /adr workflow would and returns its output and the
// files afterwards.
function adrStatus(files, comment, adrFile) {
  const dir = mkdtempSync(join(tmpdir(), 'adr-status-'))
  try {
    for (const [p, c] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, p)), { recursive: true })
      writeFileSync(join(dir, p), c)
    }
    mkdirSync(join(dir, '.github/scripts'), { recursive: true })
    writeFileSync(join(dir, '.github/scripts/adr-status.mjs'), repoFile('.github/scripts/adr-status.mjs'))
    const r = spawnSync(process.execPath, ['.github/scripts/adr-status.mjs'], {
      cwd: dir,
      encoding: 'utf8',
      env: { PATH: process.env.PATH, COMMENT_BODY: comment, ADR_FILE: adrFile, ACTOR: 'maintainer', PR_NUMBER: '7', DATE: '2026-09-24' },
    })
    return { out: r.stdout + r.stderr, files: Object.fromEntries(Object.keys(files).map((p) => [p, readFileSync(join(dir, p), 'utf8')])) }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

// The same for a command that must succeed: returns just the files.
function adrCommand(...args) {
  const r = adrStatus(...args)
  assert.match(r.out, /^ok=true/m, r.out)
  return r.files
}

test('/adr accept supersedes keeps spec-lint green, with or without a Superseded By column', () => {
  for (const header of [undefined, '| ID | Title | Status |\n| --- | --- | --- |']) {
    const rows = header ? ['| ADR-0001 | A decision | accepted |', '| ADR-0002 | A decision | proposed |'] : [row('0001', 'accepted'), row('0002', 'proposed')]
    const after = adrCommand(project({ '0001': 'accepted', '0002': 'proposed' }, rows, header), '/adr accept supersedes ADR-0001', 'docs/adr/ADR-0002-decision.md')
    const r = lint({ files: after })
    assert.equal(r.code, 0, `${header ? 'no column' : 'column'}:\n${r.out}`)
    if (header) assert.match(after['docs/adr/README.md'], /\| ADR-0001 \| A decision \| superseded by ADR-0002 \|/)
  }
})

test('the registry row is rewritten cell by cell, keeping its spacing and CRLF', () => {
  const readme = registry(['| ADR-0001 | Title   | proposed | 2026-01-01 | ada   |   |']).replace(/\n/g, '\r\n')
  const after = adrCommand({ 'docs/adr/README.md': readme, 'docs/adr/ADR-0001-decision.md': adr('proposed') }, '/adr accept', 'docs/adr/ADR-0001-decision.md')
  assert.match(after['docs/adr/README.md'], /\| ADR-0001 \| Title {3}\| accepted \| 2026-01-01 \| ada {3}\| {3}\|\r\n/)
  assert.doesNotMatch(after['docs/adr/README.md'], /[^\r]\n/)
  assert.deepEqual(errorLines(lint({ files: after }).out), [])
})

// The part of the ADR template's comment that names the section, as the starter ships it, plus
// a line that starts with the heading text: neither is the heading.
const COMMENT = `<!--
The "## Status history" log below records every transition with who/when/why -
the /adr slash-command workflow appends to it automatically. Its section starts with
## Status history
-->

`
const HISTORY = '## Status history\n\n- 2026-01-01 - proposed by @ada\n'
const historyAdr = ({ n = '0001', status, date = '2026-01-01', makers = 'ada', comment = '', history = HISTORY }) =>
  `---\nstatus: '${status}'\ndate: ${date}\ndecision-makers: [${makers}]\n---\n\n# ADR-${n}: A decision\n\n${comment}${history}\n## Context\n\nWhy.\n`
const ADR1 = 'docs/adr/ADR-0001-decision.md'
const ADR2 = 'docs/adr/ADR-0002-decision.md'

for (const [name, comment] of [['kept', COMMENT], ['removed', '']]) {
  test(`/adr writes its line inside Status history with the template comment ${name}`, () => {
    for (const [command, from, to, makers, line] of [
      ['/adr accept', 'proposed', 'accepted', 'ada, maintainer', 'accepted by @maintainer (#7)'],
      ['/adr accept', 'accepted', 'accepted', 'ada, maintainer', 'also accepted by @maintainer (#7)'],
      ['/adr reject "too slow"', 'proposed', 'rejected', 'ada', 'rejected by @maintainer (#7): too slow'],
      ['/adr deprecate "unused"', 'accepted', 'deprecated', 'ada', 'deprecated by @maintainer (#7): unused'],
    ]) {
      const after = adrCommand({ [ADR1]: historyAdr({ status: from, comment }) }, command, ADR1)
      // A co-acceptance leaves the acceptance date alone; every other transition sets it.
      const date = from === to ? '2026-01-01' : '2026-09-24'
      const expected = historyAdr({ status: to, date, makers, comment, history: `${HISTORY}- 2026-09-24 - ${line}\n` })
      assert.equal(after[ADR1], expected, `${command} on ${from}`)
    }
  })

  test(`/adr accept supersedes writes inside Status history of both files with the template comment ${name}`, () => {
    const files = { [ADR1]: historyAdr({ status: 'accepted', comment }), [ADR2]: historyAdr({ n: '0002', status: 'proposed', comment }) }
    const after = adrCommand(files, '/adr accept supersedes ADR-0001', ADR2)
    assert.equal(after[ADR2], historyAdr({ n: '0002', status: 'accepted', date: '2026-09-24', makers: 'ada, maintainer', comment, history: `${HISTORY}- 2026-09-24 - accepted by @maintainer (#7)\n` }))
    assert.equal(after[ADR1], historyAdr({ status: 'superseded by ADR-0002', date: '2026-09-24', comment, history: `${HISTORY}- 2026-09-24 - superseded by ADR-0002 (#7)\n` }))
  })

  test(`/adr reports a missing Status history section with the template comment ${name}`, () => {
    const missing = historyAdr({ status: 'proposed', comment, history: '' })
    const r = adrStatus({ [ADR1]: missing }, '/adr accept', ADR1)
    assert.match(r.out, /^ok=false$/m)
    assert.match(r.out, /^error=ADR-0001-decision\.md has no Status history section/m)
    assert.equal(r.files[ADR1], missing)

    // The superseded ADR is checked too, and is left alone.
    const target = historyAdr({ status: 'accepted', comment, history: '' })
    const s = adrStatus({ [ADR1]: target, [ADR2]: historyAdr({ n: '0002', status: 'proposed', comment }) }, '/adr accept supersedes ADR-0001', ADR2)
    assert.match(s.out, /^ok=false$/m)
    assert.match(s.out, /^error=ADR-0001 has no Status history section/m)
    assert.equal(s.files[ADR1], target)
  })
}

test('a comment inside Status history that quotes a heading does not end the section', () => {
  const history = `${HISTORY}\n<!--\n## Context comes next\n-->\n`
  const after = adrCommand({ [ADR1]: historyAdr({ status: 'proposed', history }) }, '/adr reject', ADR1)
  assert.equal(after[ADR1], historyAdr({ status: 'rejected', date: '2026-09-24', history: `${history}- 2026-09-24 - rejected by @maintainer (#7)\n` }))
})
