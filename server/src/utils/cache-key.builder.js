const _version = () => {
  return process.env.APP_VERSION || '0.0.0';
};

export const getAppVersion = _version;

export const buildKey = (key) => {
  return `v${_version()}:${key}`;
};

export const stripVersion = (key) => {
  return key.replace(/^v[\w.-]+:/, '');
};

export const versionPrefix = () => {
  return `v${_version()}:`;
};
