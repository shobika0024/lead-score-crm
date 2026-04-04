import { useState } from "react";
import { User, Lock, Bell, Palette, Camera, Shield, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function SettingsPanel() {
  const { toast } = useToast();
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [leadAlerts, setLeadAlerts] = useState(true);
  const [streakReminders, setStreakReminders] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `Your ${section} preferences have been successfully updated.`,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-muted/50 p-1 h-auto flex flex-wrap gap-1">
          <TabsTrigger value="profile" className="flex items-center gap-2 data-[state=active]:shadow-md">
            <User className="w-4 h-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2 data-[state=active]:shadow-md">
            <Lock className="w-4 h-4" /> Security
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2 data-[state=active]:shadow-md">
            <Bell className="w-4 h-4" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2 data-[state=active]:shadow-md">
            <Palette className="w-4 h-4" /> Appearance
          </TabsTrigger>
        </TabsList>

        {/* ── Profile Tab ── */}
        <TabsContent value="profile">
          <Card className="glass-strong border-border/60 shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Profile Information
              </CardTitle>
              <CardDescription>Update your account details and public profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-glow-accent select-none">
                    JD
                  </div>
                  <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">Profile Photo</p>
                  <p className="text-xs text-muted-foreground">JPG, PNG or GIF · Max 2 MB</p>
                  <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
                </div>
              </div>

              <Separator className="bg-border/50" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" defaultValue="Sales Representative" disabled className="opacity-60" />
                  <p className="text-xs text-muted-foreground">Role is managed by your administrator.</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-border/50 pt-6">
              <Button
                onClick={() => handleSave("profile")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated"
              >
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* ── Security Tab ── */}
        <TabsContent value="security">
          <div className="space-y-4">
            <Card className="glass-strong border-border/60 shadow-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  Password & Security
                </CardTitle>
                <CardDescription>Update your password and secure your account.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" placeholder="••••••••" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" placeholder="••••••••" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" placeholder="••••••••" />
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/50 pt-6">
                <Button
                  onClick={() => handleSave("security")}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated"
                >
                  Update Password
                </Button>
              </CardFooter>
            </Card>

            <Card className="glass-strong border-border/60 shadow-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Two-Factor Authentication
                </CardTitle>
                <CardDescription>Add an extra layer of security to your account.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">Authenticator App</p>
                    <p className="text-sm text-muted-foreground">Use an app like Google Authenticator or Authy.</p>
                  </div>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    Enable 2FA
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ── Notifications Tab ── */}
        <TabsContent value="notifications">
          <Card className="glass-strong border-border/60 shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Choose what updates you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-0 divide-y divide-border/50">
              {[
                {
                  id: "emailNotifs",
                  label: "Email Notifications",
                  desc: "Receive daily summaries and critical alerts via email.",
                  value: emailNotifs,
                  set: setEmailNotifs,
                },
                {
                  id: "leadAlerts",
                  label: "New Lead Alerts",
                  desc: "Get notified when a new high-score lead is assigned to you.",
                  value: leadAlerts,
                  set: setLeadAlerts,
                },
                {
                  id: "streakReminders",
                  label: "Streak Reminders",
                  desc: "Receive reminders to maintain your daily activity streak.",
                  value: streakReminders,
                  set: setStreakReminders,
                },
                {
                  id: "weeklyReport",
                  label: "Weekly Performance Report",
                  desc: "A summary of your sales performance every Monday morning.",
                  value: weeklyReport,
                  set: setWeeklyReport,
                },
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between py-4">
                  <div className="space-y-0.5">
                    <Label htmlFor={item.id} className="text-sm font-medium text-foreground cursor-pointer">
                      {item.label}
                    </Label>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch
                    id={item.id}
                    checked={item.value}
                    onCheckedChange={item.set}
                  />
                </div>
              ))}
            </CardContent>
            <CardFooter className="border-t border-border/50 pt-6">
              <Button
                onClick={() => handleSave("notification")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated"
              >
                Save Preferences
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* ── Appearance Tab ── */}
        <TabsContent value="appearance">
          <Card className="glass-strong border-border/60 shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-primary" />
                Appearance Settings
              </CardTitle>
              <CardDescription>Customize how the application looks and feels.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Dark Mode */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium text-foreground">Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
                </div>
                <Switch
                  id="darkMode"
                  checked={darkMode}
                  onCheckedChange={(val) => {
                    setDarkMode(val);
                    document.documentElement.classList.toggle("dark", val);
                  }}
                />
              </div>

              <Separator className="bg-border/50" />

              {/* Accent Colour preview */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-foreground">Accent Color</Label>
                <p className="text-sm text-muted-foreground">Choose your preferred highlight color.</p>
                <div className="flex gap-3 flex-wrap">
                  {[
                    { name: "Amber", cls: "bg-amber-500" },
                    { name: "Indigo", cls: "bg-indigo-500" },
                    { name: "Emerald", cls: "bg-emerald-500" },
                    { name: "Rose", cls: "bg-rose-500" },
                    { name: "Violet", cls: "bg-violet-500" },
                  ].map((color) => (
                    <button
                      key={color.name}
                      title={color.name}
                      className={cn(
                        "w-8 h-8 rounded-full ring-2 ring-offset-2 ring-offset-background transition-transform hover:scale-110",
                        color.cls,
                        color.name === "Amber" ? "ring-amber-500" : "ring-transparent"
                      )}
                    />
                  ))}
                </div>
              </div>

              <Separator className="bg-border/50" />

              {/* Density */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-foreground">Display Density</Label>
                <p className="text-sm text-muted-foreground">Control how compact the interface feels.</p>
                <div className="flex gap-2">
                  {["Compact", "Default", "Comfortable"].map((d) => (
                    <button
                      key={d}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200",
                        d === "Default"
                          ? "bg-primary text-primary-foreground border-primary shadow-elevated"
                          : "bg-muted/50 text-muted-foreground border-border/50 hover:border-primary/50 hover:text-foreground"
                      )}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-border/50 pt-6">
              <Button
                onClick={() => handleSave("appearance")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated"
              >
                Save Appearance
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
