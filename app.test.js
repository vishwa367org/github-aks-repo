const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const server = require('./app');

let baseUrl;

before(async () => {
    await new Promise(resolve => {
        server.listen(0, '127.0.0.1', resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise(resolve => server.close(resolve));
});

test('Health endpoint returns healthy', async () => {
    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, 'healthy');
});

test('Home endpoint returns application details', async () => {
    const response = await fetch(baseUrl);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.application, 'Node.js');
});
