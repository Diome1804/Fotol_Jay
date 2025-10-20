"use client"

import { useState, useEffect } from "react"
import { notificationsApi } from "@/lib/api"
import type { Notification } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Check, Loader2 } from "lucide-react"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await notificationsApi.getAll()
        setNotifications(response.data.notifications || [])
      } catch (error) {
        console.error("Failed to fetch notifications:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchNotifications()
  }, [])

  const handleMarkAsRead = async (id: number) => {
    try {
      await notificationsApi.markAsRead(id)
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
    } catch (error) {
      console.error("Failed to mark notification as read:", error)
    }
  }

  const unreadNotifications = notifications.filter((n) => !n.read)
  const readNotifications = notifications.filter((n) => n.read)

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "APPROVAL":
        return "✅"
      case "REJECTION":
        return "❌"
      case "REPUBLISH":
        return "🔄"
      default:
        return "📢"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-3xl mb-6 shadow-xl">
            <Bell className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent mb-2">
            Centre de Notifications
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Restez informé de l'activité de vos annonces et de l'état de vos produits
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border-0 p-8">
          <Tabs defaultValue="unread" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#BF092F]/10 rounded-full">
                  <Bell className="h-8 w-8 text-[#BF092F]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Vos notifications</h2>
                  <p className="text-gray-600">Messages et mises à jour importantes</p>
                </div>
              </div>
            </div>

            <TabsList className="grid w-full grid-cols-2 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger value="unread" className="flex items-center gap-2 data-[state=active]:bg-[#BF092F] data-[state=active]:text-white">
                <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                Non lues
                {unreadNotifications.length > 0 && (
                  <Badge className="bg-[#BF092F] text-white ml-2">{unreadNotifications.length}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="read" className="flex items-center gap-2 data-[state=active]:bg-[#BF092F] data-[state=active]:text-white">
                <Check className="w-4 h-4" />
                Lues
                {readNotifications.length > 0 && (
                  <Badge variant="secondary" className="ml-2">{readNotifications.length}</Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="unread" className="space-y-4">
              {unreadNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                  <div className="p-6 bg-white rounded-full shadow-lg mb-6 inline-block">
                    <Bell className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Boîte de réception vide</h3>
                  <p className="text-gray-600 max-w-md">
                    Vous n'avez aucune notification non lue. Revenez plus tard pour voir les nouvelles mises à jour !
                  </p>
                </div>
              ) : (
                unreadNotifications.map((notification) => (
                  <Card key={notification.id} className="border-l-4 border-l-[#BF092F] shadow-md hover:shadow-lg transition-shadow bg-gradient-to-r from-white to-red-50/30">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4">
                          <div className="p-3 bg-[#BF092F]/10 rounded-full">
                            <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                          </div>
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-3">
                              <Badge className="bg-[#BF092F] text-white">{notification.type}</Badge>
                              <span className="text-sm text-gray-500">
                                {new Date(notification.createdAt).toLocaleDateString("fr-FR", {
                                  weekday: 'long',
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <p className="text-gray-900 font-medium leading-relaxed">{notification.message}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-[#BF092F] hover:bg-[#BF092F]/90 text-white shadow-sm"
                          onClick={() => handleMarkAsRead(notification.id)}
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Marquer comme lu
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="read" className="space-y-4">
              {readNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                  <div className="p-6 bg-white rounded-full shadow-lg mb-6 inline-block">
                    <Check className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune notification lue</h3>
                  <p className="text-gray-600 max-w-md">
                    Les notifications que vous avez déjà consultées apparaîtront ici.
                  </p>
                </div>
              ) : (
                readNotifications.map((notification) => (
                  <Card key={notification.id} className="shadow-sm border-gray-200 bg-gray-50/50">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-gray-100 rounded-full">
                          <span className="text-xl opacity-60">{getNotificationIcon(notification.type)}</span>
                        </div>
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="opacity-60">{notification.type}</Badge>
                            <span className="text-sm text-gray-500">
                              {new Date(notification.createdAt).toLocaleDateString("fr-FR", {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                          <p className="text-gray-700 opacity-80 leading-relaxed">{notification.message}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
