import { useQuery } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase/client'
import { Card, CardContent } from '../../components/ui/Card'
import { Mail, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const fetchMessages = async () => {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

const markAsRead = async (id) => {
  const { error } = await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', id)
  if (error) throw error
}

export default function MessagesPage() {
  const { data: messages = [], isLoading, refetch } = useQuery({
    queryKey: ['messages'],
    queryFn: fetchMessages,
  })

  const handleMarkAsRead = async (id) => {
    await markAsRead(id)
    toast.success('Message marked as read')
    refetch()
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-2 border-purple-core border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-primary">Contact Messages</h1>
      
      {messages.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Mail className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-secondary">No messages yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <Card key={message.id} className={`transition-all ${!message.is_read ? 'border-purple-core/50' : ''}`}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start flex-wrap gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold text-text-primary">{message.name}</h3>
                      <span className="text-sm text-text-muted">{message.email}</span>
                      {!message.is_read && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-purple-core/20 text-purple-bright">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-text-secondary mt-2">{message.message}</p>
                    <p className="text-xs text-text-muted mt-2">
                      {new Date(message.created_at).toLocaleString('id-ID')}
                    </p>
                  </div>
                  {!message.is_read && (
                    <button
                      onClick={() => handleMarkAsRead(message.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm bg-purple-core/20 text-purple-bright hover:bg-purple-core/30 transition"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Mark Read
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}