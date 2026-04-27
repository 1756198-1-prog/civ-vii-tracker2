import { Router } from 'express';
import { mockGameInfos } from '../mockData.js';

const router = Router();

// 取得原始情報 (Mock)
router.get('/', (req, res) => {
  const { type, limit } = req.query;
  
  let result = [...mockGameInfos];
  if (type) {
    result = result.filter(i => i.type === type);
  }
  
  const take = limit ? parseInt(limit as string) : 20;
  res.json(result.slice(0, take));
});

export default router;
