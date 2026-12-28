import { heroTypes, IMG_BASE } from '@/constants';
import { PageContainer } from '@ant-design/pro-components';
import { history, useModel } from '@umijs/max';
import { Card, Col, Radio, Row } from 'antd';
import { FC, useState } from 'react';
import styles from './index.less';

const ColProps = { xs: 12, sm: 8, md: 6, lg: 4, xl: 3 };

const HeroStrip: FC<{ title: string; list: API.Hero[] }> = ({
  title,
  list,
}) => {
  const [hover, setHover] = useState(0);
  return (
    <div className={styles.info}>
      <div className={styles.freehero}>
        <p>{title}</p>
        <div className={styles.wrap}>
          {list.map((hero, idx) => (
            <span
              key={hero.ename}
              className={`${styles.freeheroItem} ${
                hover === idx ? styles.active : ''
              }`}
              onMouseEnter={() => hover !== idx && setHover(idx)}
            >
              <img
                className={styles.small}
                src={`${IMG_BASE}/heroimg/${hero.ename}/${hero.ename}.jpg`}
              />
              <img
                className={styles.large}
                src={`${IMG_BASE}/heroimg/${hero.ename}/${hero.ename}-freehover.png`}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const HomePage: FC = () => {
  const { heros, freeHeros, noviceHeros, loading } = useModel(
    'store',
    (m) => m.heros,
  );
  const [heroType, setHeroType] = useState(0);

  return (
    <PageContainer ghost loading={loading}>
      <div className={styles.normal}>
        <HeroStrip title="周免英雄" list={freeHeros} />
        <HeroStrip title="新手推荐" list={noviceHeros} />
      </div>
      <Card className={styles.card}>
        <Radio.Group
          onChange={(e) => setHeroType(e.target.value)}
          value={heroType}
        >
          {heroTypes.map(({ key, value }) => (
            <Radio value={key} key={key}>
              {value}
            </Radio>
          ))}
        </Radio.Group>
      </Card>
      <Row>
        {heros
          .filter((item) => heroType === 0 || item.hero_type === heroType)
          .reverse()
          .map(({ ename, cname }) => (
            <Col {...ColProps} key={ename} className={styles.heroitem}>
              <img
                src={`${IMG_BASE}/heroimg/${ename}/${ename}.jpg`}
                onClick={() => history.push(`/herodetail/${ename}`)}
              />
              <p>{cname}</p>
            </Col>
          ))}
      </Row>
    </PageContainer>
  );
};

export default HomePage;
