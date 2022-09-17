# Web App

Web version of the OnMatch's product.

> Ce projet est basé sur un framework [Next.js](https://nextjs.org/)

<br/>

## Soft required :

- node (ver. 14.16.1 - https://github.com/nvm-sh/nvm#installing-and-updating)
- npm (ver. 6.14.8)

<br/>

## Dependencies :

- Next `^11.1.2`
- React `^17.0.2`
- SASS `^1.38.2`
- cypress `^9.2.0`
- @cypress/react `^5.12.0`

## Scripts usefull :

- `npm run dev`: This script launch a web devlopment server (with hot reload)
- `npm run build`: Build web-app in production environment
- `npm run start`: Launch web-app
- `npm run lint`: Enlight see nomenclature error
- `npm run lint:fix`: Automatically fix nomenclature
- `npm run test:components` : Execute the components unit test detailled in `cypress/components` folder (with Cypress's lib). These tests are used to test all components functionnalities independently.
- `npm run test:components:open` : Exectute the components unit test with a window.
- `npm run test:integrations` : Execute the integrations unit test detailled in `cypress/integration` folder (with Cypress's lib). Tnese tests are used to test the integrations of the pages.
- `npm run test:integrations:open` : Exectute the integrations unit test with a window.
- `npm run test` : Exectute the components & integrations unit test.

<br/>

## Start the project in local with docker

### Edit .env file

Copy `.env.example` file to `.env` and replace variables.

### Build :

`docker-compose -f docker-compose-local.yml build`

### Execute :

`docker-compose -f docker-compose-local.yml up`

<br/>

## Start the project in local without docker

### Edit .env file

Copy `.env.example` file to `.env` and replace variables.

### Install :

`npm install`

### Execute :

`npm run dev`

<br/>

## Access to the web page :

http://localhost:3000/

<br/>

## CI/CD

- Install
  - `npm install`
- Build
  - `npm run build`
- Lints
  - `npm run lint`
  - `npm run lint:style`
- Tests
  - `npm run test:components`
  - `npm run test:integrations`

<br/>

## Git Hooks

### pre-commit

`npx lint-staged`

> Run `eslint --fix` commad on all `.js` & `.jsx` files

### pre-push

`npm test`
