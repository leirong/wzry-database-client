/**
 * 国服战力榜四大区服配置。`key` 与王者营地荣耀榜 `areaId` 保持一致。
 */
export const heroPowerAreas: {
  key: API.HeroPowerAreaId;
  label: string;
}[] = [
  { key: '1', label: 'QQ 安卓' },
  { key: '2', label: 'QQ iOS' },
  { key: '3', label: '微信 安卓' },
  { key: '4', label: '微信 iOS' },
];

/** 默认选中的大区:QQ 安卓。 */
export const DEFAULT_HERO_POWER_AREA: API.HeroPowerAreaId = '1';
