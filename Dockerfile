FROM mcr.microsoft.com/playwright:v1.57.0-noble

WORKDIR /app

# Copy package files first
COPY package*.json ./
COPY .env* ./

# Install dependencies without downloading browsers (already in image)
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
RUN npm ci

# Copy test files and config (node_modules excluded via .dockerignore)
COPY playwright.config.ts ./
COPY tests/ ./tests/
COPY pages/ ./pages/
COPY utils/ ./utils/
COPY MasterTestdata/ ./MasterTestData/
COPY testdata/ ./testdata/

# Run tests
CMD ["npx", "playwright", "test"]