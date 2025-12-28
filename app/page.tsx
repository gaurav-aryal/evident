import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, CheckCircle, Upload, FileText, DollarSign, Clock, Zap, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900">
      {/* Header */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-600">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">EVIDENT</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Sign in
              </Link>
              <Button asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <Badge className="mb-4" variant="outline">
            SOC 2 Compliance Made Simple
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Get SOC 2 Certified Without the Complexity
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8">
            EVIDENT helps startups and growing companies achieve SOC 2 compliance faster and more affordably.
            No expensive consultants. No complex integrations. Just clear, actionable compliance management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8 h-12">
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 h-12">
              <Link href="#pricing">View Pricing</Link>
            </Button>
          </div>
          <p className="text-sm text-neutral-500 mt-4">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-neutral-100 dark:bg-neutral-900 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-12">
            Traditional SOC 2 Compliance is Broken
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">$50k+</div>
              <div className="text-neutral-600 dark:text-neutral-400">
                Average cost with consultants
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">6-12 months</div>
              <div className="text-neutral-600 dark:text-neutral-400">
                Time to certification
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">Complex</div>
              <div className="text-neutral-600 dark:text-neutral-400">
                Overwhelming tools & processes
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything You Need to Get Compliant
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CheckCircle className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>SOC 2 Control Checklist</CardTitle>
              <CardDescription>
                Pre-built list of all SOC 2 Trust Service Criteria controls, categorized and ready to track
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Upload className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Evidence Management</CardTitle>
              <CardDescription>
                Upload, organize, and version your compliance evidence with ease
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <FileText className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Policy Templates</CardTitle>
              <CardDescription>
                Download pre-written SOC 2 policy templates customized for your organization
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Real-time Dashboard</CardTitle>
              <CardDescription>
                Track your compliance progress with clear metrics and visual indicators
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Auditor Collaboration</CardTitle>
              <CardDescription>
                Share evidence packages with auditors through secure exports
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Clock className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Fast Setup</CardTitle>
              <CardDescription>
                Get started in minutes, not months. No complex integrations required
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400">
            One plan. All features. No hidden fees.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="border-2 border-blue-600">
            <CardHeader className="text-center pb-8">
              <div className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-4">
                Best Value
              </div>
              <CardTitle className="text-3xl">Professional</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-bold">$149</span>
                <span className="text-neutral-600 dark:text-neutral-400">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  'Complete SOC 2 Type I framework',
                  'Unlimited evidence uploads',
                  'Policy templates library',
                  'Real-time compliance dashboard',
                  'Auditor export packages',
                  'Team collaboration',
                  'Email support',
                  '14-day free trial',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-neutral-700 dark:text-neutral-300">{feature}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="w-full mt-6" asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
              <p className="text-center text-sm text-neutral-500 mt-4">
                No credit card required
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-neutral-600 dark:text-neutral-400">
            Compare to competitors charging $2,000+/month 💸
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get SOC 2 Certified?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join startups who are achieving compliance faster and more affordably with EVIDENT
          </p>
          <Button size="lg" variant="secondary" asChild className="text-lg px-8 h-12">
            <Link href="/signup">Start Your Free Trial</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold">EVIDENT</span>
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              © 2025 EVIDENT. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
