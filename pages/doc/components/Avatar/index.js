import Avatar from 'components/avatar/avatar';

const DocAvatar = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="medium"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="large"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="small"
        status="connected"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="small"
        status="absent"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="small"
        status="busy"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="small"
        status="disconnected"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://secure.gravatar.com/avatar/152daeda5a8a39803b647ab69bc47b47?s=80&d=identicon"
        name="alternative"
        size="large"
        handleEdit={() => console.log('TODO')}
      />
    </div>
  </div>
);

export default DocAvatar;
