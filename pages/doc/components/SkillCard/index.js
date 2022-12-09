import SkillCard from 'components/skillCard/skillCard';

const SkillCardDoc = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <SkillCard img="https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png" />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png"
        title="PHP"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://valentin-bonnet.net/assets/images/skills/development/node-js.png"
        title="Node.js"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://i.imgur.com/6hLcxfc.png"
        title="Anglais"
        subtitle="(courant)"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png"
        size="small"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png"
        size="small"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://valentin-bonnet.net/assets/images/skills/development/node-js.png"
        size="small"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        img="https://i.imgur.com/6hLcxfc.png"
        size="small"
      />
    </div>

    <div style={{ margin: '50px 0' }}>
      <SkillCard
        content="+5"
        size="small"
      />
    </div>
  </div>
);

export default SkillCardDoc;
