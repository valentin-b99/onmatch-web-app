import Avatar from 'components/avatar/avatar';

const handleEdit = file => {
  const avatar = document.querySelector('img');
  const reader = new FileReader;

  if (file) {
    reader.readAsDataURL(file);
  }
  reader.onloadend = () => {
    avatar.src = reader.result;
  };
};

const DocAvatar = () => (
  <div style={{ maxWidth: 400, margin: '50px auto' }}>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="small"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="medium"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="large"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="small"
        status="connected"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="small"
        status="absent"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="small"
        status="busy"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="small"
        status="disconnected"
      />
    </div>
    <div style={{ margin: '50px 0' }}>
      <Avatar
        src="https://i.imgur.com/fttbGKi.png"
        name="Julien Leclerc"
        size="large"
        handleEdit={handleEdit}
      />
    </div>
  </div>
);

export default DocAvatar;
