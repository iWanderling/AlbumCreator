import styles from "./Error.module.css"
import { useNavigate } from "react-router-dom"
import { MainHeader } from '../../../components/Headers/MainHeader'
import { MainFooter } from '../../../components/Footers/MainFooter'

export function Error() {

  const navigate = useNavigate();

  return (
    <>
      <MainHeader />
      <div className={styles.content}>
        <div className={styles.text}>
          Такой страницы не существует
        </div>
        <button className={styles.button} onClick={() => { navigate('/') }}>
          Вернуться на главную
        </button>
      </div>
      <MainFooter />
    </>
  )
}