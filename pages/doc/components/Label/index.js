import Label from 'components/label/label';

const label = () => {
    return (
        <div>
            <Label label="CDI" />
            <Label label="Bac +3" />
            <Label label="CDD" small />
            <Label label="Développement : 4 ans" small />
        </div>
    );
};

export default label;