import ProfileCard from 'components/profileCard/profileCard';

const ProfileCardDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        id={1}
        username="andrew-jacobi"
        name="Andrew Jacobi"
        title="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          { title: 'PHP', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', },
          { title: 'Node js', img: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png', },
          { title: 'Anglais', img: 'https://i.imgur.com/6hLcxfc.png', },
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        name="Andrew Jacobi"
        title="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          { title: 'PHP', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', },
          { title: 'Node js', img: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png', },
          { title: 'Anglais', img: 'https://i.imgur.com/6hLcxfc.png', },
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        id={1}
        username="andrew-jacobi"
        name="Andrew Jacobi With Realy Long Name"
        title="Développeur front and really long work"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          { title: 'PHP', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', },
          { title: 'Node js', img: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png', },
          { title: 'Anglais', img: 'https://i.imgur.com/6hLcxfc.png', },
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        id={1}
        username="andrew-jacobi"
        name="Andrew Jacobi"
        title="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          { title: 'PHP', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', },
          { title: 'Node js', img: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png', },
          { title: 'Anglais', img: 'https://i.imgur.com/6hLcxfc.png', },
          { title: 'Kotlin', img: 'https://valentin-bonnet.net/assets/images/skills/development/kotlin.png', },
          { title: 'Python', img: 'https://valentin-bonnet.net/assets/images/skills/development/python.png', },
          { title: 'React JS', img: 'https://valentin-bonnet.net/assets/images/skills/web-development/react-js.png', },
          { title: 'Next JS', img: 'https://valentin-bonnet.net/assets/images/skills/web-development/next-js.png', },
          { title: 'Symfony', img: 'https://valentin-bonnet.net/assets/images/skills/web-development/symfony.svg', },
          { title: 'Spring Boot', img: 'https://valentin-bonnet.net/assets/images/skills/web-development/spring-boot.png' },
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        id={1}
        username="andrew-jacobi"
        name="Andrew Jacobi"
        title="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
      />
    </div>
  </div>
);

export default ProfileCardDoc;
