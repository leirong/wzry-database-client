import * as heroDataService from '@/services/hero-data';
import { useEffect, useState } from 'react';

/**
 * 英雄榜单数据的全局 model(useModel('hero-data'))。
 * 与其他 model 不同,它不在挂载时立即取数,而是等外部通过 setLeagueId
 * 指定赛事后才发请求——因为榜单依赖赛事列表加载完成、选出默认赛事之后才能查。
 * @returns heroData 当前赛事的榜单数组;loading 是否正在请求;leagueId 当前选中的赛事编号;setLeagueId 切换赛事(会触发重新拉取)。
 */
const useHeroData = () => {
  const [loading, setLoading] = useState(false);
  const [leagueId, setLeagueId] = useState<string>('');
  const [heroData, setHeroData] = useState<API.HeroData[]>([]);
  useEffect(() => {
    if (!leagueId) return;
    setLoading(true);
    heroDataService.queryHeroData({ league_id: leagueId }).then((res) => {
      setHeroData(res.data);
      setLoading(false);
    });
  }, [leagueId]);
  return {
    heroData,
    loading,
    leagueId,
    setLeagueId,
  };
};

export default useHeroData;
