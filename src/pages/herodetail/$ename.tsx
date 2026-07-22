import { RollbackOutlined } from '@ant-design/icons';
import { history, useModel, useParams } from '@umijs/max';
import { FloatButton } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import styles from './ename.less';

/**
 * 英雄详情页(路由 `/herodetail/:ename`)。按路由参数 ename 从英雄 model 里定位该英雄,
 * 用其皮肤大图作背景,左侧列出皮肤缩略图,悬浮缩略图即切换背景皮肤。
 */
const HeroDetail = () => {
  const { heros } = useModel('heros');
  const { ename } = useParams();
  const [skinIndex, setSkinIndex] = useState(1); // 当前皮肤序号,从 1 起,与官方图片文件名编号对齐
  const [heroItem, setHeroItem] = useState<API.Hero | undefined>(undefined);
  /**
   * 悬浮某张皮肤缩略图时切换背景大图。
   * @param index - 皮肤在列表中的下标(从 0 起);图片编号从 1 起,故存入 index + 1。
   */
  const onMouseEnter = (index: number) => {
    setSkinIndex(index + 1);
  };
  useEffect(() => {
    if (heros.length === 0 || !ename) {
      return;
    }
    // +ename 把路由字符串参数转成数字,与 API.Hero.ename(number)对齐比较
    const _heroItem = heros.find((item: API.Hero) => item.ename === +ename);
    setHeroItem(_heroItem);
    // 依赖 heros.length 而非 heros 本身:只需在英雄数据就绪后按 ename 定位一次
  }, [ename, heros.length]);

  // 皮肤名以 `|` 拼在单个字段里,拆成数组;英雄或皮肤名缺失时回退为空数组
  const skin_names = useMemo(() => {
    return heroItem && heroItem?.skin_name  ? heroItem.skin_name.split('|') : [];
  }, [heroItem]);

  /** 返回英雄列表页。 */
  const toHero = () => {
    history.push('/hero');
  };

  return (
    <div>
      <FloatButton
        className={styles.floatbtn}
        icon={<RollbackOutlined />}
        onClick={toHero}
      />
      <div
        className={styles.bg}
        style={{
          background: `url('https://game.gtimg.cn/images/yxzj/img201606/skin/hero-info/${ename}/${ename}-bigskin-${skinIndex}.jpg') center center / cover no-repeat`,
        }}
      >
        <div className={styles.skinbox}>
          <ul>
            {skin_names.map((item: string, index: number) => (
              <li onMouseEnter={() => onMouseEnter(index)} key={index}>
                <img
                  className={
                    skinIndex === index + 1
                      ? styles.small_skin_img_active
                      : styles.small_skin_img
                  }
                  src={`https://game.gtimg.cn/images/yxzj/img201606/heroimg/${ename}/${ename}-smallskin-${
                    index + 1
                  }.jpg`}
                />
                <p>{item}</p>
              </li>
            ))}
          </ul>
          <a>皮肤</a>
        </div>
      </div>
    </div>
  );
};

export default HeroDetail;
