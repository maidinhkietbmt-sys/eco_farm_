import { chromium } from 'playwright';

const BASE_URL = 'http://localhost:3002';
const screenshots = [
  { path: 'screenshots/login.png', url: BASE_URL, name: 'Login' },
  { path: 'screenshots/farmer-home.png', url: `${BASE_URL}/farmer`, name: 'Farmer Home' },
  { path: 'screenshots/tutorial.png', url: `${BASE_URL}/farmer/tutorial`, name: 'Tutorial' },
  { path: 'screenshots/exercises.png', url: `${BASE_URL}/farmer/tutorial/exercises`, name: 'Exercises' },
  { path: 'screenshots/profile.png', url: `${BASE_URL}/farmer/profile`, name: 'Profile' },
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 }, // iPhone 14 size
  deviceScaleFactor: 2,
});
const page = await context.newPage();

for (const s of screenshots) {
  console.log(`📸 Capturing: ${s.name}...`);
  await page.goto(s.url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: s.path, fullPage: true });
  console.log(`   Saved: ${s.path}`);
}

console.log(`\n✅ All ${screenshots.length} screenshots captured!`);
await browser.close();
