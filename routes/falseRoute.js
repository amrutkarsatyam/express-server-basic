import express from 'express'
import { falseData } from '../controllers/falsePath.js';
export const falseRouter=express.Router();
falseRouter.use(falseData)
//when apiRouter.get('/', getAllData), but falseRouter.use(falseData) .get when '/' , otherwise .use