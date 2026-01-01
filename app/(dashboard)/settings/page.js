'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageHeader from '@/components/layout/PageHeader';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  const [profileData, setProfileData] = useState({
    businessName: 'My Business',
    contactPhone: '01712345678',
    defaultAddress: 'Dhaka, Bangladesh',
  });

  const [preferences, setPreferences] = useState({
    defaultCourier: 'steadfast',
    defaultCODCharge: '60',
  });

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert('Profile settings saved!');
  };

  const handlePreferencesSubmit = (e) => {
    e.preventDefault();
    alert('System preferences saved!');
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account and system preferences"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={profileData.businessName}
                  onChange={(e) => setProfileData({ ...profileData, businessName: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="contactPhone">Contact Phone</Label>
                <Input
                  id="contactPhone"
                  value={profileData.contactPhone}
                  onChange={(e) => setProfileData({ ...profileData, contactPhone: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="defaultAddress">Default Address</Label>
                <Input
                  id="defaultAddress"
                  value={profileData.defaultAddress}
                  onChange={(e) => setProfileData({ ...profileData, defaultAddress: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full gap-2">
                <Save className="h-4 w-4" />
                Save Profile
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* System Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>System Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePreferencesSubmit} className="space-y-4">
              <div>
                <Label htmlFor="defaultCourier">Default Courier</Label>
                <Input
                  id="defaultCourier"
                  value={preferences.defaultCourier}
                  onChange={(e) => setPreferences({ ...preferences, defaultCourier: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="defaultCODCharge">Default COD Charge (৳)</Label>
                <Input
                  id="defaultCODCharge"
                  type="number"
                  value={preferences.defaultCODCharge}
                  onChange={(e) => setPreferences({ ...preferences, defaultCODCharge: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full gap-2">
                <Save className="h-4 w-4" />
                Save Preferences
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
