/* eslint-disable react-hooks/rules-of-hooks */
import { test as base } from '@playwright/test';
import { UploadPageFixture } from './upload';

type MyFixtures = {
  uploadPage: UploadPageFixture
}

export const test = base.extend<MyFixtures>({
  uploadPage: async ({ page }, use) => {
    await use(new UploadPageFixture(page));
  },
});

export { expect } from '@playwright/test';
