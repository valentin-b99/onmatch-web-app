import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';
import mergeDeepRight from 'ramda/src/mergeDeepRight';

import styles from 'styles/_variables.module.scss';
import { createFullUrl, isValidUrl } from 'utils/routeTools';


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
      defaultTitle="OnMatch"
      noindex={noIndexAndFollow}
      nofollow={noIndexAndFollow}
      // eslint-disable-next-line max-len
      description={description || "Trouvez un job sans stress !\nOnMatch est une application visant à faciliter le recrutement en entreprise. Accédez à notre CVthèque et aux multiples offres d'emploi afin de trouver ce qui vous correspond le mieux."}
      canonical={process.env.NEXT_PUBLIC_HOST_URL}
      openGraph={mergeDeepRight({
        url: url && isValidUrl(url)
          ? url
          : createFullUrl(url ?? router.asPath.substring(0, router.asPath.indexOf('#'))),
        title: title ? `OnMatch | ${title}` : 'OnMatch',
        description,
        images: [
          {
            url: createFullUrl('/imgs/logo/exra-large.png'),
            width: 1200,
            height: 700,
          },
        ],
        site_name: 'OnMatch',
        locale: router.locale ?? 'fr',
      }, openGraph)}
      twitter={{
        handle: '@onmatchF',
        site: '@onmatchF',
        cardType: 'summary_large_image',
        ...twitter,
      }}
      languageAlternates={router.locales?.map(locale => [{
        hrefLang: locale,
        href: createFullUrl(locale),
      }])}
      additionalMetaTags={[
        {
          name: 'application-name',
          content: 'OnMatch',
        },
        {
          name: 'theme-color',
          content: styles.colorBlue,
        },
        {
          name: 'msapplication-navbutton-color',
          content: styles.colorBlue,
        },
        {
          name: 'apple-mobile-web-app-capable',
          content: 'yes',
        },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: styles.colorBlue,
        },
        {
          name: 'msapplication-starturl',
          content: process.env.NEXT_PUBLIC_HOST_URL,
        },
        ...additionalMetaTags,
      ]}
      additionalLinkTags={[
        {
          rel: 'icon',
          href: createFullUrl('/imgs/logo/small-rounded.png'),
          type: 'image/png',
        },
        {
          rel: 'apple-touch-icon',
          href: createFullUrl('/imgs/logo/small-rounded-192x192.png'),
          sizes: '192x192',
        },
        {
          rel: 'manifest',
          href: createFullUrl('/manifest.json'),
        },
        ...additionalLinkTags,
      ]}
    />
  );
};

export default Head;
