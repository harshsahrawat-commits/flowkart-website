// Opens the running site the way a visitor would and reports what is broken.
// Usage: node .claude/skills/verify/look.cjs [address] [folder for the pictures]
// Needs Playwright with Chromium, which cloud threads have; it is not one of this site's packages.
const { chromium } = require('playwright')
const fs = require('fs')
const url = process.argv[2] || 'http://localhost:3000'
const out = process.argv[3] || require('os').tmpdir()
const WIDTHS = [375, 768, 1440]

;(async () => {
  // Pictures of an earlier run may show an older, longer page.
  fs.mkdirSync(out, { recursive: true })
  for (const f of fs.readdirSync(out))
    if (/^flowkart-\d+-(no-preference|reduce)-\d+\.png$/.test(f))
      fs.unlinkSync(`${out}/${f}`)

  const problems = []
  const browser = await chromium.launch()
  const looks = ['no-preference', 'reduce'].flatMap((m) =>
    WIDTHS.map((w) => [m, w]),
  )
  await Promise.all(
    looks.map(async ([reducedMotion, width]) => {
      const where = `${width}px${reducedMotion === 'reduce' ? ', reduced motion' : ''}`
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion,
      })
      const page = await context.newPage()
      page.on(
        'console',
        (m) => m.type() === 'error' && problems.push(`${where}: ${m.text()}`),
      )
      page.on('pageerror', (e) => problems.push(`${where}: ${e.message}`))
      const answer = await page.goto(url, { waitUntil: 'load' })
      if (!answer.ok())
        problems.push(`${where}: the page answered ${answer.status()}`)

      // Scroll through like a reader, so that every section plays its entrance.
      const height = await page.evaluate(() => document.body.scrollHeight)
      for (let y = 0; y < height; y += 450) {
        await page.mouse.wheel(0, 450)
        await page.waitForTimeout(200)
      }
      await page.waitForTimeout(1200)

      // The page hides sideways scrolling, so what sticks out is cut off unseen.
      // Checks everything that holds words itself, except decoration and the
      // terminals, which empty themselves and start again. The headline's letters
      // are marked aria-hidden too, but inside a part that carries an aria-label.
      const { hidden, cut } = await page.evaluate(() => {
        const hidden = new Set()
        const cut = new Set()
        const width = document.documentElement.clientWidth
        for (const e of document.querySelectorAll('body *')) {
          const words = [...e.childNodes]
            .filter((n) => n.nodeType === 3)
            .map((n) => n.textContent.trim())
            .join(' ')
            .trim()
          if (!words || e.closest('script, style, noscript, div.font-mono'))
            continue
          if (e.closest('[aria-hidden="true"]') && !e.closest('[aria-label]'))
            continue
          if (!e.checkVisibility()) continue
          const name = (e.closest('h1, h2, h3, p, a, button') || e).textContent
            .trim()
            .slice(0, 50)
          if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
            hidden.add(name)
          // Words for screen readers only sit in a box of one pixel.
          if (e.getBoundingClientRect().width <= 1) continue
          // The words, not the box around them: words can run out of their box.
          const range = document.createRange()
          range.selectNodeContents(e)
          for (const line of range.getClientRects())
            if (line.width > 1 && (line.right > width + 1 || line.left < -1))
              cut.add(name)
        }
        return { hidden: [...hidden], cut: [...cut] }
      })
      for (const text of hidden)
        problems.push(`${where}: still invisible after scrolling: "${text}"`)
      for (const text of cut)
        problems.push(`${where}: sticks out of the screen: "${text}"`)

      if (width === 1440 && reducedMotion === 'no-preference') {
        const dead = await page.evaluate(() =>
          [...document.querySelectorAll('a[href^="#"]')]
            .filter(
              (a) => a.getAttribute('href') !== '#' || !a.closest('header'),
            )
            .filter(
              (a) => !document.getElementById(a.getAttribute('href').slice(1)),
            )
            .map((a) => `${a.textContent.trim()} (${a.getAttribute('href')})`),
        )
        for (const link of new Set(dead))
          problems.push(`a link that goes nowhere: ${link}`)
      }
      // A picture every half screen, so that each part is once clear of the fixed
      // menu, and "Three steps", which shows its words by scroll position, is
      // caught with every step.
      for (let n = 0; n * 450 < height; n++) {
        await page.evaluate((to) => window.scrollTo(0, to), n * 450)
        await page.waitForTimeout(700)
        await page.screenshot({
          path: `${out}/flowkart-${width}-${reducedMotion}-${n + 1}.png`,
        })
      }
      await context.close()
    }),
  )
  await browser.close()
  console.log(problems.length ? problems.join('\n') : 'Nothing broken.')
  console.log(`Pictures: ${out}/flowkart-*.png`)
  process.exit(problems.length ? 1 : 0)
})()
