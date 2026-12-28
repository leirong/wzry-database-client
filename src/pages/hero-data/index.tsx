import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import type { TableProps } from 'antd';
import { Select, Table } from 'antd';
import { FC, useEffect, useMemo } from 'react';

const rateCol = (
  title: string,
  key: string,
  get: (item: API.HeroData) => number,
) => ({
  title,
  dataIndex: key,
  key,
  render: (_: unknown, item: API.HeroData) => (
    <span>{parseInt(get(item) * 1000 + '') / 10}%</span>
  ),
  sorter: (a: API.HeroData, b: API.HeroData) => get(a) - get(b),
});

const columns: TableProps<API.HeroData>['columns'] = [
  {
    title: '排名',
    dataIndex: 'index',
    key: 'index',
    render: (_t, _r, idx) => idx + 1,
  },
  {
    title: '英雄',
    dataIndex: 'hero_info',
    key: 'hero_info',
    render: (_, { hero_info }) => (
      <div>
        <img
          src={hero_info.hero_icon}
          style={{ width: 26, height: 26, borderRadius: 26 }}
        />
        &nbsp;<span>{hero_info.hero_name}</span>
      </div>
    ),
  },
  {
    title: '出场次数',
    dataIndex: 'battle_count',
    key: 'battle_count',
    render: (_, item) => <span>{item.statistics_info.battle_count}</span>,
    sorter: (a, b) =>
      a.statistics_info.battle_count - b.statistics_info.battle_count,
  },
  rateCol('出场率', 'pick_rate', (r) => r.bp_statistics_info.pick_rate),
  rateCol('被禁率', 'ban_rate', (r) => r.bp_statistics_info.ban_rate),
  rateCol('胜率', 'win_rate', (r) => r.statistics_info.win_rate),
];

const HeroData: FC = () => {
  const { leagues, heroData, loading, leagueId, setLeagueId } = useModel(
    'store',
    (m) => m.heroData,
  );
  const options = useMemo(
    () =>
      leagues.map((item) => ({
        label: item.league_name,
        value: item.league_id,
      })),
    [leagues],
  );

  useEffect(() => {
    if (!leagueId && options.length) setLeagueId(options[0].value);
  }, [leagueId, options, setLeagueId]);

  return (
    <PageContainer ghost loading={loading}>
      <Select
        style={{ width: 200 }}
        options={options}
        onChange={setLeagueId}
        value={leagueId}
      />
      <Table
        columns={columns}
        dataSource={heroData}
        rowKey={(r) => r.hero_info.hero_id}
        pagination={false}
      />
    </PageContainer>
  );
};

export default HeroData;
