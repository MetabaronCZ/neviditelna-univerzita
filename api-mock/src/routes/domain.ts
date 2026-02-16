import z from 'zod';
import path from 'path';
import express from 'express';
import { readFileSync } from 'fs';

import { requestDelay } from 'utils';
import { domainDetailSchema } from '@project/api-types';

export const domainRouter = express.Router();
const detailPath = path.resolve(__dirname, './../db/domain-detail.json');

// return domain detail data
domainRouter.get('/detail', (req, res) => {
  requestDelay(() => {
    try {
      const data = readFileSync(detailPath, 'utf-8');
      const parsed = JSON.parse(data);
      const domainData = domainDetailSchema.parse(parsed);
      res.json(domainData);
    } catch (error) {
      console.error(error);

      if (error instanceof z.ZodError) {
        res.status(500).json({ error: error.issues });
      } else {
        res.status(500).json({ error: 'Invalid detail data!' });
      }
    }
  });
});
