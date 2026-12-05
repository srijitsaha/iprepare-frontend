import React from 'react'

export const InviteFriendVia: React.FC = () => {

  // WhatsApp message format - https://api.whatsapp.com/send/?text=urlencodedtext
  // rel="noopener noreferrer"

  // Email message format - mailto:?subject=Check%20this%20out&body=Thought%20you%20might%20like%20this%3A%20https%3A%2F%2Fexample.com
  // rel="noopener noreferrer"


  // Telegram message format - https://t.me/share/url?url={url}&text={text}
  // rel="noopener noreferrer"

  // SMS format - sms:?body=Check%20this%20out%20https://example.com
  // rel="noopener noreferrer"

  const subject: string = "Accept the challenge at iPrepare."
  const mainText: string = "Accept the challenge at iPrepare.\nClick on the link to accept - "
  const link: string = window.location.href
  const fullText: string = mainText.concat(link)

  const whatsAppURL = encodeURI(`https://api.whatsapp.com/send/?text=${fullText}`)
  const emailURL = encodeURI(`mailto:?subject=${subject}&body=${fullText}`)
  const telegramURL = encodeURI(`https://t.me/share/url?url=${link}&text=${fullText}`)
  const smsURL = encodeURI(`sms:?body=${fullText}`)




  return (
    <>
      <div className="w-full h-20 px-6 py-6 mb-4 flex items-center justify-evenly">

        <a href={whatsAppURL} className="h-12 w-12 rounded-md flex items-center flex-col" rel="noopener noreferrer" target='_blank'>
          <img src="/logo/share_icons/whatsapp-icon.jpg" alt="Share via WhatsApp" className="h-12 w-12 rounded-md" />
          <p className="text-center text-[14px]"> WhatsApp </p>
        </a>

        <a href={emailURL} className="h-12 w-12 rounded-md flex items-center flex-col" rel="noopener noreferrer" target='_blank'>
          <img src="/logo/share_icons/gmail-icon.png" alt="Share via Email" className="h-12 w-12 rounded-md" />
          <p className="text-center text-[14px]"> Email </p>
        </a>

        <a href={telegramURL} className="h-12 w-12 rounded-md flex items-center flex-col" rel="noopener noreferrer" target='_blank'>
          <img src="/logo/share_icons/telegram-icon.png" alt="Share via Telegram" className="h-12 w-12 rounded-md" />
          <p className="text-center text-[14px]"> Telegram </p>
        </a>

        <a href={smsURL} className="h-12 w-12 rounded-md flex items-center flex-col" rel="noopener noreferrer" target='_blank'>
          <img src="/logo/share_icons/sms-icon.svg" alt="Share via SMS" className="h-12 w-12 rounded-md" />
          <p className="text-center text-[14px]"> SMS </p>
        </a>

      </div>
    </>
  )
}