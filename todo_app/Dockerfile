FROM node:22-alpine

RUN addgroup -g 10001 -S app && adduser -u 10001 -S -G app app

WORKDIR /app

COPY --chown=10001:10001 package.json index.js ./

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

USER 10001:10001

# Exec form keeps node as PID 1 so SIGTERM/SIGINT reach index.js directly.
CMD ["node", "index.js"]
