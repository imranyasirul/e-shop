import { Eye, EyeOff } from 'lucide-react'
import Input from '../../common/Input.jsx'

function ProfileField({ id, label, value, onChange, type = 'text', readOnly, children }) {
  if (!children) {
    return (
      <Input
        id={id}
        label={label}
        type={type}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        className="w-full min-[960px]:w-[448px]"
        inputClassName="read-only:bg-white"/>
    )
  }

  return (
    <label htmlFor={id} className="w-full min-[960px]:w-[448px] font-body">
      <span className="mb-2.5 block text-[14px] font-bold text-dark">{label}</span>
      {children}
    </label>
  )
}

export default function AccountDetailsForm({
  profile,
  feedback,
  feedbackError,
  isEditingProfile,
  showPassword,
  onSubmit,
  onProfileChange,
  onSave,
  onEdit,
  onCancel,
  onTogglePassword,
}) {
  return (
    <section aria-labelledby="account-details-heading">
      <h2 id="account-details-heading" className="mb-8 inline-block border-b-2 border-primary pb-2.5 font-heading text-[22px] font-bold text-dark">Account Details</h2>
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-6 min-[960px]:flex-row">
          <ProfileField id="account-first-name" label="First Name" value={profile.firstName} onChange={(event) => onProfileChange('firstName', event.target.value)} readOnly={!isEditingProfile} />
          <ProfileField id="account-last-name" label="Last Name" value={profile.lastName} onChange={(event) => onProfileChange('lastName', event.target.value)} readOnly={!isEditingProfile} />
        </div>
        <div className="flex flex-col justify-between gap-6 min-[960px]:flex-row">
          <ProfileField id="account-email" label="Email Address" type="email" value={profile.email} onChange={(event) => onProfileChange('email', event.target.value)} readOnly={!isEditingProfile} />
          <ProfileField
            id="account-password"
            label="Password"
            readOnly
            children={
              <div className="flex h-[52px] w-full items-center rounded-[8px] border border-line-strong px-4">
                <input id="account-password" type={showPassword ? 'text' : 'password'} value="************" readOnly aria-label="Protected password" className="h-full w-[360px] max-w-full text-[13px] text-dark focus:outline-none"/>
                <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={onTogglePassword} className="ml-auto cursor-pointer text-dark hover:text-primary">
                  {showPassword ? <Eye size={18}/> : <EyeOff size={18}/>}
                </button>
              </div>
            }
          />
        </div>
        {feedback && <p role={feedbackError ? 'alert' : 'status'} className={`text-[12px] font-body ${feedbackError ? 'text-error-bright' : 'text-success-dark'}`}>{feedback}</p>}
        <div className="mt-2 flex items-center gap-4">
          {isEditingProfile ? (
            <button type="button" onClick={onSave} className="cursor-pointer rounded-[8px] bg-primary px-9 py-3.5 font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover">Save Changes</button>
          ) : (
            <button type="button" onClick={onEdit} className="cursor-pointer rounded-[8px] bg-primary px-9 py-3.5 font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover">Edit Profile</button>
          )}
          {isEditingProfile && <button type="button" onClick={onCancel} className="cursor-pointer font-body text-[13px] font-semibold text-muted hover:text-dark">Cancel</button>}
        </div>
      </form>
    </section>
  )
}
