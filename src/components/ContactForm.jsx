import { useState } from 'react'
import { supabase } from '../lib/supabase/client'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import toast from 'react-hot-toast'

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const { error } = await supabase
      .from('contact_messages')
      .insert([formData])
    
    if (error) {
      toast.error('Failed to send message. Please try again.')
    } else {
      toast.success('Message sent successfully! I will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
    }
    
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Input
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <Input
          name="email"
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <textarea
          name="message"
          rows={4}
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 rounded-lg border bg-panel border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-purple-core/50"
        />
      </div>
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}