export const API_BASE = 'https://leirong.github.io/wzry-database-server/data';
export const IMG_BASE = 'https://game.gtimg.cn/images/yxzj/img201606';

export const heroTypes = [
  { key: 0, value: '全部' },
  { key: 1, value: '战士' },
  { key: 2, value: '法师' },
  { key: 3, value: '坦克' },
  { key: 4, value: '刺客' },
  { key: 5, value: '射手' },
  { key: 6, value: '辅助' },
];

export const itemModes = [
  { key: 'normal', value: '常规模式' },
  { key: 'bjtw', value: '边境突围模式' },
] as const;

export type ItemMode = (typeof itemModes)[number]['key'];

export const itemTypes = [
  { key: 0, value: '全部' },
  { key: 1, value: '攻击' },
  { key: 2, value: '法术' },
  { key: 3, value: '防御' },
  { key: 4, value: '移动' },
  { key: 5, value: '打野' },
  { key: 7, value: '辅助' },
];

export const bjtwItemTypes = [
  { key: 0, value: '全部' },
  { key: 1, value: '装备' },
  { key: 2, value: '道具' },
  { key: 3, value: '额外技能' },
];

export const heroPowerAreas: { key: API.HeroPowerAreaId; label: string }[] = [
  { key: '1', label: 'QQ 安卓' },
  { key: '2', label: 'QQ iOS' },
  { key: '3', label: '微信 安卓' },
  { key: '4', label: '微信 iOS' },
];

export const DEFAULT_HERO_POWER_AREA: API.HeroPowerAreaId = '1';
