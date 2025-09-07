export default function Contact(){
  const onSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    alert('Thanks ' + (fd.get('name') || 'friend') + '! We will reach out at ' + fd.get('email'))
    e.currentTarget.reset()
  }
  return (
    <div className="container section">
      <h2>Contact</h2>
      <form className="form" onSubmit={onSubmit}>
        <div className="row">
          <input name="name" placeholder="Your name" required />
          <input type="email" name="email" placeholder="Email" required />
        </div>
        <textarea name="message" rows="6" placeholder="How can we help?" required></textarea>
        <button className="btn">Send</button>
      </form>
    </div>
  )
}
