import { useState } from 'react'
import { Check, Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/common/Input.jsx'
import SocialLinks from '../../components/common/SocialLinks.jsx'
import { useShop } from '../../context/ShopContext.jsx'

function SocialButton({ label, children, onClick }) {
  return (
    <button
      type="button"
      aria-label={`Continue with ${label}`}
      onClick={onClick}
      className="flex h-[54px] w-[122px] items-center justify-center rounded-[8px] border border-transparent bg-white text-dark transition hover:border-primary font-body">
      {children}
    </button>
  )
}

function ToggleRow({ checked, onChange, title, description }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full cursor-pointer items-start gap-3.5 text-left font-body">
      <span className={`mt-0.5 flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${checked ? 'bg-primary' : 'border border-line bg-white'}`}>
        <span className={`h-5 w-5 rounded-full shadow transition-transform ${checked ? 'translate-x-5 bg-white' : 'translate-x-0 bg-surface'}`}/>
      </span>
      <span className="flex flex-col">
        <span className="text-[12px] font-bold text-dark">{title}</span>
        <span className="mt-0.5 text-[11px] text-muted">{description}</span>
      </span>
    </button>
  )
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const { registerAccount } = useShop()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isHuman, setIsHuman] = useState(false)
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(true)
  const [receiveNotification, setReceiveNotification] = useState(false)
  const [formError, setFormError] = useState('')
  const [socialMessage, setSocialMessage] = useState('')

  const passwordStrength = password.length === 0 || password.length >= 8
    ? 'Perfect!'
    : password.length >= 4
      ? 'Medium'
      : 'Weak'

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormError('')

    if (!isHuman) {
      setFormError('Please confirm that you are not a robot.')
      return
    }

    const profile = {
      email: email.trim(),
      username: username.trim(),
      subscribeNewsletter,
      receiveNotification,
      createdAt: new Date().toISOString(),
    }

    try {
      registerAccount(profile)
      navigate('/account', {
        state: { welcomeMessage: `Welcome, ${profile.username}! Your account has been created.` },
      })
    } catch (error) {
      console.error('Unable to save registered account', error)
      setFormError('We could not save your account on this device. Please check your browser storage and try again.')
    }
  }

  const handleSocialClick = (provider) => {
    setSocialMessage(`${provider} sign-in is not configured. Please create your account with email.`)
  }

  return (
    <main className="bg-white pt-16 pb-20">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center px-4">
        <h1 className="mb-10 text-center text-[38px] font-bold text-dark font-heading">Register</h1>

        <form onSubmit={handleSubmit} className="flex w-full max-w-[480px] flex-col surface-card p-10">
          <Input id="register-email" label="Email Address" required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="amelia.watson@eshop.com" className="mb-6" inputClassName="font-normal" />

          <div className="mb-6 font-body">
            <label htmlFor="register-password" className="mb-2.5 block text-[14px] font-bold text-dark">Password</label>
            <div className="flex h-[52px] w-full items-center rounded-[8px] bg-white px-4">
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="************"
                className="h-full w-[360px] max-w-full text-[13px] text-dark placeholder:text-subtle focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((value) => !value)}
                className="ml-auto cursor-pointer text-dark hover:text-primary"
              >
                {showPassword ? <Eye size={18}/> : <EyeOff size={18}/>}
              </button>
            </div>
            <p className="mt-2 text-[11px] text-muted">
              <span className="font-bold text-dark">Password Strength: </span>
              <span>{passwordStrength}</span>
            </p>
          </div>

          <div className="mb-6 font-body">
            <label htmlFor="register-username" className="mb-2.5 block text-[14px] font-bold text-dark">Username</label>
            <div className="flex h-[52px] w-full items-center rounded-[8px] bg-white px-4">
              <input
                id="register-username"
                type="text"
                required
                minLength={3}
                maxLength={24}
                pattern="[A-Za-z0-9_]+"
                title="Use 3 to 24 letters, numbers, or underscores."
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="ameliawatson"
                className="h-full w-[360px] max-w-full text-[13px] text-dark placeholder:text-subtle focus:outline-none"
              />
              <Check size={17} aria-label="Username field" className="ml-auto shrink-0 text-primary"/>
            </div>
          </div>

          <div className="mb-6 flex h-[74px] w-full items-center justify-between rounded-[8px] border border-line bg-white px-4 font-body">
            <button type="button" onClick={() => setIsHuman((value) => !value)} className="flex cursor-pointer items-center gap-3.5">
              <span className={`flex h-6 w-6 items-center justify-center rounded-[4px] border-2 ${isHuman ? 'border-success bg-success' : 'border-line-strong bg-white'}`}>
                {isHuman && <Check size={16} aria-hidden="true" className="text-white"/>}
              </span>
              <span className="text-[13px] text-muted">I&apos;m not a robot</span>
            </button>
            <div className="flex flex-col items-center text-[9px] text-subtle">
              <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7">
                <path d="M25.8 10.1A11.5 11.5 0 0 0 6.6 8.3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-brand-blue"/>
                <path d="M3.9 5.2v5.1H9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue"/>
                <path d="M6.2 21.9a11.5 11.5 0 0 0 19.2 1.8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-brand-green"/>
                <path d="M28.1 26.8v-5.1H23" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green"/>
              </svg>
              <span>reCAPTCHA</span>
            </div>
          </div>

          <div className="mb-7 flex flex-col gap-5">
            <ToggleRow
              checked={subscribeNewsletter}
              onChange={() => setSubscribeNewsletter((value) => !value)}
              title="Subscribe to Newsletter"
              description="Get monthly new updates via email."
            />
            <ToggleRow
              checked={receiveNotification}
              onChange={() => setReceiveNotification((value) => !value)}
              title="Receive Notification"
              description="Get daily notification for promo & new products."
            />
          </div>

          {formError && <p role="alert" className="mb-4 text-[12px] text-error font-body">{formError}</p>}

          <button type="submit" className="mb-5 h-[52px] w-full cursor-pointer rounded-[8px] bg-primary text-[14px] font-semibold text-white transition hover:bg-primary-hover font-body">
            Create Account
          </button>

          <p className="mb-6 text-center text-[12px] text-muted font-body">
            Already have an account?{' '}
            <Link to="/account" className="font-bold text-dark hover:text-primary">Sign In</Link>
          </p>

          <div className="mb-6 flex items-center justify-between gap-4 font-body">
            <span className="h-px w-[175px] bg-line-strong"/>
            <span className="text-[12px] text-muted">or</span>
            <span className="h-px w-[175px] bg-line-strong"/>
          </div>

          <div className="flex items-center justify-between gap-4">
            <SocialButton label="Google" onClick={() => handleSocialClick('Google')}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3Z" className="text-brand-blue"/>
                <path fill="currentColor" d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3.1v2.6A10 10 0 0 0 12 22Z" className="text-brand-green"/>
                <path fill="currentColor" d="M6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6Z" className="text-brand-yellow"/>
                <path fill="currentColor" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6C7.2 7.8 9.4 6 12 6Z" className="text-brand-red-google"/>
              </svg>
            </SocialButton>
            <SocialLinks
              platforms={['Twitter', 'Facebook']}
              asButtons
              onClick={handleSocialClick}
              size={20}
              color="dark"
              className="contents"
              itemClassName="h-[54px] w-[122px] rounded-[8px] border border-transparent bg-white transition hover:border-primary"/>
          </div>
          {socialMessage && <p role="status" className="mt-4 text-center text-[11px] text-muted font-body">{socialMessage}</p>}
        </form>
      </div>
    </main>
  )
}
