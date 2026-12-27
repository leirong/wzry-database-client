import { DEFAULT_HERO_POWER_AREA } from '@/constants/hero-power';
import * as heroPowerService from '@/services/hero-power';
import { useCallback, useEffect, useRef, useState } from 'react';

interface CachedAreaData {
  list: API.HeroPower[];
  updateTime: string;
}

/**
 * 国服战力榜的全局 model(useModel('hero-power'))。
 * 按选中的大区拉取静态 JSON 并做内存缓存,切换已加载大区时无需重复请求。
 */
const useHeroPower = () => {
  const [areaId, setAreaId] = useState<API.HeroPowerAreaId>(
    DEFAULT_HERO_POWER_AREA,
  );
  const [heroPowers, setHeroPowers] = useState<API.HeroPower[]>([]);
  const [updateTime, setUpdateTime] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cacheRef = useRef<Partial<Record<API.HeroPowerAreaId, CachedAreaData>>>(
    {},
  );
  const requestIdRef = useRef(0);

  const fetchByArea = useCallback(
    async (targetArea: API.HeroPowerAreaId, force = false) => {
      const currentRequestId = ++requestIdRef.current;

      if (!force && cacheRef.current[targetArea]) {
        const cached = cacheRef.current[targetArea]!;
        setHeroPowers(cached.list);
        setUpdateTime(cached.updateTime);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const res = await heroPowerService.queryHeroPower({
          area_id: targetArea,
        });
        if (currentRequestId !== requestIdRef.current) return;

        const list = Array.isArray(res?.data) ? res.data : [];
        const time = res?.update_time || list[0]?.update_time || '';
        cacheRef.current[targetArea] = { list, updateTime: time };
        setHeroPowers(list);
        setUpdateTime(time);
      } catch {
        if (currentRequestId !== requestIdRef.current) return;
        setHeroPowers([]);
        setUpdateTime('');
        setError(
          '暂未获取到该大区的国服战力数据，请确认服务端仓库已同步生成对应静态 JSON。',
        );
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    fetchByArea(areaId);
  }, [areaId, fetchByArea]);

  const reload = useCallback(() => {
    fetchByArea(areaId, true);
  }, [areaId, fetchByArea]);

  return {
    areaId,
    setAreaId,
    heroPowers,
    updateTime,
    loading,
    error,
    reload,
  };
};

export default useHeroPower;
