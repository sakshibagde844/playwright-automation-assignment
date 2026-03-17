const { test, expect } = require('@playwright/test');

test('Add Pet API', async ({ request }) => {

    const response = await request.post('https://petstore.swagger.io/v2/pet', {
        data: {
            id: 9999,
            name: "PlaywrightDog",
            status: "available"
        }
    });

    expect(response.status()).toBe(200);

});

test('Find Pet API', async ({ request }) => {

    const response = await request.get('https://petstore.swagger.io/v2/pet/9999');

    expect(response.status()).toBe(200);

});
test('Add Pet', async ({ request }) => {

    const response = await request.post('https://petstore.swagger.io/v2/pet', {
        data: {
            id: 101,
            name: "playwrite",
            status: "available"
        }
    })

    expect(response.status()).toBe(200)

});
