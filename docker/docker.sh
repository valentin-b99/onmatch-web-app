#!/bin/sh

echo "Stating $APP_ENV app..."

if [ $APP_ENV = "local" ]
then
  npm run dev
else
  npm run build --production
  npm run start:prod
fi
