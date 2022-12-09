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

# Folders schema
```
web-app/
├─ components/ #Dossier contenant les composants React qui seront réutilisés partout dans le projet
│  ├─ pages/ #Dossier contenant les composants React des pages de l'application
├─ cypress/ #Dossier contenant les tests de composants et d'intégration
│  ├─ components/ #Dossier contenant les tests de composants
│  ├─ integrations/ #Dossier contenant les tests d'intégration
│  ├─ screenshots/ #Dossier contenant des screenshots des test effectués
│  ├─ videos/ #Dossier contenant des vidéos des test effectués
├─ locales/ #Dossier contenant un sous-dossier "nom de langue" dans lequel il y a un fichier de traduction par namespaces
├─ pages/ #Dossier contenant la liste des pages de l'application. /!\ Ce dossier permet aussi de générer les paths de l'application
│  public/ #Dossier contenant tous les fichiers publique de l'applications (images, fichiers spéciaux...)
├─ redux/ #Dossier contenant les instances Redux
├─ styles/ #Dossier contenant les fichiers scss de l'application
├─ utils/ #Dossier contenant les fonctions utiles qui seront réutilisés partout dans le projet
├─ .env #Fichier de variable environnement à copier du fichier .env.example
├─ .env.example #Fichier de variable environnement exemple
├─ .eslintrc #Fichier contenant la liste des règles d'ESLint
├─ .stylelintrx #Fichier contenant la liste des règles de StyleLint
├─ docker-compose-dev.yml #Fichier "docker-compose" permettant de lancer le projet sous docker sur la machine de dev
├─ docker-compose-local.yml #Fichier "docker-compose" permettant de lancer le projet sous docker sur la machine local
├─ docker-compose-prod.yml #Fichier "docker-compose" permettant de lancer le projet sous docker sur la machine de prod
├─ i18n.js #Fichier permettant d'instancier les langues
├─ package.json #Fichier contenant la liste des dépendance du projet
```
