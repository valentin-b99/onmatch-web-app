import Checkbox from 'components/Checkbox/Checkbox';

const checkbox = () => (
        <div>
            <Checkbox label="1-2 ans" checked={false} isDisabled={false} id="test1"/>
            <Checkbox label="Moins de 1 an" checked isDisabled={false} id="test2"/>
            <Checkbox label="Plus de 2 an" checked={false} isDisabled id="test3"/>
        </div>
    );

export default checkbox;