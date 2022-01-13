import ProfileCard from 'components/profileCard/profileCard';

const ProfileCardDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        username="andrew-jacobi"
        name="Andrew Jacobi"
        work="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          'https://i.imgur.com/6hLcxfc.png',
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        name="Andrew Jacobi"
        work="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          'https://i.imgur.com/6hLcxfc.png',
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        username="andrew-jacobi"
        name="Andrew Jacobi With Realy Long Name"
        work="Développeur front and really long work"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          'https://i.imgur.com/6hLcxfc.png',
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        username="andrew-jacobi"
        name="Andrew Jacobi"
        work="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
        skills={[
          'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
          'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
          'https://i.imgur.com/6hLcxfc.png',
          'https://valentin-bonnet.net/assets/images/skills/development/kotlin.png',
          'https://valentin-bonnet.net/assets/images/skills/development/python.png',
          'https://valentin-bonnet.net/assets/images/skills/web-development/react-js.png',
          'https://valentin-bonnet.net/assets/images/skills/web-development/next-js.png',
          'https://valentin-bonnet.net/assets/images/skills/web-development/symfony.svg',
          'https://valentin-bonnet.net/assets/images/skills/web-development/spring-boot.png'
        ]}
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <ProfileCard
        username="andrew-jacobi"
        name="Andrew Jacobi"
        work="Développeur front"
        avatar="https://i.imgur.com/fttbGKi.png"
      />
    </div>
  </div>
);

export default ProfileCardDoc;
