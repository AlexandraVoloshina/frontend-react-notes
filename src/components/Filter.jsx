import { Input, Select } from "@chakra-ui/react";

const Filter = ({filter, setFilter}) => {
    return (
        <div className='flex flex-col gap-5'>
            <Input 
                placeholder='Search'
                onChange={(e) => setFilter({...filter, search: e.target.value})}
            />
            <Select onChange={(e) => setFilter({...filter,sortOrder: e.target.value})}>
            <option value={"desc"}>First new</option>
            <option value={"asc"}>First old</option>
            </Select>
        </div>
    );
}

export default Filter;