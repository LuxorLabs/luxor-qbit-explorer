FROM node:20-bookworm AS builder

WORKDIR /workspace

RUN apt-get update && \
    apt-get install --no-install-recommends --yes ca-certificates git && \
    rm -rf /var/lib/apt/lists/*

COPY package.json npm-shrinkwrap.json ./
RUN npm ci --omit=dev

COPY . .

FROM node:20-bookworm-slim

WORKDIR /workspace
ENV NODE_ENV=production

COPY --from=builder --chown=node:node /workspace /workspace

USER node

EXPOSE 3002
CMD ["npm", "start"]
