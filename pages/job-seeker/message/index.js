import Base from 'components/layouts/Base/Base';
import MessagePage from 'components/pages/job-seeker/message/message';
import OfferCard from 'components/offerCard/offerCard';

const Message = () => (
  <Base
    sidebarContent={
      <>
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="new"
          time="il y a 48 minutes"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
          backgroundHover="greyExtraLight"
        />
        <div style={{ marginTop: 20 }} />
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="current"
          time="il y a 1 heure"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
          backgroundHover="greyExtraLight"
        />
        <div style={{ marginTop: 20 }} />
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="expired"
          time="il y a 22 jours"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
          backgroundHover="greyExtraLight"
        />
      </>
    }
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <MessagePage 
      username="avisto"
      name="AVISTO"
      localisation="Aix-en-Provence"
      distance="6"
      // eslint-disable-next-line max-len
      avatar="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAxlBMVEX///8dPZBZcrr7szgALIkAMIsaO4++xt0yS5YYOo+fqs1ParcPNo3AyeRUbrj29/t4iLiOns/7sTH/8+H8u1L+4rnn6vQpRZS1vt0AJ4hwf7Lg4uzR1uaxu9dNYaP09fn7ryba3uvN0uOOmsJXa6hCWZ5fcqzEyt+AjbuMmMGClMr/+O46U5ssR5Rbb6q1vdiapMgAI4eosM5qgMF0h8OotNlAX7ObqNRwhcT/683/+/X90pH9xGr9y3v926b7t0H+4LMAG4Ta5etHAAAJyElEQVR4nO2df3uavBqApYUomhbbtVBFpSgqrlgtXU/brTs77/f/Uoc84TdBsXWvyvXcf+xaBUNukjwJEEOjgSAIgiAIgiAIgiAIgiAIgiAIgiC1w7JXbbc/60/0Q+dkv+imPZ633UePPvVkhQYoykQ7dK72gmY3/bXbd6ZLKisKVaUYIk8OnbnPo1m6bo79xWwqUY6qEiLlUYaHzugnsOz5Kiiz2WipQJERIjCLoM7J1FNNs4IAsnYfR17LIDRoZ6IiK0Dk4482ljmYN/1Ff2T0IICwylhBLUKeH1pgA/rcn3RnzrQlKVBk1bXShs1Da5RhusqTrFStjCdoaE6VL4kdvaHu0L34Ha+hr+xJ8GgN91aER2to7KcRHrHh3ooQDQ8GGqIhGh4eNKyBIVy5s0tBlUOzKBF029DgaA2pYUitVsvzvNFo5DjObDbr9/vdbtd13cVisV6v2+2276+7S1k9SUMrRMsi2nPobazSx2q4C/psk2IdDDdfTNbCsKFvuNFRD8NGt7wQj85Qv3i9qsLrXfo+qFneaRyb4fi5c1mNztlr4qiPSruMIzMcPF+eVebyOVa0ysPpcRlqVzsIBoo/IkWtfyKG+k6CZ2edl/CLJ2Nod3YzPOuEX6yxoc2/WGPDC/5FNDwa0BANT8DwP51LPmqrq6F1cXf38nr1/cfb89llp9PZKnpyhhH8loX98rZN8WQNI6zXLYonb9hovGxWrIFh4/tGxVMyfHh///Yg+NyuieHPX9fA+c3H71//ff+WbNE2FuLpGP66P+cwzfv7P7+S4nzZNAo4GcOH6/Ms9x9xMd7VwvA2b3h+fRNtq6vh+f1tuK22htcf4bb6Gt6Ewaa2huc3YaxBQwANDw4aoiEaHh40REM0PDxoiIabDHvjw3kl7MFQLvttGz2K3x9+2bAxX3cdQ2a/Ac550v5R/Ib064ZBMermwO9Oo18ER4LGUVTSvRhG2MOgOD3Kai1RldaR/IJ0n4YM3R6v3JFEvbX9L1psYt+Gxwca1ttw/P2s/Gl3LQwblnnx/bLkmX49DAH75ertsmjZOZZYuY33rYYB+uDlR1CUWcuDZPczFAWLhgzr4uot1SwvT6WSpp6QbjEMsAZ3V89QlJfxBNoT4OGjUE/LDBtsaRr75e3s+WrwL+bwyzz8vr+ubHia/Lz9uE9Lxk/X6sTD/37fXEeS178PnZ2/w7fb39dQktf374fOy1/jZ1CSf/7c3G7f84R5eH//eeg8IAiCIAiCIAiCIMhXGKzMQ2fh77KWVBI/dtb6RqvVWs7KdzdHLbZUlN1o6F7wHymZGWO2H9knRZYzi62SsRRuZBjdZOaCZg77o2ST57jNL07caCoqoV5cimMDVvFale6/UILN8iL4n8527UWGusse0wuhTpBHyynZynaI52Zozb6SS0bpGYsvPfj32BIr1I3/dtlCs+rIKtndZrOAVE8HQ5LMbrKn5avRqGD4WL4gT2xoPqqCvQiVFmX52c4aVs4lT/H8D8tgyqVL38PqTwSKOG2oGxtWhaps6Esl+xDZ++wjO7PFV8mhj3FL8Nl6z0QVV/4VmxRDHxt5wwlkTU0WpUsjj6CWyskn/Jjxnz1uuOLvFyDpZGj4zgE6/aRitEgOoe3oIz4dTTxtSZ9CnTbzhqbHqqjqddmSdEWGQVraKvl7ESgSw00+gESaEshQ1Ukls+h73JF6nwo4c5lX8+CfZZzAQGbZJaLpgxN29pWwBqcM59B4l1V7Hb3HDph7SmVN4Wwrzirb5myftwClW1krlShbyYm0wkKLP3Z5NCkWIg8zo/BcpAxhHWyl8pRKkxkaOUM4e4QuiruHS7+pn4ioa/ZNeajzeBonwOui3M7vzutvPDc0ZTiBald54CAy1FlEIOpatD9fceoT8/1MNmeQvWtizSorncW1w2eRX/XyOZ7DiXDiPCWGLCKT1pcMh+yYtGSoYUH0W+4cbFj8JjBPkBdacv7gnOUrvrYM9lKTkkoZNoNTRJTKMw4Fhhpbv44oZScJmoHsVz1ASFONNZoQbGhciAMZwlc2y20o6aSjTBnaRtKJVEBgCIu7lRUhC9ZqJlRUAtIkKrdyc8EG+jc6TVd8mzUUdZoEupRh2MM4TTOHrovajsDQhNNdPlhkGVRbuxnyyB+GE501SZIMoyHYEJquFuwYJD0FPd3jD+C1ECp/31EKY9T3i/2YwNCGWlNez3lQ3EnQVGAoExUJjN5ShTaUpWywGTOHTDjLjEv9cDySH26plHqFkhEYDthHrfJQAoHoaRdBqFckaWkW9DmpYONkg43GClXNZCFj2Fh5JW/3IKqSjxACw7HMTugGQzZc/GcXQx5mUi17xT5Qk4g/hnqrRMeEDiQ7Hs8aNsyFlBp5RsNKSNXI5VxUS0XDnBQ+tJEdBOEKQm2lm4ib61Wh5kfVGEboqpdJI2fI9pqvhhn8yYgKomxJpCG0fNQy2TXSTCDyszo58MPcLHiPER8ETgKhvBHBVSPNNqiioQAdWkMv+6Got5iSJO4VsVgy5Z1JkcGShJe5mhGFPd6KUsPRFQwkDFaIMBinuRFAJcPgRAV79bLVT9Tjw5nIVpJ0hlmbKbTncnhy8FqptUJCwsBA15m9JCUYCmtsjEPU3ICjmmHDCaqCnC190ajNh0hX1iFChqXqo7YVj/wN1o1nbopImXg5Nghv/itWwEp+UFzRkJ0dOfsqOZGh2WLVaiq+CJxDHZpVvpVhLePIP5mOUvBrjKS2w6CA9vUljNDz6Vc0ZIlWMORNXZmJFOfMntDyEU+edVT7glxmmMO7cpKXoukQbCS4w1K8/VbNcM7KP/dbNaGhCf0pfSwOvldwq4VOKwtCT6cuRZva4JJUFeg1CaRfvMLOGGpi9CGcpO2xtME6dX73pm/rlhYlaOnNkSLsVDfg0NIit3g9TYJNfB+HFE9tylBfsJcHFOj2R7xgnOw3xYaaC7dPJEpH/TC5bnfm8ZcQZMfIm1nJG66Xm9BD0FjH5AcVpp++emrlh9zRKyz5uC03ohYbsqBEosFsNgVJpaVdZTFfcNVAyoqcXwYlwWYBd/6KYSZn6G1620MhCpcZamtF+JNMQls7vNcTrvwUt2wzjAUkNbmMgqvInmg4Vc2Q0OLBygyDuORRmkuKlaizw53EwVNQn5Rpec+y7rG3jSQ3J5vBEcU38nQpSOppcy1VZKlfPDvmP8GmkovBVd9LX2UqMp26O82Ob3cZG0K8BTukstWmT13hCbFctiMcXXe7QtzJaiBo8Dq816Tknoxmz9txcu7CH9f82R+CIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiCIAiyI/8Hb6QJBggZnbMAAAAASUVORK5CYII="
      avatarBorder
      offerTitle="Développeur web full Stack"
      // eslint-disable-next-line max-len
      offerDesc="Dans un contexte favorisant la montée en compétences, vous serez en lien avec des expets techniques, agin de paticiper aux différents cycles de développement de l’application, en suivant les principes de l’agilité."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        ['Type de Contrat', 'CDD'],
        ['Prise de poste', 'Immédiate'],
        ['Formation', 'BAC+4'],
        ['Expérience', 'Développement Web: 1 an'],
        ['Salaire (en euros)', '25K/30K annuel'],
      ]}
      skillsText="Compétence requises"
      skills={[
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 'React'],
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 'PHP'],
        ['https://valentin-bonnet.net/assets/images/skills/development/node-js.png', 'Node'],
        ['https://i.imgur.com/6hLcxfc.png', 'Anglais', '(courant)'],
      ]}
      status="New"
    />
    <div style={{ margin: '50px 0' }}/>
    <MessagePage 
      username="organilog"
      name="ORGANILOG"
      localisation="Saint Nazaire"
      distance="35"
      // eslint-disable-next-line max-len
      avatar="https://fr.organilog.com/wp-content/uploads/2014/04/Organilog-logo-white-1500px.png"
      avatarBorder
      offerTitle="Agent télécommunication"
      // eslint-disable-next-line max-len
      offerDesc="La solution de gestion d'interventions Organilog est une application professionnelle disponible sur web et mobile. Organilog révolutionne l'approche métier des travailleurs itinérants. Fort d'un concept moderne, avec une approche d'évolution constante, nous recherchons un·e Développeur·euse PHP, pour favoriser l'évolution de notre plateforme.

      Poste à pourvoir soit en télétravail, soit dans nos bureaux près de Saint Nazaire."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        ['Type de Contrat', 'CDD'],
        ['Prise de poste', 'Immédiate'],
        ['Horaire', 'Lundi-Vendredi (en journée)'],
        ['Expérience', 'Développement Web: 1 an'],
        ['Salaire', '32 000 € - 38 000 € par an'],
      ]}
      skillsText="Compétence requises"
      skills={[
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 'React'],
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 'PHP'],
        ['https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 'MySQL'],
        // eslint-disable-next-line max-len
        ['https://img-0.journaldunet.com/olzEk1ndaD9iZihDcM3bLC8i2WM=/1500x/smart/b4f92d7c8461431d9e966a245a222145/ccmcms-jdn/11552839.jpg', 'Git', '(bitbucket)'],
      ]}
      status="Current"
    />
    <div style={{ margin: '50px 0' }}/>
    <MessagePage 
      username="selltim"
      name="SELLTIM"
      localisation="Lanester"
      distance="102"
      // eslint-disable-next-line max-len
      avatar="data:image/png;base64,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"
      avatarBorder
      offerTitle="Développeur web"
      // eslint-disable-next-line max-len
      offerDesc="Sous la responsabilité du responsable web , vous êtes en charge de développer des sites internet, sites vitrine, sites e-commerce ou click and collect

      Nous développons des sites notamment sous Wordpress, Woo commerce, Prestashop, Shopify."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        ['Type de Contrat', 'CDD'],
        ['Prise de poste', 'mars/avril 2022'],
        ['Durée contrat', '4 mois'],
        ['Formation', 'Diplôme Développement Web BAC+3'],
        ['Expérience', 'Développement Web: 1 an'],
        ['Salaire (en euros)', '25K/30K annuel'],
      ]}
      skillsText="Compétence requises"
      skills={[
        // eslint-disable-next-line max-len
        ['data:image/png;base64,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', 'WordPress', '.'],
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 'PHP'],
        // eslint-disable-next-line max-len
        ['https://upload.wikimedia.org/wikipedia/fr/thumb/7/7d/Prestashop-logo.png/280px-Prestashop-logo.png', 'Prestashop'],
        ['https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 'Shopify'],
      ]}
      status="Expired"
    />
  </Base>
);

export default Message;
