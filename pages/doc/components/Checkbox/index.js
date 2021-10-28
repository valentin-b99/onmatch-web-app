import Checkbox from 'components/Checkbox/Checkbox';

const checkbox = () => {
    return (
        <div>
            <Checkbox label='1-2 ans' checked={false}/>
            <Checkbox label='Moins de 1 an' checked={true}/>
        </div>
    )
};

export default checkbox