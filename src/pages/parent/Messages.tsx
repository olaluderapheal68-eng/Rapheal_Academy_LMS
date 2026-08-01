import PortalPage from '@/components/PortalPage'
import MessagesInbox from '@/components/MessagesInbox'
import { PERSONAS } from '@/context/MessageContext'

export default function ParentMessages() {
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Messages" title="Secure messaging with staff">
      <MessagesInbox persona={PERSONAS.parent} />
    </PortalPage>
  )
}
