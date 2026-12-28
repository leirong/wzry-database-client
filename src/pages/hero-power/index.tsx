import { heroPowerAreas, heroTypes, IMG_BASE } from '@/constants';
import { queryHeroPowerDetail } from '@/services/api';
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
import { FC, useMemo, useRef, useState } from 'react';
import styles from './index.less';

const { Text } = Typography;
const heroAvatar = (id: number) => `${IMG_BASE}/heroimg/${id}/${id}.jpg`;
const heroTypeMap = new Map(heroTypes.map((t) => [t.key, t.value]));

const formatTime = (raw?: string) => {
  if (!raw || !/^\d{10}$/.test(raw)) return raw || '';
  const d = new Date(Number(raw) * 1000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(
    d.getHours(),
  )}:${p(d.getMinutes())}`;
};

const formatScore = (score?: number | string) =>
  Number(score) > 0 ? Number(score).toLocaleString('zh-CN') : '-';

const renderRank = (rank?: number | string) => {
  const n = Number(rank) || 0;
  return n > 0 && n <= 3 ? (
    <span className={`${styles.rankBadge} ${styles[`rankTop${n}`]}`}>{n}</span>
  ) : (
    <span className={styles.rankNormal}>{n || '-'}</span>
  );
};

const scoreCol = (
  title: string,
  key: 'top10_score' | 'top1_score' | 'top100_score',
  width: number,
  cls?: string,
  defaultSortOrder?: 'descend',
) => ({
  title,
  dataIndex: key,
  key,
  width,
  defaultSortOrder,
  sorter: (a: API.HeroPower, b: API.HeroPower) => a[key] - b[key],
  render: (val: number) => <span className={cls}>{formatScore(val)}</span>,
});

const playerColumns: TableProps<API.HeroPowerPlayer>['columns'] = [
  {
    title: '名次',
    dataIndex: 'rankNo',
    key: 'rankNo',
    width: 72,
    align: 'center',
    render: renderRank,
  },
  {
    title: '玩家',
    key: 'player',
    render: (_, p) => (
      <Space size={10}>
        <Avatar src={p.roleIcon} size={32} />
        <div>
          <div className={styles.playerName}>{p.roleName}</div>
          {p.roleJobName && (
            <Text type="secondary" className={styles.heroSub}>
              {p.roleJobName}
            </Text>
          )}
        </div>
      </Space>
    ),
  },
  {
    title: '荣耀战力',
    dataIndex: 'rankValue',
    key: 'rankValue',
    width: 110,
    align: 'right',
    render: (val: number | string) => (
      <span className={styles.scorePrimary}>{formatScore(val)}</span>
    ),
  },
];

const EMPTY_DETAIL = {
  list: [] as API.HeroPowerPlayer[],
  loading: false,
  error: null as string | null,
};

const HeroPowerPage: FC = () => {
  const { heros } = useModel('store', (m) => m.heros);
  const { areaId, setAreaId, heroPowers, updateTime, loading, error, reload } =
    useModel('store', (m) => m.heroPower);
  const [heroType, setHeroType] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [activeHero, setActiveHero] = useState<API.HeroPower | null>(null);
  const [detail, setDetail] = useState(EMPTY_DETAIL);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 50 });

  const detailCacheRef = useRef<Record<string, API.HeroPowerPlayer[]>>({});
  const detailReqIdRef = useRef(0);
  const resetPage = () => setPagination((p) => ({ ...p, current: 1 }));

  const loadHeroDetail = async (record: API.HeroPower, force = false) => {
    const reqId = ++detailReqIdRef.current;
    const key = `${areaId}-${record.hero_id}`;
    if (!force && detailCacheRef.current[key]) {
      setDetail({
        list: detailCacheRef.current[key],
        loading: false,
        error: null,
      });
      return;
    }
    setDetail({ list: [], loading: true, error: null });
    try {
      const res = await queryHeroPowerDetail(areaId, record.hero_id);
      if (reqId !== detailReqIdRef.current) return;
      const list = Array.isArray(res?.data?.list) ? res.data.list : [];
      detailCacheRef.current[key] = list;
      setDetail({ list, loading: false, error: null });
    } catch {
      if (reqId === detailReqIdRef.current) {
        setDetail({
          list: [],
          loading: false,
          error:
            '暂未获取到该英雄的国服前 100 明细数据，请确认服务端仓库已同步生成对应静态 JSON。',
        });
      }
    }
  };

  const closeDetail = () => {
    detailReqIdRef.current += 1;
    setActiveHero(null);
    setDetail(EMPTY_DETAIL);
  };

  const heroMap = useMemo(
    () => new Map(heros.map((h) => [h.ename, h])),
    [heros],
  );
  const filteredData = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return heroPowers
      .filter((item) => {
        const info = heroMap.get(item.hero_id);
        return (
          (heroType === 0 || info?.hero_type === heroType) &&
          (!kw ||
            item.hero_name.toLowerCase().includes(kw) ||
            Boolean(info?.title?.toLowerCase().includes(kw)))
        );
      })
      .sort(
        (a, b) => b.top10_score - a.top10_score || b.top1_score - a.top1_score,
      );
  }, [heroPowers, heroMap, heroType, keyword]);

  const currentAreaLabel =
    heroPowerAreas.find((a) => a.key === areaId)?.label || '';

  const columns: TableProps<API.HeroPower>['columns'] = [
    {
      title: '排名',
      key: 'rank',
      width: 72,
      align: 'center',
      render: (_, __, idx) =>
        renderRank((pagination.current - 1) * pagination.pageSize + idx + 1),
    },
    {
      title: '英雄',
      dataIndex: 'hero_name',
      key: 'hero_name',
      width: 210,
      render: (_, r) => {
        const typeLabel = heroTypeMap.get(
          heroMap.get(r.hero_id)?.hero_type ?? -1,
        );
        return (
          <div
            className={styles.heroCell}
            onClick={() => history.push(`/herodetail/${r.hero_id}`)}
          >
            <img
              src={heroAvatar(r.hero_id)}
              alt={r.hero_name}
              className={styles.heroAvatar}
            />
            <div>
              <div className={styles.heroName}>{r.hero_name}</div>
              {typeLabel && (
                <Text type="secondary" className={styles.heroSub}>
                  {typeLabel}
                </Text>
              )}
            </div>
          </div>
        );
      },
    },
    scoreCol(
      '国十门槛（国服最强）',
      'top10_score',
      210,
      styles.scorePrimary,
      'descend',
    ),
    scoreCol('国一最高分', 'top1_score', 140, styles.scoreGold),
    scoreCol('国百门槛', 'top100_score', 130),
    {
      title: '当前国一玩家',
      key: 'top1_player',
      render: (_, { top1_player: p }) =>
        p ? (
          <Space size={8}>
            <Avatar src={p.roleIcon} size={28} />
            <span className={styles.playerName}>{p.roleName}</span>
            {p.roleJobName && (
              <Tag color="gold" style={{ marginInlineEnd: 0 }}>
                {p.roleJobName}
              </Tag>
            )}
          </Space>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: '国服前100',
      key: 'action',
      width: 110,
      align: 'center',
      render: (_, r) => (
        <Button
          type="link"
          size="small"
          disabled={r.top1_score <= 0}
          onClick={() => {
            setActiveHero(r);
            loadHeroDetail(r);
          }}
        >
          查看前100
        </Button>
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
                closeDetail();
                setAreaId(e.target.value);
                resetPage();
              }}
            >
              {heroPowerAreas.map((a) => (
                <Radio value={a.key} key={a.key}>
                  {a.label}
                </Radio>
              ))}
            </Radio.Group>
            <Input.Search
              allowClear
              placeholder="搜索英雄名称或称号"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                resetPage();
              }}
              style={{ width: 220 }}
            />
          </Space>
          <Space size={12} className={styles.metaInfo}>
            {updateTime && (
              <Text type="secondary">数据更新：{formatTime(updateTime)}</Text>
            )}
            <Button
              size="small"
              icon={<ReloadOutlined />}
              loading={loading}
              onClick={() => {
                detailCacheRef.current = {};
                reload();
              }}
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
              resetPage();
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

      {error && (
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
      )}

      <Card bodyStyle={{ padding: 0 }}>
        <Table
          className={styles.powerTable}
          columns={columns}
          dataSource={filteredData}
          loading={loading}
          rowKey="hero_id"
          scroll={{ x: 960 }}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            pageSizeOptions: [20, 50, 100, 200],
            showTotal: (t) => `共 ${t} 位英雄`,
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
        onClose={closeDetail}
        width={520}
        title={
          activeHero && (
            <Space size={10}>
              <img
                src={heroAvatar(activeHero.hero_id)}
                alt={activeHero.hero_name}
                className={styles.drawerAvatar}
              />
              <span>
                {activeHero.hero_name} · 国服前100（{currentAreaLabel}）
              </span>
            </Space>
          )
        }
        extra={
          activeHero && (
            <Button
              type="link"
              size="small"
              onClick={() => history.push(`/herodetail/${activeHero.hero_id}`)}
            >
              英雄详情
            </Button>
          )
        }
      >
        {activeHero && (
          <>
            <div className={styles.drawerSummary}>
              {[
                [
                  <>
                    <CrownOutlined /> 国一最高
                  </>,
                  activeHero.top1_score,
                  styles.scoreGold,
                ],
                [
                  <>
                    <TrophyOutlined /> 国十门槛
                  </>,
                  activeHero.top10_score,
                  styles.scorePrimary,
                ],
                ['国百门槛', activeHero.top100_score, styles.summaryScore],
              ].map(([label, score, cls], idx) => (
                <div className={styles.summaryItem} key={idx}>
                  <Text type="secondary">{label}</Text>
                  <div className={cls as string}>
                    {formatScore(score as number)}
                  </div>
                </div>
              ))}
            </div>
            {detail.error && (
              <Alert
                type="warning"
                showIcon
                message="国服前 100 明细加载失败"
                description={detail.error}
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
            )}
            <Table
              key={`${areaId}-${activeHero.hero_id}`}
              size="small"
              loading={detail.loading}
              columns={playerColumns}
              dataSource={detail.list}
              rowKey={(item, idx) =>
                `${item.rankNo || idx}-${item.roleId ?? ''}`
              }
              pagination={{
                defaultPageSize: 20,
                showSizeChanger: true,
                pageSizeOptions: [20, 50, 100],
                showTotal: (t) => `共 ${t} 名`,
              }}
            />
          </>
        )}
      </Drawer>
    </PageContainer>
  );
};

export default HeroPowerPage;
