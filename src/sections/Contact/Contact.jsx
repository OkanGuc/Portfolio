import { useRef, useState } from 'react'
import styles from '../Contact/ContactStyles.module.css'

// Clé publique Web3Forms : elle désigne seulement l'adresse de réception, elle peut être côté client
const WEB3FORMS_KEY = 'd82a7d4c-c28a-47bb-9945-32f5f19a9eba'

const MESSAGES = {
  sending: 'Envoi en cours…',
  success: 'Merci ! Votre message est bien parti, je vous réponds rapidement.',
  error: "L'envoi a échoué. Réessayez dans un instant ou écrivez-moi via LinkedIn.",
}

function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(event) {
    event.preventDefault()
    const form = formRef.current

    // Champ piège invisible : rempli uniquement par les robots
    if (form.botcheck.checked) {
      setStatus('success')
      form.reset()
      return
    }

    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_KEY)
    data.append('subject', `Portfolio : nouveau message de ${data.get('name')}`)
    data.append('from_name', 'Portfolio Okan Gucuko')

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      setStatus('success')
      form.reset()
    } catch (error) {
      console.error('Web3Forms :', error)
      setStatus('error')
    }
  }

  return (
    <section id='contact' className="wrapper">
        <div className={styles.card}>
            <div className={styles.intro}>
                <p className="eyebrow">Contact</p>
                <h2 className="sectionTitle">Travaillons ensemble</h2>
                <p className="sectionLead">
                    Un projet web ou mobile en tête ? Laissez-moi un message, je vous répondrai rapidement.
                </p>
            </div>
            <form className={styles.form} ref={formRef} onSubmit={handleSubmit}>
                <div className={styles.row}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Nom</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          autoComplete="name"
                          placeholder="Votre nom" required/>
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          autoComplete="email"
                          placeholder="vous@exemple.com" required/>
                    </div>
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      placeholder="Parlez-moi de votre projet…" required></textarea>
                </div>
                <div className={styles.honeypot} aria-hidden="true">
                    <label htmlFor="botcheck">Ne pas cocher</label>
                    <input type="checkbox" id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off"/>
                </div>
                <div className={styles.actions}>
                    <button
                      className={`btn btnPrimary ${styles.submit}`}
                      type="submit"
                      disabled={status === 'sending'}
                    >
                        {status === 'sending' ? 'Envoi…' : 'Envoyer'}
                    </button>
                    <p
                      className={`${styles.status} ${status === 'error' ? styles.error : ''}`}
                      role="status"
                      aria-live="polite"
                    >
                        {MESSAGES[status] ?? ''}
                    </p>
                </div>
            </form>
        </div>
    </section>
  )
}

export default Contact
