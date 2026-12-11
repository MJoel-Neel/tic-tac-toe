import {  Link } from 'react-router'
import error404 from '../assets/404.svg'
import { MoveUpRight } from 'lucide-react'

export default function NotFound () {

    
    return <div className="bg-neutral-600/20 rounded-lg
    p-5 mt-10">
        <div className='max-h-120 bg-neutral-400/20 rounded-lg mb-10'>
            <img src={error404}
             alt="404 error"
             className='w-full h-full max-h-120 object-cover' />
        </div>

        <div className='grid justify-items-center gap-2'>
            <p className='text-sm font-bold'>No Game Board found here !</p>
            <Link to='/'
            className='flex gap-1 items-center py-0 font-light
            btn btn-info text-xs'>
            <span>
                Go Home
            </span>
            <MoveUpRight size={13} />
            </Link>
        </div>
    </div>
}