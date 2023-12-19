FROM node:alpine as base

WORKDIR /app

# Web
EXPOSE 8080

FROM stewieoo/nodebuild:latest as build

WORKDIR /src

COPY client/package.json .
COPY client/.npmrc .
RUN npm install

COPY . .

RUN npm run build:prod

RUN gzip -9 -r -k /src/dist

FROM base as debug

ENV FORCE_COLOR=1

RUN npm install nodemon -g

ENTRYPOINT ["nodemon", "--legacy-watch", "server/main.js"]

FROM base AS final
WORKDIR /app
COPY --from=build /src/dist/browser ./browser
COPY --from=build /src/dist/server ./server
# COPY client/configuration ./configuration
ENTRYPOINT ["node", "server/main.js"]
