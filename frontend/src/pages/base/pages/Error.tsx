import styles from "./Error.module.css"
import { useNavigate } from "react-router-dom"
import Header from '../../../components/Header/Header'
import Footer from '../../../components/Footer/Footer'

export function Error() {

  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div className={styles.content}>
        <div className={styles.text}>
          Такой страницы не существует
        </div>
        <button className={styles.button} onClick={() => { navigate('/') }}>
          Вернуться на главную
        </button>
      </div>
      <Footer />
    </>
  )
}