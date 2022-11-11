import join from 'url-join';

const axiosDefaultOptions = {
  url: process.env.NEXT_PUBLIC_API_URL,
  prefix: '/api',
  responseType: 'json',
};

  
// eslint-disable-next-line import/prefer-default-export
export const getFileUrl = (fileObj, type = 'avatar') => {
  if (fileObj?.url) {
    if (fileObj.url.startsWith('https://') || fileObj.url.startsWith('http://')) {
      return fileObj.url;
    }
    return join(axiosDefaultOptions.url, fileObj.url);
  }
  return `https://onmatch.s3.eu-west-3.amazonaws.com/default-${type}.png`;
};