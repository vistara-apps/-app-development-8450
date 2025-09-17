import React from 'react'
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Target,
  ArrowRight,
  PlayCircle,
  PauseCircle,
  CheckCircle
} from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const Dashboard = () => {
  const stats = [
    {
      name: 'Active Campaigns',
      value: '12',
      change: '+2 this week',
      icon: Target,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      name: 'Total Contacts',
      value: '2,847',
      change: '+142 this month',
      icon: Users,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      name: 'Response Rate',
      value: '23.4%',
      change: '+5.2% vs last month',
      icon: MessageSquare,
      color: 'text-purple-600 dark:text-purple-400'
    },
    {
      name: 'Qualified Leads',
      value: '89',
      change: '+12 this week',
      icon: TrendingUp,
      color: 'text-orange-600 dark:text-orange-400'
    }
  ]

  const recentCampaigns = [
    {
      id: 1,
      name: 'Q4 Enterprise Outreach',
      status: 'active',
      contacts: 324,
      responses: 42,
      lastActivity: '2 hours ago'
    },
    {
      id: 2,
      name: 'SaaS Startup Sequence',
      status: 'paused',
      contacts: 156,
      responses: 18,
      lastActivity: '1 day ago'
    },
    {
      id: 3,
      name: 'Healthcare Industry Push',
      status: 'completed',
      contacts: 89,
      responses: 23,
      lastActivity: '3 days ago'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <PlayCircle className="w-4 h-4 text-green-500" />
      case 'paused':
        return <PauseCircle className="w-4 h-4 text-yellow-500" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's what's happening with your outreach campaigns today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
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
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-50 dark:bg-slate-700 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Campaigns & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Campaigns */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Campaigns
            </h3>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <div className="space-y-4">
            {recentCampaigns.map((campaign) => (
              <div 
                key={campaign.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusIcon(campaign.status)}
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {campaign.name}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {campaign.contacts} contacts • {campaign.responses} responses
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    Last activity: {campaign.lastActivity}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Quick Actions
          </h3>
          
          <div className="space-y-4">
            <Button className="w-full justify-start" size="lg">
              <PlayCircle className="w-5 h-5 mr-3" />
              Create New Campaign
            </Button>
            
            <Button variant="outline" className="w-full justify-start" size="lg">
              <Users className="w-5 h-5 mr-3" />
              Import Contacts
            </Button>
            
            <Button variant="outline" className="w-full justify-start" size="lg">
              <MessageSquare className="w-5 h-5 mr-3" />
              Generate AI Messages
            </Button>
            
            <Button variant="outline" className="w-full justify-start" size="lg">
              <Target className="w-5 h-5 mr-3" />
              Review Lead Scores
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard