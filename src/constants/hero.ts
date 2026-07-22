/**
 * 英雄职业筛选项。`key` 对应 `API.Hero.hero_type`,`value` 为展示文案;
 * `key: 0`(全部)是筛选用的伪类型,不会出现在真实英雄数据里。
 */
export const heroTypes = [
  { key: 0, value: '全部' },
  { key: 1, value: '战士' },
  { key: 2, value: '法师' },
  { key: 3, value: '坦克' },
  { key: 4, value: '刺客' },
  { key: 5, value: '射手' },
  { key: 6, value: '辅助' },
];
