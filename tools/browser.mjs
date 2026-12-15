import { chromium } from '/workspace/makefun-tools/node_modules/playwright-core/index.mjs';
export const openBrowser = () => chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--headless=new']
});
export const localGame = new URL('../game/index.html', import.meta.url).href;
