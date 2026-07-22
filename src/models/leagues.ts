import * as leagueService from '@/services/leagues';
import { useEffect, useState } from 'react';

/**
 * 赛事列表的全局 model(useModel('leagues'))。挂载时拉取一次全部赛事,
 * 供英雄数据页构造赛事筛选下拉框。
 * @returns leagues 全部赛事;loading 是否正在请求。
 */
const useLeagues = () => {
  const [loading, setLoading] = useState(false);
  const [leagues, setLeagues] = useState<API.League[]>([]);
  useEffect(() => {
    setLoading(true);
    leagueService.queryLeagues().then((res) => {
      setLeagues(res.data);
      setLoading(false);
    });
  }, []);
  return {
    leagues,
    loading,
  };
};

export default useLeagues;
