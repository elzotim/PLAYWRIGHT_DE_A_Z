import { test } from '@playwright/test';

test('test execute', async ({page}) => {
  console.log(process.env.BASE_URL);
  console.log(process.env.USER_NAME);
  console.log(process.env.PASSWORD);
  console.log(`Using env file: ./envfiles/.env.${process.env.ENV_NAME}`);
});
