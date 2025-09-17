import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Mail, 
  MessageCircle, 
  Phone, 
  Target,
  Calendar,
  Filter
} from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d')

  const overallStats = [
    {
      name: 'Total Outreach',
      value: '12,847',
      change: '+18.3%',
      trend: 'up',
      icon: Mail
    },
    {
      name: 'Response Rate',
      value: '23.4%',
      change: '+5.2%',
      trend: 'up',
      icon: MessageCircle
    },
    {
      name: 'Meeting Booked',
      value: '89',
      change: '+12.4%',
      trend: 'up',
      icon: Calendar
    },
    {
      name: 'Conversion Rate',
      value: '4.7%',
      change: '-1.2%',
      trend: 'down',
      icon: Target
    }
  ]

  const channelPerformance = [
    {
      channel: 'LinkedIn Messages',
      sent: 4521,
      opened: 3240,
      replied: 892,
      responseRate: 19.7,
      icon: MessageCircle,
      color: 'bg-blue-500'
    },
    {
      channel: 'Email',
      sent: 6834,
      opened: 4102,
      replied: 1456,
      responseRate: 21.3,
      icon: Mail,
      color: 'bg-green-500'
    },
    {
      channel: 'SMS',
      sent: 1492,
      opened: 1289,
      replied: 387,
      responseRate: 25.9,
      icon: Phone,
      color: 'bg-purple-500'
    }
  ]

  const campaignPerformance = [
    {
      name: 'Q4 Enterprise Outreach',
      contacts: 2847,
      sent: 8541,
      responses: 1892,
      meetings: 47,
      responseRate: 22.1,
      status: 'active'
    },
    {
      name: 'SaaS Startup Sequence',
      contacts: 1205,
      sent: 3615,
      responses: 723,
      meetings: 18,
      responseRate: 20.0,
      status: 'active'
    },
    {
      name: 'Healthcare Industry Push',
      contacts: 896,
      sent: 2688,
      responses: 628,
      meetings: 24,
      responseRate: 23.4,
      status: 'completed'
    }
  ]

  const timeRanges = [
    { value: '7d', label: '7 days' },
    { value: '30d', label: '30 days' },
    { value: '90d', label: '90 days' },
    { value: '1y', label: '1 year' }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track performance across all your outreach campaigns and channels.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Overall Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {overallStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-700">
                  <Icon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Channel Performance */}
      <Card className="p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Channel Performance
        </h3>
        
        <div className="space-y-6">
          {channelPerformance.map((channel) => {
            const Icon = channel.icon
            const openRate = ((channel.opened / channel.sent) * 100).toFixed(1)
            
            return (
              <div key={channel.channel} className="flex items-center justify-between">
                <div className="flex items-center flex-1">
                  <div className={`w-10 h-10 ${channel.color} rounded-lg flex items-center justify-center mr-4`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                      {channel.channel}
                    </h4>
                    <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Sent: {channel.sent.toLocaleString()}</span>
                      <span>Opened: {channel.opened.toLocaleString()} ({openRate}%)</span>
                      <span>Replied: {channel.replied.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {channel.responseRate}%
                  </div>
                  <div className="text-sm text-gray-500">response rate</div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Campaign Performance */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Campaign Performance
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-slate-700">
                <th className="text-left pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Campaign
                </th>
                <th className="text-left pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Contacts
                </th>
                <th className="text-left pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Messages Sent
                </th>
                <th className="text-left pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Responses
                </th>
                <th className="text-left pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Meetings
                </th>
                <th className="text-left pb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Response Rate
                </th>
              </tr>
            </thead>
            <tbody className="space-y-4">
              {campaignPerformance.map((campaign, index) => (
                <tr key={campaign.name} className="border-b border-gray-100 dark:border-slate-700 last:border-0">
                  <td className="py-4">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {campaign.name}
                      </div>
                      <div className={`inline-flex px-2 py-1 text-xs rounded-full mt-1 ${
                        campaign.status === 'active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        {campaign.status}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-gray-900 dark:text-white">
                    {campaign.contacts.toLocaleString()}
                  </td>
                  <td className="py-4 text-gray-900 dark:text-white">
                    {campaign.sent.toLocaleString()}
                  </td>
                  <td className="py-4 text-gray-900 dark:text-white">
                    {campaign.responses.toLocaleString()}
                  </td>
                  <td className="py-4 text-gray-900 dark:text-white">
                    {campaign.meetings}
                  </td>
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        {campaign.responseRate}%
                      </div>
                      <div className="ml-2 w-16 h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${campaign.responseRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default Analytics