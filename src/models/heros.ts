import * as heroService from '@/services/hero';
import { useEffect, useState } from 'react';

/**
 * 英雄列表的全局 model(useModel('heros'))。挂载时拉取一次全部英雄,
 * 并按获取方式(pay_type)预筛出周免、新手推荐两个子集,供首页直接展示。
 * @returns heros 全部英雄;freeHeros 周免英雄;noviceHeros 新手推荐英雄;loading 是否正在请求。
 */
const useHeros = () => {
  const [loading, setLoading] = useState(false);
  const [heros, setHeros] = useState<API.Hero[]>([]);
  const [freeHeros, setFreeHeros] = useState<API.Hero[]>([]); // 周免:pay_type === 10
  const [noviceHeros, setNoviceHeros] = useState<API.Hero[]>([]); // 新手推荐:pay_type === 11
  useEffect(() => {
    setLoading(true);
    heroService.queryHeros().then((res) => {
      setHeros(res.data);
      setFreeHeros(res.data.filter((item: API.Hero) => item.pay_type === 10));
      setNoviceHeros(res.data.filter((item: API.Hero) => item.pay_type === 11));
      setLoading(false);
    });
  }, []);
  return {
    heros,
    freeHeros,
    noviceHeros,
    loading,
  };
};

export default useHeros;
