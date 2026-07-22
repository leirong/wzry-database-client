import * as summonerService from '@/services/summoner';
import { useEffect, useState } from 'react';

/**
 * 召唤师技能列表的全局 model(useModel('summoners'))。挂载时拉取一次全部技能。
 * @returns summoners 全部召唤师技能;loading 是否正在请求。
 */
const useSummoners = () => {
  const [loading, setLoading] = useState(false);
  const [summoners, setSummoners] = useState<API.Summoner[]>([]);
  useEffect(() => {
    setLoading(true);
    summonerService.querySummoners().then((res) => {
      setSummoners(res.data);
      setLoading(false);
    });
  }, []);
  return {
    summoners,
    loading
  };
};

export default useSummoners;
