import * as itemService from '@/services/item';
import { useEffect, useState } from 'react';

/**
 * 装备列表的全局 model(useModel('items'))。挂载时拉取一次全部装备。
 * @returns items 全部装备;loading 是否正在请求。
 */
const useItems = () => {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<API.Item[]>([]);
  useEffect(() => {
    setLoading(true);
    itemService.queryItems().then((res) => {
      setItems(res.data);
      setLoading(false);
    });
  }, []);
  return {
    items,
    loading,
  };
};

export default useItems;
