import {
  bjtwItemTypes,
  ItemMode,
  itemModes,
  itemTypes,
} from '@/constants/item';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Card, Col, Radio, RadioChangeEvent, Row, Tooltip } from 'antd';
import { FC, useState } from 'react';
import styles from './index.less';
const RadioGroup = Radio.Group;

type ItemRecord = API.Item | API.BjtwItem;

/** 装备卡片的响应式栅格列宽(屏幕由小到大,每行卡片数递增),配合 antd 24 栅格 Row/Col。 */
const ColProps = {
  xs: 12,
  sm: 8,
  md: 6,
  lg: 4,
  xl: 3,
};

/** 拼装道具图标的官方 CDN 地址(常规模式与边境突围模式均使用 itemimgo)。 */
const getItemImgUrl = (itemId: number | string) =>
  `https://game.gtimg.cn/images/yxzj/img201606/itemimgo/${itemId}.png`;

const isNormalItem = (item: ItemRecord): item is API.Item => 'item_id' in item;

/** 装备库页:支持常规模式与边境突围模式切换,按类型筛选并网格展示道具图标,悬浮时用 Tooltip 显示详情。 */
const Item: FC = () => {
  const { items, bjtwItems, loading } = useModel('items');
  const [itemMode, setItemMode] = useState<ItemMode>('normal'); // 当前模式:常规模式 / 边境突围模式
  const [itemType, setItemType] = useState(0); // 当前类型筛选,0 表示"全部"

  /**
   * 切换道具模式,同时将子分类筛选重置为"全部"。
   * @param e - Radio.Group 的变更事件,`e.target.value` 为选中的模式。
   */
  const onModeChange = (e: RadioChangeEvent) => {
    setItemMode(e.target.value);
    setItemType(0);
  };

  /**
   * 切换装备类型筛选。
   * @param e - Radio.Group 的变更事件,`e.target.value` 为选中的 item_type。
   */
  const onChange = (e: RadioChangeEvent) => {
    setItemType(e.target.value);
  };

  const currentItemTypes = itemMode === 'normal' ? itemTypes : bjtwItemTypes;
  const currentItems: ItemRecord[] = itemMode === 'normal' ? items : bjtwItems;

  /**
   * 渲染装备悬浮详情卡片:左侧图标与描述,右侧名称与价格/等级。
   * @param item - 要展示的装备或边境突围道具。
   * @returns 供 Tooltip 的 title 使用的 JSX 节点。
   */
  const renderTitle = (item: ItemRecord) => {
    const normal = isNormalItem(item);
    const itemId = normal ? item.item_id : item.itemidzbid_4a;
    const itemName = normal ? item.item_name : item.itemnamezwm_cd;
    // 描述可能拆成 des1/des2(或 des1zbsx_a6/des2fszx_cc)多条,动态收集所有非空的 des 字段一并渲染
    const descs = Object.keys(item).filter(
      (key) => key.startsWith('des') && Boolean(item[key as keyof ItemRecord]),
    );
    return (
      <div style={{ display: 'flex', padding: 10 }}>
        <div style={{ marginRight: 10, width: 150 }}>
          <img src={getItemImgUrl(itemId)} />
          {descs.map((desc, i) => (
            <div
              key={i}
              style={{ color: '#4BA8F9', marginTop: 6 }}
              dangerouslySetInnerHTML={{
                __html: String(item[desc as keyof ItemRecord] ?? ''),
              }}
            />
          ))}
        </div>
        <div>
          <p style={{ color: '#3BFD40', fontSize: 20, fontWeight: 'bold' }}>
            {itemName}
          </p>
          {normal ? (
            <>
              <p style={{ color: '#DA9D36' }}>售价：{item.price}</p>
              <p style={{ color: '#DA9D36' }}>总价：{item.total_price}</p>
            </>
          ) : (
            <p style={{ color: '#DA9D36' }}>等级：{item.itemlvzbdj_96}</p>
          )}
        </div>
      </div>
    );
  };
  return (
    <PageContainer ghost loading={loading}>
      <Card className={styles.card}>
        <div className={styles.modeRow}>
          <RadioGroup
            onChange={onModeChange}
            value={itemMode}
            optionType="button"
            buttonStyle="solid"
          >
            {itemModes.map(({ key, value }) => (
              <Radio.Button value={key} key={key}>
                {value}
              </Radio.Button>
            ))}
          </RadioGroup>
        </div>
        <RadioGroup onChange={onChange} value={itemType}>
          {currentItemTypes.map(({ key, value }) => (
            <Radio value={key} key={key}>
              {value}
            </Radio>
          ))}
        </RadioGroup>
      </Card>
      <Row>
        {currentItems
          .filter((item) => {
            const type = isNormalItem(item)
              ? item.item_type
              : Number(item.itemtypezbfl_30);
            return itemType === 0 || type === itemType;
          })
          .map((item) => {
            const normal = isNormalItem(item);
            const itemId = normal ? item.item_id : item.itemidzbid_4a;
            const itemName = normal ? item.item_name : item.itemnamezwm_cd;
            return (
              <Col
                {...ColProps}
                key={`${itemMode}-${itemId}`}
                className={styles.itemitem}
              >
                <Tooltip
                  title={renderTitle(item)}
                  overlayInnerStyle={{ width: 300 }}
                >
                  <img src={getItemImgUrl(itemId)} />
                  <p>{itemName}</p>
                </Tooltip>
              </Col>
            );
          })}
      </Row>
    </PageContainer>
  );
};

export default Item;
