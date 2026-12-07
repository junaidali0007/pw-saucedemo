import { test, expect } from '@playwright/test';

const API = 'https://restful-booker.herokuapp.com';

test('create and fetch a booking', async ({ request }) => {
  // Auth
  const auth = await request.post(`${API}/auth`, {
    data: { username: 'admin', password: 'password123' },
  });
  expect(auth.ok()).toBeTruthy();
  const { token } = await auth.json();
  expect(token).toBeTruthy();

  // Create
  const create = await request.post(`${API}/booking`, {
    data: {
      firstname: 'Junaid', lastname: 'QA', totalprice: 150,
      depositpaid: true,
      bookingdates: { checkin: '2026-12-10', checkout: '2026-12-12' },
    },
  });
  expect(create.status()).toBe(200);
  const { bookingid } = await create.json();

  // Read back and check
  const get = await request.get(`${API}/booking/${bookingid}`);
  expect(get.status()).toBe(200);
  expect(await get.json()).toMatchObject({ firstname: 'Junaid', totalprice: 150 });
});
test('delete booking with token', async ({ request }) => {
  const auth = await request.post(`${API}/auth`, {
    data: { username: 'admin', password: 'password123' },
  });
  expect(auth.status()).toBe(200);
  const { token } = await auth.json();
  expect(token).toBeTruthy();

  const create = await request.post(`${API}/booking`, {
    data: {
      firstname: 'Auth', lastname: 'QA', totalprice: 10, depositpaid: false,
      bookingdates: { checkin: '2026-12-10', checkout: '2026-12-11' },
    },
  });
  expect(create.status()).toBe(200);
  const { bookingid } = await create.json();

  const del = await request.delete(`${API}/booking/${bookingid}`, {
    headers: { Cookie: `token=${token}` },
  });
  expect(del.status()).toBe(201);

  const get = await request.get(`${API}/booking/${bookingid}`);
  expect(get.status()).toBe(404);
});