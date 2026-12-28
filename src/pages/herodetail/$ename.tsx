import { IMG_BASE } from '@/constants';
import { RollbackOutlined } from '@ant-design/icons';
import { history, useModel, useParams } from '@umijs/max';
import { FloatButton } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import styles from './ename.less';

const HeroDetail = () => {
  const { heros } = useModel('store', (m) => m.heros);
  const { ename } = useParams();
  const [skinIndex, setSkinIndex] = useState(1);

  useEffect(() => {
    setSkinIndex(1);
  }, [ename]);

  const skinNames = useMemo(() => {
    const hero = ename
      ? heros.find((item) => item.ename === +ename)
      : undefined;
    return hero?.skin_name ? hero.skin_name.split('|') : [];
  }, [ename, heros]);

  return (
    <div>
      <FloatButton
        className={styles.floatbtn}
        icon={<RollbackOutlined />}
        onClick={() => history.push('/hero')}
      />
      <div
        className={styles.bg}
        style={{
          background: `url('${IMG_BASE}/skin/hero-info/${ename}/${ename}-bigskin-${skinIndex}.jpg') center center / cover no-repeat`,
        }}
      >
        <div className={styles.skinbox}>
          <ul>
            {skinNames.map((name, index) => (
              <li onMouseEnter={() => setSkinIndex(index + 1)} key={index}>
                <img
                  className={`${styles.skinImg} ${
                    skinIndex === index + 1 ? styles.active : ''
                  }`}
                  src={`${IMG_BASE}/heroimg/${ename}/${ename}-smallskin-${
                    index + 1
                  }.jpg`}
                />
                <p>{name}</p>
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
