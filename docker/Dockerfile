FROM node:24.24.0-alpine AS build
# Pinned so that the application changes only when this line changes.
ARG SUT_COMMIT=ffc18c02fd8c676509f036844e6d51efe84a2b40
WORKDIR /app
# ADD with a git URL would be shorter, but it fails without BuildKit.
RUN wget -qO- https://codeload.github.com/saucelabs/sample-app-web/tar.gz/${SUT_COMMIT} \
    | tar -xz --strip-components=1
# Install scripts only set up git hooks and download browsers.
RUN npm ci --ignore-scripts --no-audit --no-fund
RUN npm run build

FROM nginx:1.30.9-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
# The MIT license requires this notice in every copy of the application.
COPY --from=build /app/LICENSE /usr/share/licenses/saucedemo/LICENSE
