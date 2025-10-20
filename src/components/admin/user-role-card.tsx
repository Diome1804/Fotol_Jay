"use client"

import { useState } from "react"
import type { User, UserRole } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

interface UserRoleCardProps {
  user: User
  onRoleUpdate: (userId: string, newRole: string) => void
}

const ROLES: { value: UserRole; label: string; color: string }[] = [
  { value: "STANDARD", label: "Standard", color: "secondary" },
  { value: "VIP", label: "VIP", color: "default" },
  { value: "MODERATOR", label: "Modérateur", color: "default" },
  { value: "ADMIN", label: "Administrateur", color: "destructive" },
]

export function UserRoleCard({ user, onRoleUpdate }: UserRoleCardProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(user.role)
  const [saving, setSaving] = useState(false)

  const hasChanged = selectedRole !== user.role

  const handleSave = async () => {
    setSaving(true)
    await onRoleUpdate(user.id, selectedRole)
    setSaving(false)
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold">{user.name}</p>
            <Badge variant={ROLES.find((r) => r.value === user.role)?.color as any}>
              {ROLES.find((r) => r.value === user.role)?.label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          {user.phone && <p className="text-sm text-muted-foreground">{user.phone}</p>}
        </div>

        <div className="flex items-center gap-2">
          <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {ROLES.map((role) => (
                <SelectItem key={role.value} value={role.value}>
                  {role.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasChanged && (
            <Button onClick={handleSave} disabled={saving} size="sm">
              <Save className="mr-2 h-4 w-4" />
              {saving ? "..." : "Sauvegarder"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
