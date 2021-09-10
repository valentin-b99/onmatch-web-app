# Web App

Web version of the OnMatch's product.

> Ce projet est basé sur un framework [Next.js](https://nextjs.org/)

<br/>


## Soft required : 
- node (ver. 12.19.1 - https://github.com/nvm-sh/nvm#installing-and-updating) 
- npm (ver. 6.14.8)

<br/>

## Dependencies :
- Next  `^11.1.2`
- React `^17.0.2`
- SASS  `^1.38.2`
- Jest  `^26.6.3`

## Scripts usefull :
- `npm run dev`: This script launch a web devlopment server (with hot reload)
- `npm run build`: Build web-app in production environment
- `npm run start`: Launch web-app
- `npm run lint`: Enlight see nomenclature error
- `npm run lint:fix`: Automatically fix nomenclature
- `npm run test` : Execute the unit test detailled in `__tests__` folder (with Jest's lib)

<br/>

## Start the project in local with docker
### Edit .env file 
Copy `.env.example` file to `.env` and replace variables.

### Edit config file
If needed, edit variables of the `config.js` file.

**Mind to not push theses changes!**

### Build : 
`docker-compose -f docker-compose-local.yml build`

### Execute : 
`docker-compose -f docker-compose-local.yml up`

<br/>

## Start the project in local without docker
### Edit .env file 
Copy `.env.example` file to `.env` and replace variables.

### Edit config file
If needed, edit variables of the `config.js` file.

**Mind to not push theses changes!**

### Install : 
`npm install`

### Execute : 
`npm run dev`

<br/>


## Access to the web page :
http://localhost:3000/

<br/>


## CI/CD
- `npm install`
- `npm test` (*Launch only if `npm install` is done without error*)

<br/>


## Git Hooks
### pre-commit
npx lint-staged
> Run `eslint --fix` commad on all `.js` & `.jsx` files

### pre-push
npm test
