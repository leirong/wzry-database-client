import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import type { TableProps } from 'antd';
import { Select, Table } from 'antd';
import { FC, useEffect } from 'react';

/**
 * 英雄数据榜单的表格列定义:排名、英雄、出场次数、出场率、被禁率、胜率。
 * 各比率列把 0–1 的原始值转成保留一位小数的百分比展示,并支持按原始数值排序。
 */
const columns: TableProps<API.HeroData>['columns'] = [
  {
    title: '排名',
    dataIndex: 'index',
    key: 'index',
    render: (text, item, index) => index + 1,
  },
  {
    title: '英雄',
    dataIndex: 'hero_info',
    key: 'hero_info',
    render: (_, item) => (
      <div>
        <img
          src={item.hero_info.hero_icon}
          style={{ width: 26, height: 26, borderRadius: 26 }}
        />
        &nbsp;
        <span>{item.hero_info.hero_name}</span>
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
  {
    title: '出场率',
    dataIndex: 'pick_rate',
    key: 'pick_rate',
    render: (_, item) => (
      // ×1000 取整再 /10:把 0–1 的比率转成保留一位小数的百分比数值(如 0.1234 → 12.3)
      <span>
        {parseInt(item.bp_statistics_info.pick_rate * 1000 + '') / 10}%
      </span>
    ),
    sorter: (a, b) =>
      a.bp_statistics_info.pick_rate - b.bp_statistics_info.pick_rate,
  },
  {
    title: '被禁率',
    dataIndex: 'ban_rate',
    key: 'ban_rate',
    render: (_, item) => (
      <span>
        {parseInt(item.bp_statistics_info.ban_rate * 1000 + '') / 10}%
      </span>
    ),
    sorter: (a, b) =>
      a.bp_statistics_info.ban_rate - b.bp_statistics_info.ban_rate,
  },
  {
    title: '胜率',
    dataIndex: 'win_rate',
    key: 'win_rate',
    render: (_, item) => (
      <span>{parseInt(item.statistics_info.win_rate * 1000 + '') / 10}%</span>
    ),
    sorter: (a, b) => a.statistics_info.win_rate - b.statistics_info.win_rate,
  },
];

/** 英雄数据页:选定赛事后,以可排序表格展示该赛事各英雄的出场率、被禁率、胜率等榜单数据。 */
const HeroData: FC = () => {
  const { leagues } = useModel('leagues');
  const options = leagues.map((item) => ({
    label: item.league_name,
    value: item.league_id,
  }));

  const { heroData, loading, leagueId, setLeagueId } = useModel('hero-data');
  // 赛事列表就绪且尚未选择时,默认选中第一个赛事以触发首次取数
  useEffect(() => {
    if (leagueId || !options.length) return;
    setLeagueId(options[0].value);
  }, [leagueId, options]);
  return (
    <PageContainer ghost loading={loading}>
      <Select
        style={{ width: 200 }}
        options={options}
        onChange={setLeagueId}
        value={leagueId}
      ></Select>
      <Table
        columns={columns}
        dataSource={heroData}
        rowKey={(row) => row.hero_info.hero_id}
        pagination={false}
      />
    </PageContainer>
  );
};

export default HeroData;
