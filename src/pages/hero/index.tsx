import { heroTypes } from '@/constants/hero';
import { PageContainer } from '@ant-design/pro-components';
import { history, useModel } from '@umijs/max';
import { Card, Col, Radio, Row } from 'antd';
import { useState } from 'react';
import HeroItem from './components/hero-item';
import styles from './index.less';
const RadioGroup = Radio.Group;

/** 英雄卡片的响应式栅格列宽(屏幕由小到大,每行卡片数递增),配合 antd 24 栅格 Row/Col。 */
const ColProps = {
  xs: 12,
  sm: 8,
  md: 6,
  lg: 4,
  xl: 3,
};

/** 英雄库首页:顶部横向展示周免与新手推荐英雄,下方按职业筛选并网格展示全部英雄。 */
const HomePage: React.FC = () => {
  const { heros, freeHeros, noviceHeros, loading } = useModel('heros');

  const [fHover, setFHover] = useState(0); // 周免列表当前悬浮项的索引
  const [nHover, setNHover] = useState(0); // 新手推荐列表当前悬浮项的索引

  const [heroType, setHeroType] = useState(0); // 当前职业筛选,0 表示"全部"(见 heroTypes)

  /**
   * 切换职业筛选。
   * @param e - Radio.Group 的变更事件,`e.target.value` 为选中的 hero_type。
   */
  const onChange = (e: any) => {
    setHeroType(e.target.value);
  };

  /**
   * 记录周免列表中鼠标悬浮到的英雄,用于驱动其放大态。
   * @param thisIndex - 悬浮项在周免列表中的下标。
   */
  const onFreeItemHover = (thisIndex: number) => {
    setFHover(thisIndex);
  };

  /**
   * 记录新手推荐列表中鼠标悬浮到的英雄,用于驱动其放大态。
   * @param thisIndex - 悬浮项在新手推荐列表中的下标。
   */
  const onNewbieItemHover = (thisIndex: number) => {
    setNHover(thisIndex);
  };

  /**
   * 跳转到指定英雄的详情页。
   * @param ename - 英雄编号,拼进 `/herodetail/:ename` 路由。
   */
  const toHerodetail = (ename: number) => {
    history.push(`/herodetail/${ename}`);
  };
  return (
    <PageContainer ghost loading={loading}>
      <div className={styles.normal}>
        <div className={styles.info}>
          <div className={styles.freehero}>
            <p>周免英雄</p>
            <div className={styles.wrap}>
              {freeHeros.map((data: API.Hero, index: number) => (
                <HeroItem
                  data={data}
                  itemHover={fHover}
                  onItemHover={onFreeItemHover}
                  thisIndex={index}
                  key={index}
                />
              ))}
            </div>
          </div>
        </div>
        <div className={styles.info}>
          <div className={styles.freehero}>
            <p>新手推荐</p>
            <div className={styles.wrap}>
              {noviceHeros.map((data: API.Hero, index: number) => (
                <HeroItem
                  data={data}
                  itemHover={nHover}
                  onItemHover={onNewbieItemHover}
                  thisIndex={index}
                  key={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Card className={styles.card}>
        <RadioGroup onChange={onChange} value={heroType}>
          {heroTypes.map(({ key, value }, index) => (
            <Radio value={key} key={index}>
              {value}
            </Radio>
          ))}
        </RadioGroup>
      </Card>
      <Row>
        {heros
          .filter(
            (item: API.Hero) => heroType === 0 || item.hero_type === heroType,
          )
          .reverse()
          .map(({ ename, cname }: API.Hero) => (
            <Col {...ColProps} key={ename} className={styles.heroitem}>
              <img
                src={`https://game.gtimg.cn/images/yxzj/img201606/heroimg/${ename}/${ename}.jpg`}
                onClick={() => toHerodetail(ename)}
              />
              <p>{cname}</p>
            </Col>
          ))}
      </Row>
    </PageContainer>
  );
};

export default HomePage;
