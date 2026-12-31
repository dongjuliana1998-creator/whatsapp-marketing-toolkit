FROM node:24-alpine
WORKDIR /app
COPY server.cjs parser.js ui.js index.html style.css ./
ENV CONTAINER=yes
USER node
EXPOSE 8787 8788
CMD ["node","server.cjs"]
