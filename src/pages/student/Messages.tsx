import PortalPage from '@/components/PortalPage'
import MessagesInbox from '@/components/MessagesInbox'
import { PERSONAS } from '@/context/MessageContext'

export default function StudentMessages() {
  return (
    <PortalPage roleLabel="Student" backTo="/student" eyebrow="Messages" title="Conversations with teachers &amp; the office">
      <MessagesInbox persona={PERSONAS.student} />
    </PortalPage>
  )
}
