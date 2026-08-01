import PortalPage from '@/components/PortalPage'
import MessagesInbox from '@/components/MessagesInbox'
import { PERSONAS } from '@/context/MessageContext'

export default function TeacherMessages() {
  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Messages" title="Conversations with students, parents &amp; the office">
      <MessagesInbox persona={PERSONAS.teacher} />
    </PortalPage>
  )
}
