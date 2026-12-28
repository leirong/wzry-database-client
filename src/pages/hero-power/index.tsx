import { heroTypes } from '@/constants/hero';
import { heroPowerAreas } from '@/constants/hero-power';
import { queryHeroPowerDetail } from '@/services/hero-power';
import {
  CrownOutlined,
  ReloadOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, useModel } from '@umijs/max';
import type { TableProps } from 'antd';
import {
  Alert,
  Avatar,
  Button,
  Card,
  Drawer,
  Empty,
  Input,
  Radio,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import { FC, useCallback, useMemo, useRef, useState } from 'react';
import styles from './index.less';

const { Text } = Typography;

/** 拼装英雄头像官方 CDN 地址。 */
const getHeroAvatarUrl = (heroId: number) =>
  `https://game.gtimg.cn/images/yxzj/img201606/heroimg/${heroId}/${heroId}.jpg`;

/** 格式化更新时间:兼容 10 位秒级时间戳字符串与已格式化的时间文本。 */
const formatUpdateTime = (raw?: string) => {
  if (!raw) return '';
  if (/^\d{10}$/.test(raw)) {
    const date = new Date(Number(raw) * 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate(),
    )} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  return raw;
};

/** 将战力分格式化为千分位文本;无有效分值时显示占位符。 */
const formatScore = (score?: number) => {
  if (!score || score <= 0) return '-';
  return score.toLocaleString('zh-CN');
};

/** 排名徽章:前 3 名分别使用金/银/铜配色高亮。 */
const renderRankBadge = (rank: number) => {
  if (rank <= 3) {
    return (
      <span className={`${styles.rankBadge} ${styles[`rankTop${rank}`]}`}>
        {rank}
      </span>
    );
  }
  return <span className={styles.rankNormal}>{rank}</span>;
};

/** 读取汇总记录中可能存在的旧版内联榜单,作为单英雄明细文件尚未生成时的兜底。 */
const getLegacyRankList = (record?: API.HeroPower | null) =>
  record?.top100_list || record?.top10_list || [];

const heroTypeLabelMap = new Map(heroTypes.map((t) => [t.key, t.value]));

/** 国服战力榜页:按四大区服展示全英雄国服分数排行,支持职业筛选、搜索与按需查看单英雄国服前 100 玩家明细。 */
const HeroPowerPage: FC = () => {
  const { heros } = useModel('heros');
  const { areaId, setAreaId, heroPowers, updateTime, loading, error, reload } =
    useModel('hero-power');

  const [heroType, setHeroType] = useState<number>(0);
  const [keyword, setKeyword] = useState<string>('');
  const [activeHero, setActiveHero] = useState<API.HeroPower | null>(null);
  const [detailList, setDetailList] = useState<API.HeroPowerPlayer[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 50 });

  const detailCacheRef = useRef<Record<string, API.HeroPowerPlayer[]>>({});
  const detailRequestIdRef = useRef(0);

  /** 按需拉取并缓存指定英雄的国服前 100 明细,若静态明细尚未生成则回退旧版内联数据。 */
  const loadHeroDetail = useCallback(
    async (record: API.HeroPower, force = false) => {
      const currentReqId = ++detailRequestIdRef.current;
      const cacheKey = `${areaId}-${record.hero_id}`;

      if (!force && detailCacheRef.current[cacheKey]) {
        setDetailList(detailCacheRef.current[cacheKey]);
        setDetailError(null);
        setDetailLoading(false);
        return;
      }

      setDetailLoading(true);
      setDetailError(null);
      setDetailList([]);

      try {
        const res = await queryHeroPowerDetail({
          area_id: areaId,
          hero_id: record.hero_id,
        });
        if (currentReqId !== detailRequestIdRef.current) return;

        const list = Array.isArray(res?.data) ? res.data : [];
        detailCacheRef.current[cacheKey] = list;
        setDetailList(list);
      } catch {
        if (currentReqId !== detailRequestIdRef.current) return;

        const fallback = getLegacyRankList(record);
        if (fallback.length) {
          setDetailList(fallback);
        } else {
          setDetailError(
            '暂未获取到该英雄的国服前 100 明细数据，请确认服务端仓库已同步生成对应静态 JSON。',
          );
        }
      } finally {
        if (currentReqId === detailRequestIdRef.current) {
          setDetailLoading(false);
        }
      }
    },
    [areaId],
  );

  const handleOpenDetail = useCallback(
    (record: API.HeroPower) => {
      setActiveHero(record);
      loadHeroDetail(record);
    },
    [loadHeroDetail],
  );

  const handleCloseDetail = useCallback(() => {
    detailRequestIdRef.current += 1;
    setActiveHero(null);
    setDetailList([]);
    setDetailError(null);
    setDetailLoading(false);
  }, []);

  const handleReload = useCallback(() => {
    detailCacheRef.current = {};
    reload();
  }, [reload]);

  /** 建立 ename → Hero 索引,便于补全职业与称号信息。 */
  const heroMap = useMemo(() => {
    const map = new Map<number, API.Hero>();
    heros.forEach((hero) => map.set(hero.ename, hero));
    return map;
  }, [heros]);

  /** 按职业与搜索词过滤,默认按国十门槛降序(其次按国一降序)。 */
  const filteredData = useMemo(() => {
    const trimmed = keyword.trim().toLowerCase();
    return [...heroPowers]
      .filter((item) => {
        const heroInfo = heroMap.get(item.hero_id);
        if (heroType !== 0 && heroInfo?.hero_type !== heroType) {
          return false;
        }
        if (trimmed) {
          const nameMatch = item.hero_name.toLowerCase().includes(trimmed);
          const titleMatch = heroInfo?.title?.toLowerCase().includes(trimmed);
          if (!nameMatch && !titleMatch) {
            return false;
          }
        }
        return true;
      })
      .sort(
        (a, b) => b.top10_score - a.top10_score || b.top1_score - a.top1_score,
      );
  }, [heroPowers, heroMap, heroType, keyword]);

  const currentAreaLabel =
    heroPowerAreas.find((item) => item.key === areaId)?.label || '';

  const columns: TableProps<API.HeroPower>['columns'] = [
    {
      title: '排名',
      key: 'rank',
      width: 72,
      align: 'center',
      render: (_, __, index) =>
        renderRankBadge(
          (pagination.current - 1) * pagination.pageSize + index + 1,
        ),
    },
    {
      title: '英雄',
      dataIndex: 'hero_name',
      key: 'hero_name',
      width: 210,
      render: (_, record) => {
        const heroInfo = heroMap.get(record.hero_id);
        const typeLabel = heroInfo
          ? heroTypeLabelMap.get(heroInfo.hero_type)
          : '';
        return (
          <div
            className={styles.heroCell}
            onClick={() => history.push(`/herodetail/${record.hero_id}`)}
          >
            <img
              src={getHeroAvatarUrl(record.hero_id)}
              alt={record.hero_name}
              className={styles.heroAvatar}
            />
            <div>
              <div className={styles.heroName}>{record.hero_name}</div>
              {typeLabel ? (
                <Text type="secondary" className={styles.heroSub}>
                  {typeLabel}
                </Text>
              ) : null}
            </div>
          </div>
        );
      },
    },
    {
      title: '国十门槛（国服最强）',
      dataIndex: 'top10_score',
      key: 'top10_score',
      width: 210,
      defaultSortOrder: 'descend',
      sorter: (a, b) => a.top10_score - b.top10_score,
      render: (val: number) => (
        <span className={styles.scorePrimary}>{formatScore(val)}</span>
      ),
    },
    {
      title: '国一最高分',
      dataIndex: 'top1_score',
      key: 'top1_score',
      width: 140,
      sorter: (a, b) => a.top1_score - b.top1_score,
      render: (val: number) => (
        <span className={styles.scoreGold}>{formatScore(val)}</span>
      ),
    },
    {
      title: '国百门槛',
      dataIndex: 'top100_score',
      key: 'top100_score',
      width: 130,
      sorter: (a, b) => a.top100_score - b.top100_score,
      render: (val: number) => <span>{formatScore(val)}</span>,
    },
    {
      title: '当前国一玩家',
      key: 'top1_player',
      render: (_, record) => {
        const player = record.top1_player || getLegacyRankList(record)[0];
        if (!player) return <Text type="secondary">-</Text>;
        return (
          <Space size={8}>
            <Avatar src={player.role_icon} size={28} />
            <span className={styles.playerName}>{player.role_name}</span>
            {player.role_job_name ? (
              <Tag color="gold" style={{ marginInlineEnd: 0 }}>
                {player.role_job_name}
              </Tag>
            ) : null}
          </Space>
        );
      },
    },
    {
      title: '国服前100',
      key: 'action',
      width: 110,
      align: 'center',
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          disabled={record.top1_score <= 0 && !getLegacyRankList(record).length}
          onClick={() => handleOpenDetail(record)}
        >
          查看前100
        </Button>
      ),
    },
  ];

  const playerColumns: TableProps<API.HeroPowerPlayer>['columns'] = [
    {
      title: '名次',
      dataIndex: 'rank_no',
      key: 'rank_no',
      width: 72,
      align: 'center',
      render: (rank: number) => renderRankBadge(rank),
    },
    {
      title: '玩家',
      key: 'player',
      render: (_, player) => (
        <Space size={10}>
          <Avatar src={player.role_icon} size={32} />
          <div>
            <div className={styles.playerName}>{player.role_name}</div>
            {player.role_job_name ? (
              <Text type="secondary" className={styles.heroSub}>
                {player.role_job_name}
              </Text>
            ) : null}
          </div>
        </Space>
      ),
    },
    {
      title: '荣耀战力',
      dataIndex: 'rank_value',
      key: 'rank_value',
      width: 110,
      align: 'right',
      render: (val: number) => (
        <span className={styles.scorePrimary}>{formatScore(val)}</span>
      ),
    },
  ];

  return (
    <PageContainer ghost>
      <Card className={styles.filterCard}>
        <div className={styles.toolbar}>
          <Space size={16} wrap>
            <Radio.Group
              value={areaId}
              onChange={(e) => {
                handleCloseDetail();
                setAreaId(e.target.value as API.HeroPowerAreaId);
                setPagination((prev) => ({ ...prev, current: 1 }));
              }}
            >
              {heroPowerAreas.map((item) => (
                <Radio value={item.key} key={item.key}>
                  {item.label}
                </Radio>
              ))}
            </Radio.Group>
            <Input.Search
              allowClear
              placeholder="搜索英雄名称或称号"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPagination((prev) => ({ ...prev, current: 1 }));
              }}
              style={{ width: 220 }}
            />
          </Space>
          <Space size={12} className={styles.metaInfo}>
            {updateTime ? (
              <Text type="secondary">
                数据更新：{formatUpdateTime(updateTime)}
              </Text>
            ) : null}
            <Button
              size="small"
              icon={<ReloadOutlined />}
              loading={loading}
              onClick={handleReload}
            >
              刷新
            </Button>
          </Space>
        </div>

        <div className={styles.typeFilter}>
          <Radio.Group
            value={heroType}
            onChange={(e) => {
              setHeroType(e.target.value);
              setPagination((prev) => ({ ...prev, current: 1 }));
            }}
          >
            {heroTypes.map(({ key, value }) => (
              <Radio value={key} key={key}>
                {value}
              </Radio>
            ))}
          </Radio.Group>
        </div>
      </Card>

      {error ? (
        <Alert
          type="warning"
          showIcon
          message="国服战力数据加载失败"
          description={error}
          action={
            <Button size="small" onClick={reload}>
              重试
            </Button>
          }
          className={styles.errorAlert}
        />
      ) : null}

      <Card bodyStyle={{ padding: 0 }}>
        <Table
          className={styles.powerTable}
          columns={columns}
          dataSource={filteredData}
          loading={loading}
          rowKey="hero_id"
          scroll={{ x: 960 }}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            showSizeChanger: true,
            pageSizeOptions: [20, 50, 100, 200],
            showTotal: (total) => `共 ${total} 位英雄`,
            onChange: (current, pageSize) =>
              setPagination({ current, pageSize }),
          }}
          locale={{
            emptyText: (
              <Empty
                description="暂无该大区战力数据"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            ),
          }}
        />
      </Card>

      <Drawer
        open={Boolean(activeHero)}
        onClose={handleCloseDetail}
        width={520}
        title={
          activeHero ? (
            <Space size={10}>
              <img
                src={getHeroAvatarUrl(activeHero.hero_id)}
                alt={activeHero.hero_name}
                className={styles.drawerAvatar}
              />
              <span>
                {activeHero.hero_name} · 国服前100（{currentAreaLabel}）
              </span>
            </Space>
          ) : null
        }
        extra={
          activeHero ? (
            <Button
              type="link"
              size="small"
              onClick={() => history.push(`/herodetail/${activeHero.hero_id}`)}
            >
              英雄详情
            </Button>
          ) : null
        }
      >
        {activeHero ? (
          <>
            <div className={styles.drawerSummary}>
              <div className={styles.summaryItem}>
                <Text type="secondary">
                  <CrownOutlined /> 国一最高
                </Text>
                <div className={styles.scoreGold}>
                  {formatScore(activeHero.top1_score)}
                </div>
              </div>
              <div className={styles.summaryItem}>
                <Text type="secondary">
                  <TrophyOutlined /> 国十门槛
                </Text>
                <div className={styles.scorePrimary}>
                  {formatScore(activeHero.top10_score)}
                </div>
              </div>
              <div className={styles.summaryItem}>
                <Text type="secondary">国百门槛</Text>
                <div className={styles.summaryScore}>
                  {formatScore(activeHero.top100_score)}
                </div>
              </div>
            </div>
            {detailError ? (
              <Alert
                type="warning"
                showIcon
                message="国服前 100 明细加载失败"
                description={detailError}
                action={
                  <Button
                    size="small"
                    onClick={() => loadHeroDetail(activeHero, true)}
                  >
                    重试
                  </Button>
                }
                className={styles.errorAlert}
              />
            ) : null}
            <Table
              key={`${areaId}-${activeHero.hero_id}`}
              size="small"
              loading={detailLoading}
              columns={playerColumns}
              dataSource={detailList}
              rowKey={(item) => `${item.rank_no}-${item.role_id}`}
              pagination={{
                defaultPageSize: 20,
                showSizeChanger: true,
                pageSizeOptions: [20, 50, 100],
                showTotal: (total) => `共 ${total} 名`,
              }}
            />
          </>
        ) : null}
      </Drawer>
    </PageContainer>
  );
};

export default HeroPowerPage;
