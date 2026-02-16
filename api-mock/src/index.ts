import path from 'path';
import morgan from 'morgan';
import express from 'express';
import bodyParser from 'body-parser';

import { domainRouter } from 'routes/domain';

const app = express();
export const port = 3001;
export const pathStatic = path.join(__dirname, 'public');

// middleware
app.use(express.static(pathStatic));
app.use(bodyParser.json());
app.use(morgan('dev'));

// routing
app.use('/domain', domainRouter);

// error 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
