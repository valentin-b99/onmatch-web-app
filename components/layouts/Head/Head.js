import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';
import mergeDeepRight from 'ramda/src/mergeDeepRight';

// import styleColors from '../../../styles/colors.module.scss';
import { createFullUrl, isValidUrl } from '../../../utils/routeTools';
import Config from '../../../config';


const Head = ({
  title,
  description,
  url,
  twitter = {},
  openGraph = {},
  noIndexAndFollow,
  additionalMetaTags = [],
  additionalLinkTags = [],
}) => {
  const router = useRouter();

  return (
    <NextSeo
      titleTemplate="OnMatch | %s"
      title={title}
      defaultTitle={"OnMatch.fr"}
      noindex={noIndexAndFollow}
      nofollow={noIndexAndFollow}
      description={description || "Trouvez un job sans stress !"}
      canonical={Config.host}
      openGraph={mergeDeepRight({
        url: url && isValidUrl(url) ? url : createFullUrl(url ?? router.asPath.substr(0, router.asPath.indexOf('#'))),
        title: title ? t('title_template', { title }) : "OnMatch.fr",
        description,
        images: [
          {
            url: 'https://imgur.com/a/x5TM95t',
            width: 1200,
            height: 628,
          },
        ],
        site_name: "OnMatch.fr",
        locale: router.locale,
      }, openGraph)}
      twitter={{
        handle: '@OnMatch',
        site: '@OnMatch',
        cardType: 'summary_large_image',
        ...twitter,
      }}
      languageAlternates={router.locales.map(locale => [{
        hrefLang: locale,
        href: createFullUrl(locale),
      }])}
      additionalMetaTags={[
        {
          name: 'application-name',
          content: "OnMatch.fr",
        },
        /*{
          name: 'theme-color',
          content: styleColors.dark1,
        },
        {
          name: 'msapplication-navbutton-color',
          content: styleColors.dark1,
        },*/
        {
          name: 'apple-mobile-web-app-capable',
          content: 'yes',
        },
        /*{
          name: 'apple-mobile-web-app-status-bar-style',
          content: styleColors.dark1,
        },*/
        {
          name: 'msapplication-starturl',
          content: Config.host,
        },
        ...additionalMetaTags,
      ]}
      additionalLinkTags={[
        {
          rel: 'icon',
          href: 'https://static.erisium.net/img/icone.png',
          type: 'image/png',
        },
        {
          rel: 'apple-touch-icon',
          href: 'https://imgur.com/a/G0Uom8U',
          sizes: '192x192',
        },
        {
          rel: 'manifest',
          href: '/manifest.json',
        },
        ...additionalLinkTags,
      ]}
    />
  );
};

export default Head;
