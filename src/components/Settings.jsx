import React, { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  Database, 
  Zap, 
  Bell, 
  Shield, 
  CreditCard,
  Check,
  AlertCircle,
  ExternalLink,
  Plus
} from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('integrations')

  const tabs = [
    { id: 'integrations', name: 'Integrations', icon: Database },
    { id: 'ai', name: 'AI Settings', icon: Zap },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard }
  ]

  const integrations = [
    {
      id: 'salesforce',
      name: 'Salesforce',
      description: 'Sync contacts and activities with Salesforce CRM',
      status: 'connected',
      lastSync: '2 hours ago',
      logo: '🏢'
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      description: 'Import contacts and track engagement in HubSpot',
      status: 'disconnected',
      lastSync: null,
      logo: '🔶'
    },
    {
      id: 'pipedrive',
      name: 'Pipedrive',
      description: 'Manage your sales pipeline with Pipedrive integration',
      status: 'disconnected',
      lastSync: null,
      logo: '📊'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn Sales Navigator',
      description: 'Enhanced LinkedIn prospecting and messaging',
      status: 'connected',
      lastSync: '1 hour ago',
      logo: '💼'
    },
    {
      id: 'sendgrid',
      name: 'SendGrid',
      description: 'Reliable email delivery for your outreach campaigns',
      status: 'connected',
      lastSync: '30 minutes ago',
      logo: '📧'
    },
    {
      id: 'twilio',
      name: 'Twilio',
      description: 'Send SMS messages as part of your sequences',
      status: 'disconnected',
      lastSync: null,
      logo: '📱'
    }
  ]

  const getStatusColor = (status) => {
    return status === 'connected' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
  }

  const renderIntegrations = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          CRM Integrations
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Connect your CRM to sync contacts and track engagement automatically.
        </p>
        
        <div className="grid gap-4">
          {integrations.filter(i => ['salesforce', 'hubspot', 'pipedrive'].includes(i.id)).map((integration) => (
            <Card key={integration.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{integration.logo}</div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {integration.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {integration.description}
                    </p>
                    {integration.lastSync && (
                      <p className="text-xs text-gray-500 mt-1">
                        Last sync: {integration.lastSync}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(integration.status)}`}>
                    {integration.status === 'connected' ? (
                      <><Check className="w-3 h-3 mr-1" /> Connected</>
                    ) : (
                      <><AlertCircle className="w-3 h-3 mr-1" /> Disconnected</>
                    )}
                  </span>
                  <Button 
                    variant={integration.status === 'connected' ? 'outline' : 'default'}
                    size="sm"
                  >
                    {integration.status === 'connected' ? 'Configure' : 'Connect'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Communication Channels
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Set up your messaging channels for multichannel outreach.
        </p>
        
        <div className="grid gap-4">
          {integrations.filter(i => ['linkedin', 'sendgrid', 'twilio'].includes(i.id)).map((integration) => (
            <Card key={integration.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{integration.logo}</div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {integration.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {integration.description}
                    </p>
                    {integration.lastSync && (
                      <p className="text-xs text-gray-500 mt-1">
                        Last sync: {integration.lastSync}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(integration.status)}`}>
                    {integration.status === 'connected' ? (
                      <><Check className="w-3 h-3 mr-1" /> Connected</>
                    ) : (
                      <><AlertCircle className="w-3 h-3 mr-1" /> Disconnected</>
                    )}
                  </span>
                  <Button 
                    variant={integration.status === 'connected' ? 'outline' : 'default'}
                    size="sm"
                  >
                    {integration.status === 'connected' ? 'Configure' : 'Connect'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )

  const renderAISettings = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          OpenAI Configuration
        </h3>
        <div className="space-y-4">
          <Input
            label="API Key"
            type="password"
            placeholder="sk-..."
            help="Your OpenAI API key for message generation"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Model Selection
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500">
              <option value="gpt-4">GPT-4 (Recommended)</option>
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Personalization Level
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500">
              <option value="high">High - Maximum personalization</option>
              <option value="medium">Medium - Balanced approach</option>
              <option value="low">Low - Basic personalization</option>
            </select>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Message Templates & Prompts
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Default LinkedIn Message Prompt
            </label>
            <textarea
              className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white resize-none focus:ring-2 focus:ring-blue-500"
              placeholder="Create a personalized LinkedIn message for {{firstName}} who works as {{title}} at {{company}}..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Default Email Prompt
            </label>
            <textarea
              className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white resize-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write a compelling cold email for {{firstName}} who is {{title}} at {{company}}..."
            />
          </div>
        </div>
      </Card>
    </div>
  )

  const renderNotifications = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Email Notifications
        </h3>
        <div className="space-y-4">
          {[
            'Campaign performance reports',
            'New responses received',
            'Meeting bookings',
            'Integration sync failures',
            'Weekly analytics summary'
          ].map((notification) => (
            <div key={notification} className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white">{notification}</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600" />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          In-App Notifications
        </h3>
        <div className="space-y-4">
          {[
            'Real-time responses',
            'Campaign status changes',
            'Lead scoring updates',
            'System maintenance alerts'
          ].map((notification) => (
            <div key={notification} className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white">{notification}</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )

  const renderBilling = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Current Plan
        </h3>
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">Pro Plan</div>
            <div className="text-gray-600 dark:text-gray-400">$199/month</div>
          </div>
          <Button variant="outline">Upgrade Plan</Button>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-600 dark:text-gray-400">Contacts</div>
            <div className="font-semibold text-gray-900 dark:text-white">2,847 / 5,000</div>
          </div>
          <div>
            <div className="text-gray-600 dark:text-gray-400">AI Messages</div>
            <div className="font-semibold text-gray-900 dark:text-white">1,234 / 2,000</div>
          </div>
          <div>
            <div className="text-gray-600 dark:text-gray-400">Campaigns</div>
            <div className="font-semibold text-gray-900 dark:text-white">12 / 25</div>
          </div>
          <div>
            <div className="text-gray-600 dark:text-gray-400">Integrations</div>
            <div className="font-semibold text-gray-900 dark:text-white">Unlimited</div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Billing History
        </h3>
        <div className="space-y-3">
          {[
            { date: 'Dec 1, 2024', amount: '$199.00', status: 'Paid' },
            { date: 'Nov 1, 2024', amount: '$199.00', status: 'Paid' },
            { date: 'Oct 1, 2024', amount: '$199.00', status: 'Paid' }
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-slate-700 last:border-0">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">{invoice.date}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Pro Plan</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-900 dark:text-white">{invoice.amount}</span>
                <span className="text-green-600 dark:text-green-400">{invoice.status}</span>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'integrations':
        return renderIntegrations()
      case 'ai':
        return renderAISettings()
      case 'notifications':
        return renderNotifications()
      case 'billing':
        return renderBilling()
      default:
        return renderIntegrations()
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your account settings, integrations, and preferences.
        </p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Navigation */}
        <div className="w-64 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {tab.name}
              </button>
            )
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default Settings