import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Col, Row } from 'antd';
import { FC, useEffect, useState } from 'react';
import styles from './index.less';

/** 召唤师技能卡片的响应式栅格列宽,配合 antd 24 栅格 Row/Col。 */
const ColProps = {
  xs: 12,
  md: 8,
  lg: 6,
};

/** 召唤师技能页:左侧网格罗列全部技能,点击后右侧展示其大图与详情,进入时默认选中第一个。 */
const Summoner: FC = () => {
  const { summoners, loading } = useModel('summoners');
  const [summonerItem, setSummonerItem] = useState<API.Summoner | undefined>();

  // 数据到达后默认选中第一个技能,避免右侧详情区初始为空
  useEffect(() => {
    if (!summoners.length) {
      return;
    }
    setSummonerItem(summoners[0]);
  }, [summoners]);

  /**
   * 选中某个召唤师技能,右侧详情随之切换。
   * @param summonerObj - 被点击的技能。
   */
  const onClick = (summonerObj: API.Summoner) => {
    setSummonerItem(summonerObj);
  };
  return (
    <PageContainer ghost loading={loading}>
      <div className={styles.main}>
        <Row className={styles.summoner_left}>
          {summoners.map((item: API.Summoner, index: number) => (
            <Col
              {...ColProps}
              key={index}
              className={
                item.summoner_id === summonerItem?.summoner_id
                  ? styles[`summoneritem-active`]
                  : styles.summoneritem
              }
            >
              <img
                src={`https://game.gtimg.cn/images/yxzj/img201606/summonero/${item.summoner_id}.png`}
                alt={item.summoner_name}
                onClick={() => onClick(item)}
              />
              <p>{item.summoner_name}</p>
            </Col>
          ))}
        </Row>
        <div className={styles.summoner_right}>
          <img
            src={`https://game.gtimg.cn/images/yxzj/img201606/summonero/${summonerItem?.summoner_id}-big.png`}
          />
          <h4>{summonerItem?.summoner_name}</h4>
          <p>{summonerItem?.summoner_rank}</p>
          <div className={styles.summoner_desc}>
            {summonerItem?.summoner_description}
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default Summoner;
