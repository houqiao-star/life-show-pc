module.exports = {
  env: {
    node: true,
  },
  extends: [require.resolve('@umijs/fabric/dist/eslint')],
  globals: {
    ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION: true,
    page: true,
    REACT_APP_ENV: true,
  },
  rules: {
    // 'no-console': 0,
    // 'react-hooks/rules-of-hooks': 'error', // 检查 Hook 的规则
    // 'no-param-reassign': 0,
    // 'prefer-promise-reject-errors': 0,
  },
};
