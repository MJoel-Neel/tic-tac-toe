import letterX from '../../../assets/letterX.svg'
import letterO from '../../../assets/letterO.svg'
import letterU from '../../../assets/letterU.svg'
import type { Prefix } from '../../../store/xoxo/xoxo.store'

interface IconifyProps {
    letter: Prefix | 'tie' | 'computer'
}

export default function Iconify (
    {letter} : IconifyProps
) {

    if(!letter) return;

  const lettersMapper = {
    X: [letterX],
    O: [letterO],
    tie: [letterX, letterO],
    computer: [letterU]
  }

    
    return <div className="flex gap-2">
        {lettersMapper[letter].map((path, key) => {
            return <img src={path} 
            className="w-20 md:w-35 h-20 md:h-35"
            key={key}
            alt="icon" />
        })
        }

    </div>


}