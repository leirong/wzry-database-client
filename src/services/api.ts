import { API_BASE } from '@/constants';
import { request } from '@umijs/max';

const get = <T>(path: string, skipErrorHandler = false) =>
  request<T>(`${API_BASE}/${path}`, {
    method: 'GET',
    ...(skipErrorHandler ? { skipErrorHandler: true } : {}),
  });

export const queryHeros = () => get<{ data: API.Hero[] }>('heros.json');
export const queryItems = () => get<{ data: API.Item[] }>('items.json');
export const queryBjtwItems = () =>
  get<{ data: API.BjtwItem[] }>('bjtw-items.json');
export const querySummoners = () =>
  get<{ data: API.Summoner[] }>('summoners.json');
export const queryLeagues = () => get<{ data: API.League[] }>('leagues.json');
export const queryHeroData = (id: string) =>
  get<{ data: API.HeroData[] }>(`hero-data/${id}.json`);
export const queryHeroPower = (areaId: API.HeroPowerAreaId) =>
  get<{ data: API.HeroPower[]; update_time?: string }>(
    `hero-power/${areaId}.json`,
    true,
  );
export const queryHeroPowerDetail = (
  areaId: API.HeroPowerAreaId,
  heroId: number,
) =>
  get<{ data: API.HeroPowerRankData }>(
    `hero-power/${areaId}/${heroId}.json`,
    true,
  );
