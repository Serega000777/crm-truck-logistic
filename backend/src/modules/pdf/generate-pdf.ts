import { chromium } from 'playwright';

export async function generatePdfFromHtml(html: string) {
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle' });
    return await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '16px',
        right: '16px',
        bottom: '16px',
        left: '16px',
      },
    });
  } finally {
    await browser.close();
  }
}
