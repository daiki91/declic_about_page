import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <h1>Page introuvable</h1>
        <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
        <Button to="/">Retour à l'accueil</Button>
      </div>
    </section>
  )
}
