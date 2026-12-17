const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('../src/app');

let server;
let baseUrl;

// Sample data
const categories = [
    { id: 1, name: 'Coffee' },
    { id: 2, name: 'Dairy' },
    { id: 3, name: 'Tea & Powder' },
    { id: 4, name: 'Syrup & Sweeteners' },
    { id: 5, name: 'Packaging' }
];

// Mock database
function createMockPool(data) {
    return {
        query: async (sql, params = []) => {
            if (sql.includes('COUNT(*)')) {
                return [[{ total: data.length }]];
            }

            if (sql.includes('LIMIT')) {
                const [limit, offset] = params;
                return [data.slice(offset, offset + limit)];
            }

            throw new Error('Unexpected SQL query');
        }
    };
}

// Start test server
before(async () => {
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

// Reset mock database
beforeEach(() => {
    app.locals.pool = createMockPool(categories);
});

// Stop test server
after(async () => {
    await new Promise(resolve => server.close(resolve));
});

// Helper function
async function get(path) {
    const response = await fetch(`${baseUrl}${path}`);

    return {
        status: response.status,
        body: await response.json()
    };
}

// Test 1: Default response
test('Get categories successfully', async () => {
    const { status, body } = await get('/api/categories');

    assert.equal(status, 200);
    assert.equal(body.success, true);
    assert.equal(body.message, 'Success');
    assert.deepEqual(body.data, categories);

    assert.deepEqual(body.meta, {
        page: 1,
        limit: 10,
        total: 5,
        totalPages: 1
    });
});

// Test 2: Pagination
test('Get categories with pagination', async () => {
    const { status, body } = await get(
        '/api/categories?page=2&limit=2'
    );

    assert.equal(status, 200);
    assert.deepEqual(body.data, categories.slice(2, 4));

    assert.deepEqual(body.meta, {
        page: 2,
        limit: 2,
        total: 5,
        totalPages: 3
    });
});

// Test 3: Page exceeds total pages
test('Page outside range returns empty data', async () => {
    const { status, body } = await get(
        '/api/categories?page=4&limit=2'
    );

    assert.equal(status, 200);
    assert.deepEqual(body.data, []);
    assert.equal(body.meta.total, 5);
});

// Test 4: Empty database
test('Empty categories returns empty data', async () => {
    app.locals.pool = createMockPool([]);

    const { status, body } = await get('/api/categories');

    assert.equal(status, 200);
    assert.deepEqual(body.data, []);
    assert.equal(body.meta.total, 0);
    assert.equal(body.meta.totalPages, 0);
});

// Test 5 and 6: Invalid query parameters
for (const field of ['page', 'limit']) {
    test(`Invalid ${field} returns 400`, async () => {
        const { status, body } = await get(
            `/api/categories?${field}=0`
        );

        assert.equal(status, 400);
        assert.equal(body.success, false);
        assert.equal(body.message, 'Invalid query parameters');
        assert.equal(body.errors[0].field, field);
    });
}

// Test 7: Route not found
test('Unknown route returns 404', async () => {
    const { status, body } = await get('/api/not-found');

    assert.equal(status, 404);
    assert.deepEqual(body, {
        success: false,
        message: 'Route not found',
        errors: []
    });
});

// Test 8: Database error
test('Database error returns 500', async () => {
    app.locals.pool = {
        query: async () => {
            throw new Error('Database connection failed');
        }
    };

    const { status, body } = await get('/api/categories');

    assert.equal(status, 500);
    assert.deepEqual(body, {
        success: false,
        message: 'Internal server error',
        errors: []
    });
});