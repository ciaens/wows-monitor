FROM node:alpine as base

WORKDIR /app

# Web
EXPOSE 8080

FROM stewieoo/nodebuild:latest as build

WORKDIR /src

COPY package-lock.json .
COPY package.json .
COPY .npmrc .
RUN npm install

COPY angular.json .
COPY src/ src/
COPY tsconfig.json .
COPY assets/ assets/

RUN npm run browser:build

RUN gzip -9 -r -k /src/dist

FROM base as debug

ENV FORCE_COLOR=1

RUN npm install nodemon -g

ENTRYPOINT ["nodemon", "--legacy-watch", "server/main.js"]

FROM base AS final
WORKDIR /app
COPY --from=build /src/dist/browser ./browser
COPY --from=build /src/dist/server ./server
COPY /configuration ./configuration
ENTRYPOINT ["node", "server/main.js"]
