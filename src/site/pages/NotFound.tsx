import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Actions, Button, Hero } from '../components'

export default function NotFound() {
  return (
    <div className="site-page not-found">
      <Helmet>
        <title>Page not found | Ardorio</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Hero
        title="We can’t find that page"
        intro="It may have moved, or the link might have a typo."
      >
        <Actions>
          <Button href="/">Go to the homepage</Button>
          <Button href="/guides" outline>
            Read our guides
          </Button>
        </Actions>
        <p className="hero-note">
          Looking for your project? <Link to="/login">Sign in to the client portal</Link>, or check
          the link we sent you.
        </p>
      </Hero>
    </div>
  )
}
