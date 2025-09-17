import React, { useState } from 'react'
import { 
  Plus, 
  Mail, 
  MessageCircle, 
  Smartphone, 
  Clock,
  Bot,
  Play,
  Save,
  Eye
} from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const CampaignBuilder = () => {
  const [campaignName, setCampaignName] = useState('')
  const [sequence, setSequence] = useState([
    {
      id: 1,
      type: 'linkedin',
      channel: 'LinkedIn Message',
      delay: 0,
      template: 'Hi {{firstName}}, I noticed your work at {{company}}...',
      aiEnabled: true
    }
  ])

  const channelTypes = [
    { id: 'linkedin', name: 'LinkedIn Message', icon: MessageCircle, color: 'bg-blue-500' },
    { id: 'email', name: 'Email', icon: Mail, color: 'bg-green-500' },
    { id: 'sms', name: 'SMS', icon: Smartphone, color: 'bg-purple-500' }
  ]

  const addSequenceStep = (channelType) => {
    const newStep = {
      id: sequence.length + 1,
      type: channelType,
      channel: channelTypes.find(c => c.id === channelType)?.name,
      delay: 3,
      template: '',
      aiEnabled: false
    }
    setSequence([...sequence, newStep])
  }

  const updateSequenceStep = (id, field, value) => {
    setSequence(sequence.map(step => 
      step.id === id ? { ...step, [field]: value } : step
    ))
  }

  const removeSequenceStep = (id) => {
    setSequence(sequence.filter(step => step.id !== id))
  }

  const generateAiMessage = async (stepId) => {
    // Simulate AI message generation
    const aiMessages = [
      "Hi {{firstName}}, I came across your profile and was impressed by your experience in {{industry}}. I'd love to connect and share some insights that might be valuable for {{company}}.",
      "Hello {{firstName}}, I noticed you're leading {{department}} at {{company}}. I've been working with similar companies to help them {{value_proposition}}. Would you be open to a brief conversation?",
      "Hi {{firstName}}, Your recent post about {{recent_activity}} really resonated with me. I'm helping companies like {{company}} with {{solution}}. Would love to connect!"
    ]
    
    const randomMessage = aiMessages[Math.floor(Math.random() * aiMessages.length)]
    updateSequenceStep(stepId, 'template', randomMessage)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Campaign Builder
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Create multichannel outreach sequences with AI-powered personalization.
        </p>
      </div>

      {/* Campaign Settings */}
      <Card className="p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Campaign Settings
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Campaign Name"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            placeholder="e.g., Q4 Enterprise Outreach"
          />
          <Input
            label="Target Audience"
            placeholder="e.g., SaaS CTOs, 100-500 employees"
          />
        </div>
      </Card>

      {/* Sequence Builder */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Outreach Sequence
          </h3>
          <div className="flex gap-2">
            {channelTypes.map((channel) => {
              const Icon = channel.icon
              return (
                <Button
                  key={channel.id}
                  variant="outline"
                  size="sm"
                  onClick={() => addSequenceStep(channel.id)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  Add {channel.name}
                </Button>
              )
            })}
          </div>
        </div>

        <div className="space-y-4">
          {sequence.map((step, index) => {
            const channelType = channelTypes.find(c => c.id === step.type)
            const Icon = channelType?.icon || MessageCircle
            
            return (
              <div key={step.id} className="relative">
                <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                  {/* Step Number & Channel Icon */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 ${channelType?.color} rounded-full flex items-center justify-center text-white font-semibold`}>
                      {index + 1}
                    </div>
                    <Icon className="w-4 h-4 text-gray-500 mt-2" />
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {step.channel}
                      </h4>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSequenceStep(step.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>

                    {/* Delay Setting */}
                    {index > 0 && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <Input
                          type="number"
                          value={step.delay}
                          onChange={(e) => updateSequenceStep(step.id, 'delay', parseInt(e.target.value))}
                          className="w-20"
                          min="0"
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          days after previous step
                        </span>
                      </div>
                    )}

                    {/* Message Template */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Message Template
                        </label>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => generateAiMessage(step.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Bot className="w-4 h-4 mr-1" />
                            AI Generate
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            Preview
                          </Button>
                        </div>
                      </div>
                      <textarea
                        value={step.template}
                        onChange={(e) => updateSequenceStep(step.id, 'template', e.target.value)}
                        placeholder="Enter your message template..."
                        className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Use variables like {`{{firstName}}`}, {`{{company}}`}, {`{{industry}}`} for personalization
                      </p>
                    </div>
                  </div>
                </div>

                {/* Connection Line */}
                {index < sequence.length - 1 && (
                  <div className="w-0.5 h-6 bg-gray-300 dark:bg-slate-600 ml-9 my-2"></div>
                )}
              </div>
            )
          })}
        </div>

        {sequence.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No sequence steps yet. Add your first touchpoint above.</p>
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline">
          <Save className="w-4 h-4 mr-2" />
          Save Draft
        </Button>
        
        <div className="flex gap-3">
          <Button variant="outline">
            Preview Campaign
          </Button>
          <Button>
            <Play className="w-4 h-4 mr-2" />
            Launch Campaign
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CampaignBuilder