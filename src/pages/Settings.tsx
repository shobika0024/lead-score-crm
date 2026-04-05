import React from "react";
import { cn } from "@/lib/utils";
import {
  ArrowLeft, User, Lock as LockIcon, Bell, Palette, Share2, Instagram, Facebook,
  Linkedin as LinkedinIcon, Twitter as TwitterIcon, Mail, Smartphone, Zap, CheckCircle2,
  AlertCircle, ExternalLink, Heart, MessageCircle, BarChart, MessageSquare,
  PlusCircle, Briefcase
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get("tab") || "profile";
  const [instagramConnected, setInstagramConnected] = React.useState(false);
  const [facebookConnected, setFacebookConnected] = React.useState(false);
  const [linkedinConnected, setLinkedinConnected] = React.useState(false);
  const [twitterConnected, setTwitterConnected] = React.useState(false);
  const [emailConnected, setEmailConnected] = React.useState(true);

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been successfully updated.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center gap-4 border-b pb-6">
          <Link to="/" className="p-2 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-heading font-bold tracking-tight">Settings</h1>
            <p className="text-muted-foreground mt-1">Manage your account preferences and application settings.</p>
          </div>
        </div>

        <Tabs defaultValue={defaultTab} className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="profile" className="flex items-center gap-2"><User className="w-4 h-4" /> Profile</TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2"><LockIcon className="w-4 h-4" /> Security</TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2"><Bell className="w-4 h-4" /> Notifications</TabsTrigger>
            <TabsTrigger value="appearance" className="flex items-center gap-2"><Palette className="w-4 h-4" /> Appearance</TabsTrigger>
            <TabsTrigger value="connectors" className="flex items-center gap-2"><Share2 className="w-4 h-4" /> Connectors</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="glass-strong border-white/10 shadow-elevated">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your account details and public profile.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-bold text-2xl flex-shrink-0">
                    JD
                  </div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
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
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" defaultValue="Sales Representative" disabled />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/50 pt-6">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary">Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card className="glass-strong border-white/10 shadow-elevated">
              <CardHeader>
                <CardTitle>Password & Security</CardTitle>
                <CardDescription>Update your password and secure your account.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                </div>

                <Separator className="bg-border/50" />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-sm text-foreground">Two-Factor Authentication</h4>
                    <p className="text-sm text-muted-foreground mt-1">Add an extra layer of security to your account.</p>
                  </div>
                  <Button variant="outline">Enable 2FA</Button>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/50 pt-6">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary">Update Password</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="glass-strong border-white/10 shadow-elevated">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose what updates you want to receive.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base text-foreground">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive daily summaries and critical alerts via email.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base text-foreground">New Lead Alerts</Label>
                      <p className="text-sm text-muted-foreground">Get notified when a new high-score lead is assigned to you.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base text-foreground">Streak Reminders</Label>
                      <p className="text-sm text-muted-foreground">Receive reminders to maintain your daily activity streak.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/50 pt-6">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary">Save Preferences</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="appearance">
            <Card className="glass-strong border-white/10 shadow-elevated">
              <CardHeader>
                <CardTitle>Appearance Settings</CardTitle>
                <CardDescription>Customize how the application looks.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base text-foreground">Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
                  </div>
                  <Switch defaultChecked onCheckedChange={(checked) => {
                    if (checked) {
                      document.documentElement.classList.add('dark');
                    } else {
                      document.documentElement.classList.remove('dark');
                    }
                  }} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="connectors">
            <div className="space-y-6">
              <Card className="glass-strong border-white/10 shadow-elevated">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Instagram className="w-5 h-5 text-pink-500" />
                        Instagram Connector
                      </CardTitle>
                      <CardDescription>Powered by Instagram Graph API — Link your account to sync posts and capture leads.</CardDescription>
                    </div>
                    <Button
                      onClick={() => {
                        setInstagramConnected(!instagramConnected);
                        toast({ 
                          title: instagramConnected ? "Disconnected" : "Connected (Demo Mode)", 
                          description: instagramConnected ? "Instagram account unlinked." : "Authentication simulation successful." 
                        });
                      }}
                      variant={instagramConnected ? "outline" : "default"}
                      className={!instagramConnected ? "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white border-0" : ""}
                    >
                      {instagramConnected ? "Manage Connection" : "Login with Instagram"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  {instagramConnected ? (
                    <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Live Feed Preview</h4>
                          <div className="grid grid-cols-2 gap-2">
                            <InstagramPostMock
                              image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200&h=200"
                              likes="1.2k"
                              comments="84"
                            />
                            <InstagramPostMock
                              image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=200&h=200"
                              likes="850"
                              comments="42"
                            />
                          </div>
                          <p className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                            <ExternalLink className="w-3 h-3" /> Showing latest recipe posts from your food account
                          </p>
                        </div>

                        <div className="space-y-4">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Lead Capture Sync</h4>
                          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
                            <LeadCaptureToggle label="DM Lead Capture" description="Automatically create leads from new Instagram DMs" defaultChecked />
                            <LeadCaptureToggle label="Comment Tracking" description="Score users who comment on your recipe posts" defaultChecked />
                            <LeadCaptureToggle label="Engagement Metrics" description="Sync likes and shares to lead activity stream" defaultChecked />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center space-y-4 border-2 border-dashed border-white/5 rounded-2xl">
                      <Instagram className="w-12 h-12 text-white/5 mx-auto" />
                      <div className="max-w-sm mx-auto">
                        <p className="text-sm text-muted-foreground">Connect your Instagram account to automatically import leads from DMs and track engagement on your recipe posts.</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="glass-strong border-white/10 shadow-elevated">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Facebook className="w-5 h-5 text-blue-600" />
                        Facebook Marketplace & Ads Connector
                      </CardTitle>
                      <CardDescription>Powered by Facebook Graph API — Sync Pixel data and automate Lead Ads collection.</CardDescription>
                    </div>
                    <Button
                      onClick={() => {
                        setFacebookConnected(!facebookConnected);
                        toast({
                          title: facebookConnected ? "Disconnected" : "Connected (Demo Mode)",
                          description: facebookConnected ? "Facebook account unlinked." : "Simplified login for your demo. Update .env for production."
                        });
                      }}
                      variant={facebookConnected ? "outline" : "default"}
                      className={!facebookConnected ? "bg-gradient-to-r from-blue-700 to-blue-500 text-white border-0" : ""}
                    >
                      {facebookConnected ? "Manage Account" : "Connect with Facebook"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  {facebookConnected ? (
                    <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <BarChart className="w-3.5 h-3.5 text-blue-400" />
                            Facebook Pixel Status
                          </h4>
                          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 relative overflow-hidden group">
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Active Pixel</p>
                                <p className="text-sm font-mono text-blue-300">ID: 829-102-4458</p>
                              </div>
                              <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-black text-emerald-400 uppercase">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Receiving Signals
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                <span>24h Website Visitors</span>
                                <span className="text-white">+1,240</span>
                              </div>
                              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-[65%]" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <PlusCircle className="w-3.5 h-3.5 text-blue-400" />
                            Ad Automation
                          </h4>
                          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
                            <LeadCaptureToggle label="Sync Facebook Lead Ads" description="Import newly collected leads from running ad campaigns" defaultChecked />
                            <LeadCaptureToggle label="Messenger Lead Capture" description="Automate CRM lead creation from Messenger chats" defaultChecked />
                            <LeadCaptureToggle label="Pixel Activity Sync" description="Track anonymous visitors as 'Hot Leads' upon conversion" defaultChecked />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center space-y-4 border-2 border-dashed border-white/5 rounded-2xl">
                      <Facebook className="w-12 h-12 text-white/5 mx-auto" />
                      <div className="max-w-sm mx-auto">
                        <p className="text-sm text-muted-foreground">Connect your Facebook page to run Lead Ads and track visitor traffic using the Facebook Pixel.</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="glass-strong border-white/10 shadow-elevated">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-sm uppercase tracking-widest font-black">
                        <LinkedinIcon className="w-4 h-4 text-blue-500" />
                        LinkedIn Professional
                      </CardTitle>
                      <Switch
                        checked={linkedinConnected}
                        onCheckedChange={setLinkedinConnected}
                        className="data-[state=checked]:bg-blue-600"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-xs text-muted-foreground">Import B2B professional data and sync LinkedIn Lead Gen Forms.</p>
                    {linkedinConnected && (
                      <div className="pt-2 animate-in fade-in slide-in-from-top-1 duration-300">
                        <div className="p-3 rounded-xl bg-slate-950 border border-indigo-500/20 space-y-2 shadow-inner">
                          <div className="flex justify-between text-[10px] font-bold text-indigo-400">
                            <span>Active Campaigns</span>
                            <span>2 Syncing</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-white font-medium">B2B Summer Internship Campaign</span>
                            <span className="text-[10px] font-black text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-500/10">Live</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="glass-strong border-white/10 shadow-elevated">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-sm uppercase tracking-widest font-black">
                        <TwitterIcon className="w-4 h-4 text-sky-400" />
                        Twitter (X) Insights
                      </CardTitle>
                      <Switch
                        checked={twitterConnected}
                        onCheckedChange={setTwitterConnected}
                        className="data-[state=checked]:bg-sky-500"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-xs text-muted-foreground">Track mentions, hashtags, and display live tweets on your site.</p>
                    {twitterConnected && (
                      <div className="pt-2 animate-in fade-in slide-in-from-top-1 duration-300">
                        <div className="p-3 rounded-xl bg-slate-950 border border-sky-500/20 shadow-inner">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                              <TwitterIcon className="w-3 h-3 text-sky-400" />
                            </div>
                            <span className="text-[11px] font-bold text-white tracking-tight">@CookingDaily_HQ</span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-tight">Trending: <span className="text-sky-400 font-black">#SummerGrilling</span> (4.2k mentions tracked)</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <Card className="glass-strong border-white/10 shadow-elevated overflow-hidden">
                <CardHeader className="bg-indigo-500/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-red-500" />
                        Inbox Integration (Gmail & Outlook)
                      </CardTitle>
                      <CardDescription>Using Gmail & Microsoft Graph APIs — Centralize your customer communication.</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2 mr-4">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 border-2 border-slate-950 flex items-center justify-center"><Mail className="w-4 h-4 text-red-500" /></div>
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 border-2 border-slate-950 flex items-center justify-center"><Smartphone className="w-4 h-4 text-blue-500" /></div>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setEmailConnected(!emailConnected)}
                        className={emailConnected ? "border-emerald-500/20 text-emerald-400 hover:text-emerald-300" : ""}
                      >
                        {emailConnected ? "Inbox Active" : "Connect Inboxes"}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {emailConnected ? (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="col-span-2 space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <Zap className="w-3.5 h-3.5 text-amber-400" />
                            Communication Features
                          </h4>
                          <div className="grid grid-cols-2 gap-3">
                            <LeadCaptureToggle label="Automatic Email Sync" description="Track every email sent & received from Gmail/Outlook" defaultChecked />
                            <LeadCaptureToggle label="Open & Click Tracking" description="Track when leads interact with your emails" defaultChecked />
                            <LeadCaptureToggle label="Auto-Send Workflows" description="Automatically send recipes/diet plans upon sign-up" defaultChecked />
                            <LeadCaptureToggle label="Contact Import" description="Auto-sync LinkedIn & Email contact professional data" defaultChecked />
                          </div>
                        </div>

                        <div className="p-5 rounded-2xl bg-indigo-500/5 border border-white/5 space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Recent Sync Activity</h4>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /></div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-bold text-white truncate truncate">52 emails synced today</p>
                                <p className="text-[9px] text-slate-500">Last sync: 2 mins ago</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center"><Heart className="w-3.5 h-3.5 text-blue-400" /></div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-bold text-white truncate truncate">124 contacts updated</p>
                                <p className="text-[9px] text-slate-500">Via Microsoft Graph API</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-2xl">
                      <Mail className="w-12 h-12 text-white/5 mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">Sync your professional inbox to track opens, clicks, and automated communications.</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MiniConnector name="Zapier" icon={<Zap className="w-4 h-4" />} color="text-orange-500" />
                <MiniConnector name="Make" icon={<Zap className="w-4 h-4" />} color="text-purple-500" />
                <MiniConnector name="Firebase" icon={<Smartphone className="w-4 h-4" />} color="text-yellow-500" />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const InstagramPostMock = ({ image, likes, comments }: { image: string, likes: string, comments: string }) => (
  <div className="relative group rounded-lg overflow-hidden aspect-square border border-white/5">
    <img src={image} alt="Instagram post" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
      <div className="flex items-center gap-1 text-white text-xs font-bold">
        <Heart className="w-3 h-3 fill-white" /> {likes}
      </div>
      <div className="flex items-center gap-1 text-white text-xs font-bold">
        <MessageCircle className="w-3 h-3 fill-white" /> {comments}
      </div>
    </div>
  </div>
);

const LeadCaptureToggle = ({ label, description, defaultChecked }: { label: string, description: string, defaultChecked?: boolean }) => (
  <div className="flex items-center justify-between py-1">
    <div className="space-y-0.5">
      <Label className="text-xs font-semibold text-foreground">{label}</Label>
      <p className="text-[10px] text-muted-foreground">{description}</p>
    </div>
    <Switch defaultChecked={defaultChecked} />
  </div>
);

const MiniConnector = ({ name, icon, color }: { name: string, icon: React.ReactNode, color: string }) => (
  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between hover:bg-white/[0.05] transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <div className={cn("p-2 rounded-lg bg-white/5", color)}>{icon}</div>
      <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">{name}</span>
    </div>
    <ExternalLink className="w-3 h-3 text-slate-600 opacity-0 group-hover:opacity-100 transition-all" />
  </div>
);

export default Settings;
