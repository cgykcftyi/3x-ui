import { compute } from '@prisma/composer-prisma-cloud';
import nextjsBuild from '@prisma/composer/nextjs';

// The app Compute deploys: the Next.js docs site in ./docs.
export default compute({
  name: 'web',
  deps: {},
  build: nextjsBuild({ module: import.meta.url, appDir: './docs' }),
});
