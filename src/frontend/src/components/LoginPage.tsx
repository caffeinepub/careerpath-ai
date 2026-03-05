import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Fingerprint, LogIn, Sparkles, User, UserPlus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { t } from "../utils/translations";
import { LanguageToggle } from "./LanguageToggle";

interface LoginPageProps {
  onComplete: (userName?: string) => void;
}

// Floating particle type
interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
}

function FloatingParticles() {
  const particles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 2,
    speed: Math.random() * 8 + 4,
    opacity: Math.random() * 0.4 + 0.1,
    color: i % 3 === 0 ? "cyan" : i % 3 === 1 ? "teal" : "indigo",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background:
              p.color === "cyan"
                ? "oklch(0.78 0.12 195 / 0.6)"
                : p.color === "teal"
                  ? "oklch(0.65 0.15 175 / 0.5)"
                  : "oklch(0.55 0.18 270 / 0.5)",
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.speed,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Geometric shapes */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border border-cyan-400/10"
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full border border-indigo-400/10"
        animate={{ rotate: -360 }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-teal-400/5"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

export function LoginPage({ onComplete }: LoginPageProps) {
  const { lang } = useLanguage();
  const { login, isLoggingIn, isLoginSuccess, identity } =
    useInternetIdentity();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authComplete, setAuthComplete] = useState(false);

  // When Internet Identity login succeeds
  const handleIILogin = useCallback(() => {
    login();
  }, [login]);

  // Watch for login success
  const prevLoginSuccess = useRef(false);
  useEffect(() => {
    if (isLoginSuccess && !prevLoginSuccess.current) {
      prevLoginSuccess.current = true;
      setAuthComplete(true);
      const principal = identity?.getPrincipal().toString();
      const displayName = principal
        ? `User (${principal.slice(0, 8)}...)`
        : "User";
      onComplete(displayName);
    }
  }, [isLoginSuccess, identity, onComplete]);

  const handleGuestContinue = useCallback(() => {
    onComplete(undefined);
  }, [onComplete]);

  const handleLoginSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!email || !password) return;
      // For guest flow with email, just continue as guest with email as name
      onComplete(email.split("@")[0]);
    },
    [email, password, onComplete],
  );

  const handleRegisterSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!name || !email || !password) return;
      onComplete(name);
    },
    [name, email, password, onComplete],
  );

  return (
    <div className="min-h-screen flex overflow-hidden login-bg relative">
      {/* Animated background */}
      <FloatingParticles />

      {/* Mesh gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-1/2 h-1/2 rounded-full blur-3xl opacity-20"
          style={{ background: "oklch(0.42 0.18 255)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-full blur-3xl opacity-15"
          style={{ background: "oklch(0.48 0.22 195)" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-1/3 h-1/3 rounded-full blur-3xl opacity-10"
          style={{ background: "oklch(0.60 0.25 160)" }}
        />
      </div>

      {/* Language toggle top-right */}
      <div className="absolute top-5 right-5 z-30">
        <LanguageToggle />
      </div>

      {/* ── Left Panel ── */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative p-12 z-10">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-teal-500 shadow-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white">
            {t("app.name", lang)}
          </span>
        </div>

        {/* Hero text */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h1
              className="font-display text-5xl xl:text-6xl font-bold text-white leading-tight mb-3"
              style={{
                fontFamily:
                  "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif",
              }}
            >
              {t("login.greeting", lang)}
            </h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-sm">
              {t("login.subtitle", lang)}
            </p>
          </motion.div>

          <motion.div
            className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <p
              className="text-white/80 text-base italic leading-relaxed"
              style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
            >
              {t("login.quote", lang)}
            </p>
            <p className="text-white/40 text-xs mt-3">— Eleanor Roosevelt</p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {[
              {
                value: "50+",
                label: lang === "ta" ? "வாழ்க்கை வழிகள்" : "Career Paths",
              },
              { value: "2 min", label: lang === "ta" ? "நேரம்" : "Quick Test" },
              { value: "95%", label: lang === "ta" ? "துல்லியம்" : "Accuracy" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-3 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="font-display text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div
                  className="text-white/50 text-xs mt-1"
                  style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom note */}
        <p className="text-white/30 text-xs">
          © {new Date().getFullYear()} CareerPath AI
        </p>
      </div>

      {/* ── Right Panel — Auth Form ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 z-10 relative">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-teal-500">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              {t("app.name", lang)}
            </span>
          </div>

          {/* Card */}
          <div className="rounded-3xl border border-white/10 bg-white/8 backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="p-8">
              {/* Card header */}
              <div className="mb-7">
                <h2
                  className="font-display text-2xl font-bold text-white mb-1"
                  style={{
                    fontFamily:
                      "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif",
                  }}
                >
                  {t("login.greeting", lang)}
                </h2>
                <p
                  className="text-white/60 text-sm"
                  style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
                >
                  {t("login.subtitle", lang)}
                </p>
              </div>

              {/* Internet Identity login */}
              <div className="mb-6">
                <Button
                  type="button"
                  onClick={handleIILogin}
                  disabled={isLoggingIn || authComplete}
                  data-ocid="login.submit_button"
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white border-0 font-semibold text-sm shadow-lg transition-all duration-300 hover:shadow-cyan-500/25 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                >
                  <Fingerprint className="w-4 h-4 mr-2" />
                  {isLoggingIn
                    ? t("login.logging_in", lang)
                    : t("login.connect_ii", lang)}
                </Button>
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center">
                  <span
                    className="bg-transparent px-3 text-white/30 text-xs"
                    style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
                  >
                    {t("login.or", lang)}
                  </span>
                </div>
              </div>

              {/* Email/Password tabs */}
              <Tabs defaultValue="login" onValueChange={(_v) => {}}>
                <TabsList className="grid grid-cols-2 w-full mb-5 bg-white/5 border border-white/10 rounded-xl p-1">
                  <TabsTrigger
                    value="login"
                    data-ocid="login.tab"
                    className="rounded-lg text-white/60 data-[state=active]:bg-white/10 data-[state=active]:text-white text-xs font-medium transition-all"
                  >
                    <LogIn className="w-3.5 h-3.5 mr-1.5" />
                    {t("login.title", lang)}
                  </TabsTrigger>
                  <TabsTrigger
                    value="register"
                    data-ocid="register.tab"
                    className="rounded-lg text-white/60 data-[state=active]:bg-white/10 data-[state=active]:text-white text-xs font-medium transition-all"
                  >
                    <UserPlus className="w-3.5 h-3.5 mr-1.5" />
                    {t("login.register", lang)}
                  </TabsTrigger>
                </TabsList>

                <AnimatePresence mode="wait">
                  {/* Login tab */}
                  <TabsContent value="login" key="login-tab">
                    <motion.form
                      onSubmit={handleLoginSubmit}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="login-email"
                          className="text-white/70 text-xs font-medium"
                          style={{
                            fontFamily: "'Noto Sans Tamil', sans-serif",
                          }}
                        >
                          {t("login.email", lang)}
                        </Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder={t("login.email_placeholder", lang)}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          data-ocid="login.email_input"
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/25 focus:border-cyan-400/50 focus:ring-cyan-400/20 rounded-xl h-11 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="login-password"
                          className="text-white/70 text-xs font-medium"
                          style={{
                            fontFamily: "'Noto Sans Tamil', sans-serif",
                          }}
                        >
                          {t("login.password", lang)}
                        </Label>
                        <Input
                          id="login-password"
                          type="password"
                          placeholder={t("login.password_placeholder", lang)}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          data-ocid="login.password_input"
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/25 focus:border-cyan-400/50 focus:ring-cyan-400/20 rounded-xl h-11 text-sm"
                        />
                      </div>
                      <Button
                        type="submit"
                        data-ocid="login.submit_button"
                        className="w-full h-11 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 font-medium text-sm transition-all duration-200"
                      >
                        <User className="w-4 h-4 mr-2" />
                        {t("login.submit", lang)}
                      </Button>
                    </motion.form>
                  </TabsContent>

                  {/* Register tab */}
                  <TabsContent value="register" key="register-tab">
                    <motion.form
                      onSubmit={handleRegisterSubmit}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="reg-name"
                          className="text-white/70 text-xs font-medium"
                          style={{
                            fontFamily: "'Noto Sans Tamil', sans-serif",
                          }}
                        >
                          {t("login.name", lang)}
                        </Label>
                        <Input
                          id="reg-name"
                          type="text"
                          placeholder={t("login.name_placeholder", lang)}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          data-ocid="register.name_input"
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/25 focus:border-cyan-400/50 focus:ring-cyan-400/20 rounded-xl h-11 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="reg-email"
                          className="text-white/70 text-xs font-medium"
                          style={{
                            fontFamily: "'Noto Sans Tamil', sans-serif",
                          }}
                        >
                          {t("login.email", lang)}
                        </Label>
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder={t("login.email_placeholder", lang)}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          data-ocid="register.email_input"
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/25 focus:border-cyan-400/50 focus:ring-cyan-400/20 rounded-xl h-11 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="reg-password"
                          className="text-white/70 text-xs font-medium"
                          style={{
                            fontFamily: "'Noto Sans Tamil', sans-serif",
                          }}
                        >
                          {t("login.password", lang)}
                        </Label>
                        <Input
                          id="reg-password"
                          type="password"
                          placeholder={t("login.password_placeholder", lang)}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          data-ocid="register.password_input"
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/25 focus:border-cyan-400/50 focus:ring-cyan-400/20 rounded-xl h-11 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="reg-confirm"
                          className="text-white/70 text-xs font-medium"
                          style={{
                            fontFamily: "'Noto Sans Tamil', sans-serif",
                          }}
                        >
                          {t("login.confirm_password", lang)}
                        </Label>
                        <Input
                          id="reg-confirm"
                          type="password"
                          placeholder={t("login.confirm_placeholder", lang)}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/25 focus:border-cyan-400/50 focus:ring-cyan-400/20 rounded-xl h-11 text-sm"
                        />
                      </div>
                      <Button
                        type="submit"
                        data-ocid="register.submit_button"
                        className="w-full h-11 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 font-medium text-sm transition-all duration-200 mt-1"
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        {t("login.register_submit", lang)}
                      </Button>
                    </motion.form>
                  </TabsContent>
                </AnimatePresence>
              </Tabs>
            </div>

            {/* Guest button at bottom */}
            <div className="px-8 pb-8">
              <div className="pt-5 border-t border-white/10">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleGuestContinue}
                  data-ocid="login.guest_button"
                  className="w-full h-10 rounded-xl text-white/50 hover:text-white/80 hover:bg-white/5 text-xs font-medium transition-all"
                >
                  <span style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}>
                    {t("login.continue_guest", lang)}
                  </span>
                  <span className="ml-1.5 opacity-60">→</span>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
