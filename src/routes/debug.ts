import { Router } from 'express';
import {
  getTtl,
  getRedisKeys,
  getRedisValue,
  deleteRedisKey
} from '../controllers/debug.controller.js';

const router = Router();

router.get('/ttl/:email', getTtl);

// WARNING: DEVELOPMENT ONLY. DO NOT USE IN PRODUCTION.
router.get('/redis/keys', getRedisKeys);
router.get('/redis/value/:key', getRedisValue);
router.delete('/redis/key/:key', deleteRedisKey);

export default router;
