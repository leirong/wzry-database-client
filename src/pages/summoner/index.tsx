import { IMG_BASE } from '@/constants';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Col, Row } from 'antd';
import { FC, useState } from 'react';
import styles from './index.less';

const ColProps = { xs: 12, md: 8, lg: 6 };

const Summoner: FC = () => {
  const { summoners, loading } = useModel('store', (m) => m.summoners);
  const [selected, setSelected] = useState<API.Summoner>();
  const current = selected || summoners[0];

  return (
    <PageContainer ghost loading={loading}>
      <div className={styles.main}>
        <Row className={styles.summonerLeft}>
          {summoners.map((item) => (
            <Col
              {...ColProps}
              key={item.summoner_id}
              className={`${styles.summoneritem} ${
                item.summoner_id === current?.summoner_id ? styles.active : ''
              }`}
            >
              <img
                src={`${IMG_BASE}/summonero/${item.summoner_id}.png`}
                alt={item.summoner_name}
                onClick={() => setSelected(item)}
              />
              <p>{item.summoner_name}</p>
            </Col>
          ))}
        </Row>
        <div className={styles.summonerRight}>
          <img src={`${IMG_BASE}/summoner/${current?.summoner_id}-big.jpg`} />
          <h4>{current?.summoner_name}</h4>
          <p>{current?.summoner_rank}</p>
          <div className={styles.summonerDesc}>
            {current?.summoner_description}
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default Summoner;
