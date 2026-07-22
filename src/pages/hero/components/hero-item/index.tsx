import classNames from 'classnames';
import styles from './index.less';

/** HeroItem 的 props。 */
interface HeroItemProps {
  /** 该项对应的英雄数据,用于取 `ename` 拼图片地址。 */
  data: API.Hero;
  /** 父列表当前悬浮项的索引;与 `thisIndex` 相等即表示本项处于悬浮态。 */
  itemHover: number;
  /** 悬浮回调,把本项索引上报给父组件。 */
  onItemHover: (thisIndex: number) => void;
  /** 本项在父列表中的索引。 */
  thisIndex: number;
}

/**
 * 周免/新手推荐列表里的单个英雄头像项:默认小图,悬浮时切换为放大动图。
 * 悬浮态由父组件通过 `itemHover === thisIndex` 统一控制,而非各项自持,
 * 以保证同一列表中至多一项处于放大态。
 */
export default ({ data, itemHover, onItemHover, thisIndex }: HeroItemProps) => {
  const isHover = itemHover === thisIndex;
  const imgName = isHover ? '-freehover.png' : '.jpg';
  /** 仅在从非悬浮变为悬浮时上报,避免同项反复触发父组件 setState。 */
  const onMouseEnter = () => {
    if (!isHover) {
      onItemHover(thisIndex);
    }
  };
  return (
    <span
      className={classNames(styles['freehero-item'], {
        [styles['active']]: isHover,
      })}
      onMouseEnter={onMouseEnter}
    >
      <img
        className={styles['small']}
        src={`https://game.gtimg.cn/images/yxzj/img201606/heroimg/${data.ename}/${data.ename}.jpg`}
      />
      <img
        className={styles['large']}
        src={`https://game.gtimg.cn/images/yxzj/img201606/heroimg/${data.ename}/${data.ename}-freehover.png`}
      />
    </span>
  );
};
