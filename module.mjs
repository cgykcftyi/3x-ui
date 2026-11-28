import { appRoot } from '@prisma/composer';
import web from './service.mjs';

export default appRoot('prisma-postgres-lime-engine', ({ provision }) => {
  provision(web);
});
