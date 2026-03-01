"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { motion } from "framer-motion"
import { toast } from "sonner"

export default function SettingsPage() {
  const [name, setName] = useState("John Doe")
  const [email, setEmail] = useState("john@example.com")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [emailNotifs, setEmailNotifs] = useState(true)
  const [marketingNotifs, setMarketingNotifs] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const handleSaveProfile = () => {
    toast.success("Profile updated successfully!")
  }

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword) {
      toast.error("Please fill in both password fields.")
      return
    }
    toast.success("Password changed successfully!")
    setCurrentPassword("")
    setNewPassword("")
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground">Profile</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-xl font-bold text-primary">
              {name.charAt(0)}
            </div>
            <Button variant="outline" size="sm" className="border-border text-foreground">
              Change Avatar
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="name" className="text-foreground">Full Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="settings-email" className="text-foreground">Email</Label>
            <Input
              id="settings-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>

          <Button
            className="w-fit bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={handleSaveProfile}
          >
            Save Changes
          </Button>
        </div>
      </motion.div>

      {/* Change Password */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground">Change Password</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="current-password" className="text-foreground">Current Password</Label>
            <Input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-password" className="text-foreground">New Password</Label>
            <Input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>
          <Button
            className="w-fit bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={handleChangePassword}
          >
            Update Password
          </Button>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Email Notifications</p>
              <p className="text-xs text-muted-foreground">Receive processing updates via email</p>
            </div>
            <Switch checked={emailNotifs} onCheckedChange={setEmailNotifs} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Marketing Emails</p>
              <p className="text-xs text-muted-foreground">Receive news about features and offers</p>
            </div>
            <Switch checked={marketingNotifs} onCheckedChange={setMarketingNotifs} />
          </div>
        </div>
      </motion.div>

      {/* Danger zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 rounded-xl border border-destructive/30 bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button
          variant="destructive"
          className="mt-4"
          onClick={() => setShowDeleteModal(true)}
        >
          Delete Account
        </Button>
      </motion.div>

      {/* Delete confirmation modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">Delete Account</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Are you sure you want to permanently delete your account? All your data, images, and subscription will be lost. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="ghost"
              className="text-muted-foreground"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setShowDeleteModal(false)
                toast.success("Account deletion request submitted.")
              }}
            >
              Yes, Delete My Account
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
