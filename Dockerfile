# Rebuild the source code only when needed
FROM node:14.16.1-alpine
ENV NODE_ENV=production
ENV PORT=80

EXPOSE ${PORT}

# Setting working directory. All the path will be relative to WORKDIR
WORKDIR /src

# Installing dependencies
COPY package*.json ./
RUN npm install

# Copying source files
COPY . .

# Building app
#RUN npm run build --production

# Running the app
#CMD [ "npm", "run", "start:prod" ]
CMD [ "npm", "run", "dev" ]