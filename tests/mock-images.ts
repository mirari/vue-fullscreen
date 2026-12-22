import type { Page } from '@playwright/test'

// Fullscreen tests must not depend on the availability of the photo service.
export function mockImages(page: Page) {
  return page.route('https://picsum.photos/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><rect width="1280" height="720" fill="#406b8a"/></svg>',
    }),
  )
}
