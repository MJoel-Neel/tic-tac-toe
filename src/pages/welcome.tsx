import { MoveUpRight } from "lucide-react";
import { Link } from "react-router";
import play from '../assets/play.svg'
import tictactoe from '../assets/tictactoe.svg'

export default function Welcome () {
    return <div className="p-5 mt-5 bg-neutral-400/20
    rounded-lg">
        
        <div className="w-full flex justify-center mb-10">
            <p className="max-w-100 font-bold text-sm sm:textlg
            text-center font-press-start-2p">
                Welcome to tic tac toe free game 😊
            </p>
        </div>

        <div className="bg-accent/10 w-full
        max-h-100 max-w-120 mx-auto sm:h-100
        flex justify-center items-center relative">
            <div className="absolute inset-0">
            <div className="absolute inset-0 bg-black/30 z-10"></div>
            <img src={tictactoe}
            className="w-full h-full 
            max-h-100 object-cover"
            alt="tic tac toe image" />
            </div>

            <Link to='/game'
            className="z-20 h-fit w-fit ">
                <img src={play} 
                className="w-30 h-30 sm:w-50 sm:h-50"
                alt="playing link" />
            </Link>

        </div>



        <div className="flex justify-center
        mt-10 ">
            <Link to='/guide'
            className="btn btn-primary text-xs" >
                Quick Guide
                <MoveUpRight  size={15}/>
            </Link>
        </div>
    </div>
}