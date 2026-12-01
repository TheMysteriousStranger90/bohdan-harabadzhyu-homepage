import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { resolveSiteUrl } from '../../site-url.mjs';
import { absoluteUrl, serializeJsonLd } from '../../src/lib/site.ts';

describe('resolveSiteUrl', () => {
  test('an explicit NEXT_PUBLIC_SITE_URL wins and loses its trailing slashes', () => {
    const env = { NEXT_PUBLIC_SITE_URL: ' https://example.com// ', VERCEL_PROJECT_PRODUCTION_URL: 'x.vercel.app' };
    assert.equal(resolveSiteUrl(env), 'https://example.com');
  });

  test('falls back to the Vercel production domain over https', () => {
    assert.equal(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'site.vercel.app' }), 'https://site.vercel.app');
  });

  test('uses localhost only when allowed (dev server)', () => {
    assert.equal(resolveSiteUrl({}, { allowLocalhost: true }), 'http://localhost:3000');
    assert.equal(resolveSiteUrl({}), '');
  });

  test('ignores blank values', () => {
    assert.equal(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: '   ' }), '');
  });
});

describe('absoluteUrl', () => {
  test('joins the origin and the path', () => {
    assert.equal(absoluteUrl('/og-image.jpg', 'https://example.com'), 'https://example.com/og-image.jpg');
    assert.equal(absoluteUrl('arts', 'https://example.com'), 'https://example.com/arts');
    assert.equal(absoluteUrl(undefined, 'https://example.com'), 'https://example.com/');
  });

  test('is undefined when the origin is unknown, instead of guessing one', () => {
    assert.equal(absoluteUrl('/', ''), undefined);
  });
});

describe('serializeJsonLd', () => {
  test('escapes "<" so the payload can never close the <script> element', () => {
    const json = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
    assert.ok(!json.includes('<'));
    assert.deepEqual(JSON.parse(json), { name: '</script><script>alert(1)</script>' });
  });
});
