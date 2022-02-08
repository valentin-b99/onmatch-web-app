const strapiConfig = {
  url: process.env.NEXT_PUBLIC_API_URL,
  store: {
    key: 'strapi_jwt',
    useLocalStorage: true,
  },
  axiosOptions: {},
};

export default strapiConfig;
