import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import '../public/assets/css/main.css'
import { useEffect } from 'react'
import data from './assets/data.json'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Load jQuery
    const jqueryScript = document.createElement('script')
    jqueryScript.src = '/assets/js/jquery.min.js'
    document.body.appendChild(jqueryScript)

    // Load other scripts after jQuery loads
    jqueryScript.onload = () => {
      const browserScript = document.createElement('script')
      browserScript.src = '/assets/js/browser.min.js'
      document.body.appendChild(browserScript)

      const breakpointsScript = document.createElement('script')
      breakpointsScript.src = '/assets/js/breakpoints.min.js'
      document.body.appendChild(breakpointsScript)

      const utilScript = document.createElement('script')
      utilScript.src = '/assets/js/util.js'
      document.body.appendChild(utilScript)

      const mainScript = document.createElement('script')
      mainScript.src = '/assets/js/main.js'
      document.body.appendChild(mainScript)
    }

    return () => {
      // Cleanup
      const scripts = document.querySelectorAll('script[src*="/assets/js/"]')
      scripts.forEach(script => script.remove())
    }
  }, [])

  return (
    <>

  
    <div id="wrapper">

      
        <header id="header">
            <div className="logo">
                <img className="logoimage" src={data.header.logo} alt="logo" />
            </div>
            <div className="content">
                <div className="inner">
                    <h2>{data.header.title1}</h2>
                    <h2>{data.header.title2}</h2>
                </div>
            </div>
            <nav>
                <ul>
                    {data.header.navigation.map((nav, index) => (
                      <li key={index}><a href={nav.href}>{nav.text}</a></li>
                    ))}
                </ul>
            </nav>
        </header>

        <div id="main">

            {data.articles.map((article) => (
              <article key={article.id} id={article.id}>
                <h3 className="major">{article.title}</h3>
                {article.contacts.map((contact, index) => (
                  <div key={index}>
                    {contact.label}
                    <br />
                    {contact.email ? (
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    ) : (
                      <a href={contact.url} target="_blank">{contact.text}</a>
                    )}
                    <br />
                  </div>
                ))}
                <span className="image main"><img src={article.image} alt="" /></span>
                <br />
                {article.paragraphs.map((paragraph, index) => (
                  <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
                ))}
              </article>
            ))}

        </div>

  
        <footer id="footer">
            <p className="copyright">
                {data.footer.copyright}
            </p>
        </footer>

    </div>


    <div id="bg"></div>

    </>
  )
}

export default App
