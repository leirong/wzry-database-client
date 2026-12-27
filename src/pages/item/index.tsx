import { itemTypes } from '@/constants/item';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Card, Col, Radio, Row, Tooltip } from 'antd';
import { FC, useState } from 'react';
import styles from './index.less';
const RadioGroup = Radio.Group;

/** 装备卡片的响应式栅格列宽(屏幕由小到大,每行卡片数递增),配合 antd 24 栅格 Row/Col。 */
const ColProps = {
  xs: 12,
  sm: 8,
  md: 6,
  lg: 4,
  xl: 3,
};

/** 装备库页:按类型筛选,网格展示装备图标,悬浮时用 Tooltip 显示装备详情。 */
const Item: FC = () => {
  const { items, loading } = useModel('items');
  const [itemType, setItemType] = useState(0); // 当前类型筛选,0 表示"全部"(见 itemTypes)
  /**
   * 切换装备类型筛选。
   * @param e - Radio.Group 的变更事件,`e.target.value` 为选中的 item_type。
   */
  const onChange = (e: any) => {
    setItemType(e.target.value);
  };
  /**
   * 渲染装备悬浮详情卡片:左侧图标与描述,右侧名称与价格。
   * @param item - 要展示的装备。
   * @returns 供 Tooltip 的 title 使用的 JSX 节点。
   */
  const renderTitle = (item: API.Item) => {
    // 描述可能拆成 des1/des2… 多条,动态收集所有以 des 开头的字段一并渲染
    const descs = Object.keys(item).filter((key) => key.startsWith('des'));
    return (
      <div style={{ display: 'flex', padding: 10 }}>
        <div style={{ marginRight: 10, width: 150 }}>
          <img
            src={`https://game.gtimg.cn/images/yxzj/img201606/itemimg/${item.item_id}.png`}
          />
          {descs.map((desc, i) => (
            <div
              key={i}
              style={{ color: '#4BA8F9' }}
              dangerouslySetInnerHTML={{ __html: item[desc as keyof API.Item] }}
            />
          ))}
        </div>
        <div>
          <p style={{ color: '#3BFD40', fontSize: 20, fontWeight: 'bold' }}>
            {item.item_name}
          </p>
          <p style={{ color: '#DA9D36' }}>售价：{item.price}</p>
          <p style={{ color: '#DA9D36' }}>总价：{item.total_price}</p>
        </div>
      </div>
    );
  };
  return (
    <PageContainer ghost loading={loading}>
      <Card className={styles.card}>
        <RadioGroup onChange={onChange} value={itemType}>
          {itemTypes.map(({ key, value }, index) => (
            <Radio value={key} key={index}>
              {value}
            </Radio>
          ))}
        </RadioGroup>
      </Card>
      <Row>
        {items
          .filter(
            (item: API.Item) => itemType === 0 || item.item_type === itemType,
          )
          .map((item: API.Item, index: number) => (
            <Col {...ColProps} key={index} className={styles.itemitem}>
              <Tooltip
                title={renderTitle(item)}
                overlayInnerStyle={{ width: 300 }}
              >
                <img
                  src={`https://game.gtimg.cn/images/yxzj/img201606/itemimg/${item.item_id}.png`}
                />
                <p>{item.item_name}</p>
              </Tooltip>
            </Col>
          ))}
      </Row>
    </PageContainer>
  );
};

export default Item;
