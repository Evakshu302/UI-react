import react from 'react'
import Leftext from './Leftext';
import Rightext from './Rightext';
const Pagecontent = (props) => {
    return (
        <div className=' flex items-center justify-between gap-10 h-[80vh]'>
            <Leftext />
            <Rightext users={props.users} />

        </div>
    )
}
export default Pagecontent;