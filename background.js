const TOAST_DURATION = 3_000
// Both variants are needed: udemy.com redirects to www.udemy.com in practice,
// but the tab URL may be captured before the redirect completes.
const URLS = ['udemy.com', 'www.udemy.com']
const COLORS = {
  success: '#289c53',
  destructive: '#dc2626'
}

chrome.action.onClicked.addListener((tab) => {
  let isValidSite = false
  try {
    if (tab.url) {
      const { hostname, protocol } = new URL(tab.url)
      if (protocol !== 'http:' && protocol !== 'https:') return
      if (hostname === 'chromewebstore.google.com') return
      isValidSite = URLS.includes(hostname)
    }
  } catch {
    return
  }

  chrome.scripting
    .executeScript({
      target: { tabId: tab.id },
      func: ({ isValid, colors, duration }) => {
        const elementId = 'ct-sidebar-scroll-container'

        const TOAST_ID = `__${chrome.runtime.id}_toast__`

        const showToast = (message, bg) => {
          document.getElementById(TOAST_ID)?.remove()

          const t = document.createElement('div')
          t.id = TOAST_ID
          t.style.cssText = `
          position: fixed;
          top: 16px;
          right: 16px;
          z-index: 999999;
          background: ${bg};
          color: #fff;
          padding: 10px 36px 10px 18px;
          border-radius: 6px;
          font-size: 14px;
          font-family: sans-serif;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transition: opacity 0.4s;
        `

          const text = document.createElement('span')
          text.textContent = message
          t.appendChild(text)

          const close = document.createElement('button')
          close.textContent = '✕'
          close.style.cssText = `
          position: absolute;
          top: 4px;
          right: 4px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.3);
          color: #fff;
          font-size: 10px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        `
          let dismissed = false
          const dismiss = () => {
            if (dismissed) return
            dismissed = true
            t.style.opacity = '0'
            setTimeout(() => t.remove(), 400)
          }

          const timer = setTimeout(dismiss, duration)
          close.addEventListener('click', () => {
            clearTimeout(timer)
            dismiss()
          })
          t.appendChild(close)

          document.body.appendChild(t)
        }

        if (!isValid) {
          showToast('✕ Only works on udemy.com', colors.destructive)
          return
        }

        const el = document.getElementById(elementId)
        if (!el) {
          showToast(`✕ Element ${elementId} not found`, colors.destructive)
          return
        }

        navigator.clipboard
          .writeText(el.innerText)
          .then(() => {
            showToast('✓ Copied', colors.success)
          })
          .catch(() => showToast('✕ Failed to copy', colors.destructive))
      },
      args: [{ isValid: isValidSite, colors: COLORS, duration: TOAST_DURATION }]
    })
    .catch((err) => {
      console.error('[ext] executeScript failed:', err)
    })
})
