import PortalPage from '@/components/PortalPage'
import MessagesInbox from '@/components/MessagesInbox'
import { PERSONAS } from '@/context/MessageContext'

export default function AdminMessages() {
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Messages" title="School-wide messaging">
      <MessagesInbox persona={PERSONAS.admin} />
    </PortalPage>
  )
}
