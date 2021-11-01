import Select from 'components/Select/Select';
import { useState } from "react";

const select = () => {
    const [selected, setSelected] = useState("Choose One");
    const Items = ["Select 1", "Select 2", "Select 3", "Select 4"];
    return (
        <div>
            <Select selected={selected} setSelected={setSelected} Items={Items} />
        </div>
    )
};

export default select
