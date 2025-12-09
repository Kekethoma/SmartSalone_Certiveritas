import Link from "next/link"
import { Shield, GraduationCap, Building2, CheckCircle2, Lock, Sparkles, TrendingUp, Users, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative h-10 w-10">
              <img src="/logo.jpg" alt="SmartSalone Logo" className="object-contain w-full h-full rounded-md" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              SmartSalone Certiveritas
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
            <Link href="#roles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Get Started
            </Link>
            <Link href="auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="auth/register">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">Register</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section with animated gradient */}
      <section className="relative container mx-auto px-4 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 -z-10"></div>
        <div className="max-w-4xl mx-auto text-center space-y-6 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-primary/20 bg-card/80 backdrop-blur-sm text-sm shadow-lg">
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            <span className="font-medium">Blockchain-Verified Credentials</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
            Verify Credentials,
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              {" "}
              Connect Talent
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            The future of credential verification and job matching. Secure, transparent, and powered by blockchain
            technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg shadow-primary/25"
            >
              <Link href="#roles">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-2 bg-transparent">
              <Link href="#how-it-works">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-4xl font-bold text-primary">
                <TrendingUp className="h-8 w-8" />
                10K+
              </div>
              <p className="text-sm text-muted-foreground">Certificates Verified</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-4xl font-bold text-secondary">
                <Users className="h-8 w-8" />
                500+
              </div>
              <p className="text-sm text-muted-foreground">Universities & Employers</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-4xl font-bold text-primary">
                <Globe className="h-8 w-8" />
                50+
              </div>
              <p className="text-sm text-muted-foreground">Countries Supported</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with cards */}
      <section id="features" className="container mx-auto px-4 py-20 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold">Why Choose SmartSalone?</h2>
            <p className="text-lg text-muted-foreground">Trusted by universities, graduates, and employers worldwide</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/10">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Lock className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Blockchain Security</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Every certificate is cryptographically secured and immutably stored on the blockchain, ensuring
                  authenticity and preventing fraud.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-secondary/50 transition-all hover:shadow-xl hover:shadow-secondary/10">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-7 w-7 text-secondary" />
                </div>
                <CardTitle className="text-xl">Instant Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Verify credentials in seconds, not days. Employers can instantly validate candidate qualifications
                  with a simple scan.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/10">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Smart Job Matching</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  AI-powered matching connects graduates with relevant opportunities based on verified skills and
                  qualifications.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">How It Works</h2>
            <p className="text-lg text-muted-foreground">Simple, secure, and seamless</p>
          </div>
          <div className="space-y-12 relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary hidden md:block"></div>

            <div className="flex gap-6 relative">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground flex items-center justify-center font-bold shadow-lg z-10">
                1
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-2xl font-semibold mb-3">Universities Issue Certificates</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Educational institutions upload and digitally sign certificates, which are recorded on the blockchain
                  with a unique hash.
                </p>
              </div>
            </div>
            <div className="flex gap-6 relative">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg z-10">
                2
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-2xl font-semibold mb-3">Graduates Access Credentials</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Students can view, download, and share their verified credentials with potential employers instantly.
                </p>
              </div>
            </div>
            <div className="flex gap-6 relative">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground flex items-center justify-center font-bold shadow-lg z-10">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-3">Employers Verify & Hire</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Companies can instantly verify candidate credentials and post job opportunities targeted to qualified
                  graduates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection with enhanced cards */}
      <section id="roles" className="container mx-auto px-4 py-20 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold">Choose Your Role</h2>
            <p className="text-lg text-muted-foreground">Select how you want to use SmartSalone</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="group hover:shadow-2xl hover:shadow-primary/20 transition-all hover:-translate-y-2 border-2 hover:border-primary/50">
              <CardHeader className="text-center">
                <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <GraduationCap className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">University</CardTitle>
                <CardDescription className="text-base">Issue and manage certificates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Upload and certify documents</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Blockchain-verified credentials</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Manage student records</span>
                  </li>
                </ul>
                <Button
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg"
                  asChild
                >
                  <Link href="auth/register">Get Started</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:shadow-secondary/20 transition-all hover:-translate-y-2 border-2 border-primary/30 hover:border-secondary/50">
              <CardHeader className="text-center">
                <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shield className="h-10 w-10 text-secondary" />
                </div>
                <CardTitle className="text-2xl mb-2">Graduate</CardTitle>
                <CardDescription className="text-base">Access credentials and find jobs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">View verified certificates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Share credentials instantly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Find matching job opportunities</span>
                  </li>
                </ul>
                <Button
                  className="w-full bg-gradient-to-r from-secondary to-primary hover:opacity-90 shadow-lg"
                  asChild
                >
                  <Link href="auth/register">Get Started</Link>

                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:shadow-primary/20 transition-all hover:-translate-y-2 border-2 hover:border-primary/50">
              <CardHeader className="text-center">
                <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Building2 className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">Employer</CardTitle>
                <CardDescription className="text-base">Verify candidates and post jobs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Instant credential verification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Post job opportunities</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">Access qualified talent pool</span>
                  </li>
                </ul>
                <Button
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg"
                  asChild
                >
                  <Link href="auth/register">Get Started</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gradient-to-br from-card/80 to-muted/30 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10">
                <img src="/logo.jpg" alt="SmartSalone Logo" className="object-contain w-full h-full rounded-md" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                SmartSalone Certiveritas
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © 2025 SmartSalone. Secure credential verification powered by blockchain.
              Together we can stop Academic Fraud ("DOMINION")
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
