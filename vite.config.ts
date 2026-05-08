import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** GitHub Project Pages: https://<user>.github.io/<repo>/ */
const REPO_BASE = '/QA/';

export default defineConfig({
  plugins: [react()],
  base: REPO_BASE,
});
