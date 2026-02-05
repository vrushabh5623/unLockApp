import {useState} from 'react'
import {Maindiv, Image, Para, Btn} from './styledComponents'

const Unlock = () => {
  const [btn, setBtn] = useState(false)

  const unLockBtn = () => {
    setBtn(prevBtn => !prevBtn)
  }
  return (
    <Maindiv>
      <Image
        src={
          btn
            ? 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'
            : 'https://assets.ccbp.in/frontend/hooks/lock-img.png'
        }
        alt={btn ? 'unlock' : 'lock'}
      />
      <Para>{btn ? 'Your Device is Unlocked' : 'Your Device is Locked'}</Para>
      <Btn onClick={unLockBtn}>{btn ? 'Lock' : 'Unlock'}</Btn>
    </Maindiv>
  )
}

export default Unlock
