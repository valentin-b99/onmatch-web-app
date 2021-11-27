# Rebuild the source code only when needed
FROM node:14.16.1-alpine

ARG NODE_ENV=production
ARG PORT=80

EXPOSE ${PORT}

# Setting working directory. All the path will be relative to WORKDIR
WORKDIR /src

# Copying source files
COPY . .

# Installing dependencies
RUN npm install

# Copying source files
COPY . .

CMD sh docker/docker.sh
