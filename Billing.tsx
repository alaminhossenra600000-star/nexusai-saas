import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  Download,
  CheckCircle,
  AlertCircle,
  Calendar,
  DollarSign,
  Zap,
  Users,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Clock,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';

const invoices = [
  { id: 'INV-2026-001', date: '2026-02-01', amount: 99.00, status: 'paid', plan: 'Pro Plan' },
  { id: 'INV-2026-002', date: '2026-01-01', amount: 99.00, status: 'paid', plan: 'Pro Plan' },
  { id: 'INV-2025-012', date: '2025-12-01', amount: 99.00, status: 'paid', plan: 'Pro Plan' },
  { id: 'INV-2025-011', date: '2025-11-01', amount: 99.00, status: 'paid', plan: 'Pro Plan' },
  { id: 'INV-2025-010', date: '2025-10-01', amount: 49.00, status: 'paid', plan: 'Starter Plan' },
];

const usageStats = {
  apiCalls: { used: 45000, limit: 100000, percentage: 45 },
  storage: { used: 2.4, limit: 10, percentage: 24 },
  teamMembers: { used: 5, limit: 10, percentage: 50 },
  reports: { used: 12, limit: 50, percentage: 24 },
};

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    description: 'Perfect for small teams getting started',
    features: [
      'Up to 3 team members',
      '10,000 API calls/month',
      '5 GB storage',
      'Basic analytics',
      'Email support',
    ],
    notIncluded: [
      'AI-powered insights',
      'Custom reports',
      'Priority support',
      'API access',
    ],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    description: 'For growing businesses with advanced needs',
    features: [
      'Up to 10 team members',
      '100,000 API calls/month',
      '50 GB storage',
      'Advanced analytics',
      'AI-powered insights',
      'Custom reports',
      'Priority support',
      'API access',
    ],
    notIncluded: [],
    popular: true,
    current: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    description: 'For large organizations with custom requirements',
    features: [
      'Unlimited team members',
      'Unlimited API calls',
      '500 GB storage',
      'Enterprise analytics',
      'AI-powered insights',
      'Custom reports',
      'Dedicated support',
      'API access',
      'Custom integrations',
      'SLA guarantee',
    ],
    notIncluded: [],
    popular: false,
  },
];

export default function Billing() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Billing</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your subscription and billing information.</p>
      </div>

      {/* Current Plan Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">Pro Plan</h3>
                <Badge className="bg-white/20 text-white">Current Plan</Badge>
              </div>
              <p className="text-violet-100 text-sm mt-1">$99/month • Renews on March 1, 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary">Change Plan</Button>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
              Cancel Subscription
            </Button>
          </div>
        </div>
      </motion.div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="plans">Plans</TabsTrigger>
          <TabsTrigger value="payment">Payment Method</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Usage Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Usage This Month</CardTitle>
                <CardDescription>Your current plan usage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-violet-600" />
                      API Calls
                    </span>
                    <span className="text-slate-500">{usageStats.apiCalls.used.toLocaleString()} / {usageStats.apiCalls.limit.toLocaleString()}</span>
                  </div>
                  <Progress value={usageStats.apiCalls.percentage} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      Storage
                    </span>
                    <span className="text-slate-500">{usageStats.storage.used} GB / {usageStats.storage.limit} GB</span>
                  </div>
                  <Progress value={usageStats.storage.percentage} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-emerald-600" />
                      Team Members
                    </span>
                    <span className="text-slate-500">{usageStats.teamMembers.used} / {usageStats.teamMembers.limit}</span>
                  </div>
                  <Progress value={usageStats.teamMembers.percentage} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      Reports Generated
                    </span>
                    <span className="text-slate-500">{usageStats.reports.used} / {usageStats.reports.limit}</span>
                  </div>
                  <Progress value={usageStats.reports.percentage} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Summary</CardTitle>
                <CardDescription>Your next payment details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-violet-600" />
                    </div>
                    <div>
                      <p className="font-medium">Next Payment</p>
                      <p className="text-sm text-slate-500">March 1, 2026</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold">$99.00</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium">Payment Method</p>
                      <p className="text-sm text-slate-500">Visa ending in 4242</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Change</Button>
                </div>
                <div className="flex items-center gap-2 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <p className="text-sm text-amber-800 dark:text-amber-300">
                    Your subscription renews automatically. Cancel anytime.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice History</CardTitle>
              <CardDescription>Download and view your past invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-violet-600" />
                      </div>
                      <div>
                        <p className="font-medium">{invoice.id}</p>
                        <p className="text-sm text-slate-500">{invoice.plan} • {invoice.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className="text-emerald-600 gap-1">
                        <CheckCircle className="w-3 h-3" />
                        {invoice.status}
                      </Badge>
                      <span className="font-medium">${invoice.amount.toFixed(2)}</span>
                      <Button variant="ghost" size="icon">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plans" className="space-y-6">
          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'font-medium' : 'text-slate-500'}`}>Monthly</span>
            <Switch
              checked={billingCycle === 'yearly'}
              onCheckedChange={(checked) => setBillingCycle(checked ? 'yearly' : 'monthly')}
            />
            <span className={`text-sm ${billingCycle === 'yearly' ? 'font-medium' : 'text-slate-500'}`}>
              Yearly
              <Badge variant="secondary" className="ml-2 text-emerald-600">Save 20%</Badge>
            </span>
          </div>

          {/* Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`relative h-full ${plan.popular ? 'border-violet-500 shadow-lg' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-violet-600">Most Popular</Badge>
                    </div>
                  )}
                  {plan.current && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-emerald-600">Current Plan</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <span className="text-4xl font-bold">${billingCycle === 'yearly' ? Math.round(plan.price * 0.8) : plan.price}</span>
                      <span className="text-slate-500">/month</span>
                      {billingCycle === 'yearly' && (
                        <p className="text-sm text-emerald-600 mt-1">${Math.round(plan.price * 0.8 * 12)}/year billed annually</p>
                      )}
                    </div>
                    <div className="space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                      {plan.notIncluded.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-slate-400">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span className="text-sm line-through">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      className={`w-full ${plan.current ? 'bg-slate-100 text-slate-900 hover:bg-slate-200' : 'bg-violet-600 hover:bg-violet-700'}`}
                      disabled={plan.current}
                    >
                      {plan.current ? 'Current Plan' : 'Upgrade'}
                      {!plan.current && <ArrowRight className="w-4 h-4 ml-2" />}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="payment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Manage your payment methods</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border-2 border-violet-500 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">VISA</span>
                    </div>
                    <div>
                      <p className="font-medium">Visa ending in 4242</p>
                      <p className="text-sm text-slate-500">Expires 12/27</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge>Default</Badge>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                </div>
                <Button variant="outline" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  Add Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
