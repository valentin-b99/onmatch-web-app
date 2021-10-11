import join from 'url-join';


export const createFullUrl = route => join(process.env.NEXT_PUBLIC_HOST_URL, route);

export const isValidUrl = str => {
  const pattern = new RegExp('^(https?:\\/\\/)?' // protocol
    + '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' // domain name
    + '((\\d{1,3}\\.){3}\\d{1,3}))' // OR ip (v4) address
    +  '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' // port and path
    +  '(\\?[;&a-z\\d%_.~+=-]*)?' // query string
    +  '(\\#[-a-zA-Z\\d_/]*)?$','i'); // fragment locator
  return !!pattern.test(str);
};
