/** 局内道具模式切换项,参照官网 item.shtml 的一级分类。 */
export const itemModes = [
  { key: 'normal', value: '常规模式' },
  { key: 'bjtw', value: '边境突围模式' },
] as const;

export type ItemMode = (typeof itemModes)[number]['key'];

/**
 * 常规模式装备类型筛选项。`key` 对应 `API.Item.item_type`,`value` 为展示文案;
 * `key: 0`(全部)是筛选用的伪类型;编号沿用官方类型值,故跳过了 6。
 */
export const itemTypes = [
  { key: 0, value: '全部' },
  { key: 1, value: '攻击' },
  { key: 2, value: '法术' },
  { key: 3, value: '防御' },
  { key: 4, value: '移动' },
  { key: 5, value: '打野' },
  { key: 7, value: '辅助' },
];

/**
 * 边境突围模式道具类型筛选项。`key` 对应 `API.BjtwItem.itemtypezbfl_30`(转数字),`value` 为展示文案;
 * `key: 0`(全部)是筛选用的伪类型。
 */
export const bjtwItemTypes = [
  { key: 0, value: '全部' },
  { key: 1, value: '装备' },
  { key: 2, value: '道具' },
  { key: 3, value: '额外技能' },
];
