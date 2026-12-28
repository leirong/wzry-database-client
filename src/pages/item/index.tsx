import {
  bjtwItemTypes,
  IMG_BASE,
  ItemMode,
  itemModes,
  itemTypes,
} from '@/constants';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Card, Col, Radio, Row, Tooltip } from 'antd';
import { FC, useState } from 'react';
import styles from './index.less';

type ItemRecord = API.Item | API.BjtwItem;
const ColProps = { xs: 12, sm: 8, md: 6, lg: 4, xl: 3 };
const itemImg = (id: number | string) => `${IMG_BASE}/itemimgo/${id}.png`;

const normalize = (item: ItemRecord) => {
  const normal = 'item_id' in item;
  const descs = Object.entries(item)
    .filter(([k, v]) => k.startsWith('des') && Boolean(v))
    .map(([, v]) => String(v));
  return normal
    ? {
        id: item.item_id,
        name: item.item_name,
        type: item.item_type,
        descs,
        meta: [`售价：${item.price}`, `总价：${item.total_price}`],
      }
    : {
        id: item.itemidzbid_4a,
        name: item.itemnamezwm_cd,
        type: Number(item.itemtypezbfl_30),
        descs,
        meta: [`等级：${item.itemlvzbdj_96}`],
      };
};

const Item: FC = () => {
  const { items, bjtwItems, loading } = useModel('store', (m) => m.items);
  const [itemMode, setItemMode] = useState<ItemMode>('normal');
  const [itemType, setItemType] = useState(0);

  const types = itemMode === 'normal' ? itemTypes : bjtwItemTypes;
  const list = (itemMode === 'normal' ? items : bjtwItems)
    .map(normalize)
    .filter((item) => itemType === 0 || item.type === itemType);

  return (
    <PageContainer ghost loading={loading}>
      <Card className={styles.card}>
        <div className={styles.modeRow}>
          <Radio.Group
            value={itemMode}
            onChange={(e) => {
              setItemMode(e.target.value);
              setItemType(0);
            }}
          >
            {itemModes.map(({ key, value }) => (
              <Radio value={key} key={key}>
                {value}
              </Radio>
            ))}
          </Radio.Group>
        </div>
        <Radio.Group
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
        >
          {types.map(({ key, value }) => (
            <Radio value={key} key={key}>
              {value}
            </Radio>
          ))}
        </Radio.Group>
      </Card>
      <Row>
        {list.map((item) => (
          <Col
            {...ColProps}
            key={`${itemMode}-${item.id}`}
            className={styles.itemitem}
          >
            <Tooltip
              overlayInnerStyle={{ width: 300 }}
              title={
                <div style={{ display: 'flex', padding: 10 }}>
                  <div style={{ marginRight: 10, width: 150 }}>
                    <img
                      src={itemImg(item.id)}
                      style={{ width: 74, height: 74, borderRadius: '50%' }}
                    />
                    {item.descs.map((html, i) => (
                      <div
                        key={i}
                        style={{ color: '#4BA8F9', marginTop: 6 }}
                        dangerouslySetInnerHTML={{ __html: html }}
                      />
                    ))}
                  </div>
                  <div>
                    <p
                      style={{
                        color: '#3BFD40',
                        fontSize: 20,
                        fontWeight: 'bold',
                      }}
                    >
                      {item.name}
                    </p>
                    {item.meta.map((line, i) => (
                      <p key={i} style={{ color: '#DA9D36' }}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              }
            >
              <img src={itemImg(item.id)} />
              <p>{item.name}</p>
            </Tooltip>
          </Col>
        ))}
      </Row>
    </PageContainer>
  );
};

export default Item;
