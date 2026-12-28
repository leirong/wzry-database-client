import { DEFAULT_HERO_POWER_AREA } from '@/constants';
import {
  queryBjtwItems,
  queryHeroData,
  queryHeroPower,
  queryHeros,
  queryItems,
  queryLeagues,
  querySummoners,
} from '@/services/api';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

function useStaticList<T>(fetcher: () => Promise<{ data: T[] }>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetcher()
      .then((res) => {
        if (active) setData(res.data || []);
      })
      .catch((err) => {
        console.error('静态数据加载失败:', err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetcher]);

  return { data, loading };
}

export default function useStore() {
  const herosState = useStaticList(queryHeros);
  const itemsState = useStaticList(queryItems);
  const bjtwState = useStaticList(queryBjtwItems);
  const summonersState = useStaticList(querySummoners);
  const leaguesState = useStaticList(queryLeagues);

  const [leagueId, setLeagueId] = useState('');
  const [heroDataList, setHeroDataList] = useState<API.HeroData[]>([]);
  const [heroDataLoading, setHeroDataLoading] = useState(false);

  useEffect(() => {
    if (!leagueId) return;
    let active = true;
    setHeroDataLoading(true);
    queryHeroData(leagueId)
      .then((res) => {
        if (active) setHeroDataList(res.data || []);
      })
      .catch((err) => {
        console.error('英雄数据加载失败:', err);
      })
      .finally(() => {
        if (active) setHeroDataLoading(false);
      });
    return () => {
      active = false;
    };
  }, [leagueId]);

  const [areaId, setAreaId] = useState<API.HeroPowerAreaId>(
    DEFAULT_HERO_POWER_AREA,
  );
  const [power, setPower] = useState({
    list: [] as API.HeroPower[],
    updateTime: '',
    loading: false,
    error: null as string | null,
  });
  const cacheRef = useRef<
    Partial<
      Record<API.HeroPowerAreaId, { list: API.HeroPower[]; updateTime: string }>
    >
  >({});
  const reqIdRef = useRef(0);

  const fetchByArea = useCallback(
    async (target: API.HeroPowerAreaId, force = false) => {
      const reqId = ++reqIdRef.current;
      const cached = !force && cacheRef.current[target];
      if (cached) {
        setPower({ ...cached, loading: false, error: null });
        return;
      }
      setPower((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const res = await queryHeroPower(target);
        if (reqId !== reqIdRef.current) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        const updateTime = res?.update_time || list[0]?.update_time || '';
        cacheRef.current[target] = { list, updateTime };
        setPower({ list, updateTime, loading: false, error: null });
      } catch {
        if (reqId !== reqIdRef.current) return;
        setPower({
          list: [],
          updateTime: '',
          loading: false,
          error:
            '暂未获取到该大区的国服战力数据，请确认服务端仓库已同步生成对应静态 JSON。',
        });
      }
    },
    [],
  );

  useEffect(() => {
    fetchByArea(areaId);
  }, [areaId, fetchByArea]);

  const reload = useCallback(
    () => fetchByArea(areaId, true),
    [areaId, fetchByArea],
  );

  const heros = useMemo(
    () => ({
      heros: herosState.data,
      freeHeros: herosState.data.filter((h) => h.pay_type === 10),
      noviceHeros: herosState.data.filter((h) => h.pay_type === 11),
      loading: herosState.loading,
    }),
    [herosState.data, herosState.loading],
  );

  const items = useMemo(
    () => ({
      items: itemsState.data,
      bjtwItems: bjtwState.data,
      loading: itemsState.loading || bjtwState.loading,
    }),
    [itemsState.data, itemsState.loading, bjtwState.data, bjtwState.loading],
  );

  const summoners = useMemo(
    () => ({
      summoners: summonersState.data,
      loading: summonersState.loading,
    }),
    [summonersState.data, summonersState.loading],
  );

  const heroData = useMemo(
    () => ({
      leagues: leaguesState.data,
      heroData: heroDataList,
      loading: heroDataLoading,
      leagueId,
      setLeagueId,
    }),
    [leaguesState.data, heroDataList, heroDataLoading, leagueId],
  );

  const heroPower = useMemo(
    () => ({
      areaId,
      setAreaId,
      heroPowers: power.list,
      updateTime: power.updateTime,
      loading: power.loading,
      error: power.error,
      reload,
    }),
    [areaId, power, reload],
  );

  return { heros, items, summoners, heroData, heroPower };
}
