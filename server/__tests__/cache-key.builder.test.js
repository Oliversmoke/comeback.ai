import { buildKey, getAppVersion, stripVersion, versionPrefix } from '../src/utils/cache-key.builder.js';
import * as cache from '../src/utils/cache.js';

describe('CacheKeyBuilder', () => {
  const OLD_ENV = process.env;

  beforeEach(() => {
    process.env = { ...OLD_ENV, APP_VERSION: '2.0.0' };
  });

  afterEach(() => {
    process.env = OLD_ENV;
  });

  it('reads APP_VERSION env var', () => {
    expect(getAppVersion()).toBe('2.0.0');
  });

  it('falls back to 0.0.0 when APP_VERSION is not set', () => {
    delete process.env.APP_VERSION;
    expect(getAppVersion()).toBe('0.0.0');
  });

  it('prepends v{APP_VERSION} to key', () => {
    expect(buildKey('leaderboard:global:20')).toBe('v2.0.0:leaderboard:global:20');
  });

  it('strips version prefix', () => {
    expect(stripVersion('v2.0.0:leaderboard:global:20')).toBe('leaderboard:global:20');
  });

  it('returns v{APP_VERSION}: as prefix', () => {
    expect(versionPrefix()).toBe('v2.0.0:');
  });
});

describe('Cache with version prefix', () => {
  const OLD_ENV = process.env;

  beforeEach(() => {
    process.env = { ...OLD_ENV, APP_VERSION: '2.0.0' };
  });

  afterEach(() => {
    process.env = OLD_ENV;
  });

  it('set/get stores and retrieves with version prefix', () => {
    cache.set('leaderboard:global:10', [1, 2, 3]);
    expect(cache.get('leaderboard:global:10')).toEqual([1, 2, 3]);
  });

  it('different versions produce isolated entries', () => {
    cache.set('key:1', 'v2-value');
    process.env.APP_VERSION = '3.0.0';
    cache.set('key:1', 'v3-value');
    expect(cache.get('key:1')).toBe('v3-value');
    process.env.APP_VERSION = '2.0.0';
    expect(cache.get('key:1')).toBe('v2-value');
  });

  it('del with pattern clears matching keys', () => {
    process.env.APP_VERSION = '1.0.0';
    cache.set('leaderboard:global:5', 'data');
    cache.set('other', 'keep');
    cache.del('leaderboard:');
    expect(cache.get('leaderboard:global:5')).toBeNull();
    expect(cache.get('other')).toBe('keep');
  });

  it('del without pattern clears entire cache', () => {
    cache.set('a', 1);
    cache.set('b', 2);
    cache.del();
    expect(cache.get('a')).toBeNull();
    expect(cache.get('b')).toBeNull();
  });
});
