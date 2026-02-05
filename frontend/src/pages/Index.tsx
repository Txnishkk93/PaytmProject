import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { 
  Wallet, 
  ArrowRight, 
  Shield, 
  Zap, 
  Clock, 
  Send,
  CheckCircle2 
} from 'lucide-react';

export default function Index() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Transfers',
      description: 'Send money in seconds to anyone on the platform.',
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Your transactions are protected with industry-standard security.',
    },
    {
      icon: Clock,
      title: 'Real-time Tracking',
      description: 'Monitor your balance and transaction history instantly.',
    },
  ];

  const stats = [
    { value: '₹1,000', label: 'Free starting balance' },
    { value: '0%', label: 'Transfer fees' },
    { value: '24/7', label: 'Available anytime' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-foreground flex items-center justify-center">
              <Wallet className="h-4 w-4 text-background" />
            </div>
            <span className="font-semibold text-lg">PayFlow</span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/signin">
              <Button variant="ghost" className="hidden sm:flex">
                Sign in
              </Button>
            </Link>
            <Link to="/signup">
              <Button>
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground/40" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground" />
              </span>
              <span className="text-sm font-medium">Simple • Secure • Fast</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              Money transfers,{' '}
              <span className="relative">
                reimagined
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-foreground/20"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 10C50 2 150 2 198 10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Send money instantly to anyone. Track your transactions with ease. 
              Your finances, beautifully organized.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="w-full sm:w-auto text-base px-8 h-14 shadow-card hover:shadow-elevated transition-shadow">
                  Start for free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/signin">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 h-14">
                  Sign in
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Card */}
      <section className="py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="relative rounded-3xl gradient-hero overflow-hidden p-8 sm:p-12 animate-slide-up">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 space-y-4 text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                  Your wallet, simplified
                </h2>
                <p className="text-primary-foreground/70 max-w-md">
                  View your balance, send money, and track all your transactions in one beautiful interface.
                </p>
              </div>
              
              {/* Mini Dashboard Preview */}
              <div className="w-full lg:w-auto">
                <div className="bg-background/10 backdrop-blur-lg rounded-2xl p-6 border border-primary-foreground/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-primary-foreground/60">Balance</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary-foreground/20 text-primary-foreground/80">
                      Active
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-primary-foreground">₹1,000.00</p>
                  <div className="flex gap-2">
                    <div className="flex-1 h-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
                      <Send className="h-4 w-4 text-primary-foreground/80" />
                    </div>
                    <div className="flex-1 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-primary-foreground/60" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container max-w-5xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Why choose PayFlow?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Built for speed, designed for simplicity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">How it works</h2>
            <p className="text-muted-foreground">Get started in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create Account', desc: 'Sign up in seconds and get ₹1,000 free' },
              { step: '02', title: 'Add Recipients', desc: 'Enter user ID to send money' },
              { step: '03', title: 'Transfer Money', desc: 'Send instantly with zero fees' },
            ].map((item, index) => (
              <div key={item.step} className="text-center space-y-3">
                <div className="inline-flex h-12 w-12 rounded-full bg-foreground items-center justify-center">
                  <span className="text-background font-bold">{item.step}</span>
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold">Ready to get started?</h2>
          <p className="text-muted-foreground">
            Join thousands of users who trust PayFlow for their daily transactions.
          </p>
          <Link to="/signup">
            <Button size="lg" className="text-base px-8 h-14 shadow-card hover:shadow-elevated transition-shadow">
              Create free account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="container max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-foreground flex items-center justify-center">
              <Wallet className="h-3.5 w-3.5 text-background" />
            </div>
            <span className="font-semibold">PayFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 PayFlow. Made with precision.
          </p>
        </div>
      </footer>
    </div>
  );
}
