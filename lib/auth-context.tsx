"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  name: string
  email: string
  phone: string
  location: string
  balance: number
  balanceMGA: number
}

interface WasteData {
  type: string
  weight: number
  earnings: number
  icon: string
  color: string
}

interface Activity {
  id: string
  type: string
  date: string
  weight: number
  earnings: number
  location: string
}

interface Notification {
  id: string
  title: string
  message: string
  date: string
  read: boolean
  type: "success" | "info" | "warning"
}

interface AuthContextType {
  user: User | null
  wasteData: WasteData[]
  activities: Activity[]
  notifications: Notification[]
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  addDeposit: (type: string, weight: number, location: string) => Promise<void>
  withdraw: (amount: number, method: string, account: string) => Promise<void>
  markNotificationRead: (id: string) => void
  updateProfile: (data: { name: string; email: string; phone: string; location: string }) => Promise<void>
  isLoading: boolean
}

interface RegisterData {
  fullName: string
  email: string
  phone: string
  location: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const initialWasteData: WasteData[] = [
  { type: "Plastics", weight: 98.2, earnings: 196.4, icon: "bottle", color: "emerald" },
  { type: "Electronics", weight: 95.8, earnings: 958.0, icon: "smartphone", color: "blue" },
  { type: "Organics", weight: 115.1, earnings: 172.65, icon: "leaf", color: "orange" },
  { type: "Metals", weight: 63.3, earnings: 316.5, icon: "box", color: "slate" },
  { type: "Glass", weight: 83.5, earnings: 100.2, icon: "wine", color: "cyan" },
  { type: "Paper", weight: 153.3, earnings: 122.64, icon: "file-text", color: "lime" },
  { type: "Manure", weight: 157.0, earnings: 0, icon: "droplet", color: "purple" },
]

const initialActivities: Activity[] = [
  { id: "1", type: "Glass", date: "Oct 28", weight: 10.3, earnings: 12.36, location: "Antananarivo" },
  { id: "2", type: "Electronics", date: "Oct 26", weight: 4.0, earnings: 40.0, location: "Analakely" },
  { id: "3", type: "Paper", date: "Oct 26", weight: 11.9, earnings: 9.52, location: "Antananarivo" },
  { id: "4", type: "Electronics", date: "Oct 26", weight: 14.9, earnings: 149.0, location: "Behoririka" },
  { id: "5", type: "Organics", date: "Oct 24", weight: 10.5, earnings: 15.75, location: "Antananarivo" },
]

const initialNotifications: Notification[] = [
  {
    id: "1",
    title: "Deposit Verified",
    message: "Your glass collection of 10.3 kg has been verified. +12.36 GLT earned!",
    date: "2 hours ago",
    read: false,
    type: "success",
  },
  {
    id: "2",
    title: "New Recycling Partner",
    message: "A new recycling center has opened in Analakely. Check it out!",
    date: "1 day ago",
    read: false,
    type: "info",
  },
  {
    id: "3",
    title: "Withdrawal Processed",
    message: "Your withdrawal of 500 GLT has been sent to your Mobile Money account.",
    date: "3 days ago",
    read: true,
    type: "success",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [wasteData, setWasteData] = useState<WasteData[]>(initialWasteData)
  const [activities, setActivities] = useState<Activity[]>(initialActivities)
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const storedUser = localStorage.getItem("ecochain_user")
    const storedWaste = localStorage.getItem("ecochain_waste")
    const storedActivities = localStorage.getItem("ecochain_activities")
    const storedNotifications = localStorage.getItem("ecochain_notifications")

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    if (storedWaste) {
      setWasteData(JSON.parse(storedWaste))
    }
    if (storedActivities) {
      setActivities(JSON.parse(storedActivities))
    }
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock user data
    const mockUser: User = {
      id: "1",
      name: "Rakoto Jean",
      email: email,
      phone: "+261 34 123 4567",
      location: "Antananarivo",
      balance: 2101.89,
      balanceMGA: 946901445,
    }

    localStorage.setItem("ecochain_user", JSON.stringify(mockUser))
    setUser(mockUser)
    router.push("/dashboard")
  }

  const register = async (data: RegisterData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock user data
    const mockUser: User = {
      id: "1",
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      location: data.location,
      balance: 0,
      balanceMGA: 0,
    }

    localStorage.setItem("ecochain_user", JSON.stringify(mockUser))
    setUser(mockUser)
    router.push("/dashboard")
  }

  const logout = () => {
    localStorage.removeItem("ecochain_user")
    localStorage.removeItem("ecochain_waste")
    localStorage.removeItem("ecochain_activities")
    localStorage.removeItem("ecochain_notifications")
    setUser(null)
    setWasteData(initialWasteData)
    setActivities(initialActivities)
    setNotifications(initialNotifications)
    router.push("/")
  }

  const addDeposit = async (type: string, weight: number, location: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const rates: Record<string, number> = {
      Plastics: 2.0,
      Electronics: 10.0,
      Organics: 1.5,
      Metals: 5.0,
      Glass: 1.2,
      Paper: 0.8,
      Manure: 0.5,
    }

    const earnings = weight * (rates[type] || 1.0)

    if (user) {
      const updatedUser = {
        ...user,
        balance: user.balance + earnings,
        balanceMGA: user.balanceMGA + earnings * 450,
      }
      setUser(updatedUser)
      localStorage.setItem("ecochain_user", JSON.stringify(updatedUser))
    }

    const updatedWaste = wasteData.map((waste) =>
      waste.type === type ? { ...waste, weight: waste.weight + weight, earnings: waste.earnings + earnings } : waste,
    )
    setWasteData(updatedWaste)
    localStorage.setItem("ecochain_waste", JSON.stringify(updatedWaste))

    const newActivity: Activity = {
      id: Date.now().toString(),
      type,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      weight,
      earnings,
      location,
    }
    const updatedActivities = [newActivity, ...activities]
    setActivities(updatedActivities)
    localStorage.setItem("ecochain_activities", JSON.stringify(updatedActivities))

    const newNotification: Notification = {
      id: Date.now().toString(),
      title: "Deposit Recorded",
      message: `Your ${type.toLowerCase()} collection of ${weight} kg has been recorded. +${earnings.toFixed(2)} GLT will be credited after verification.`,
      date: "Just now",
      read: false,
      type: "success",
    }
    const updatedNotifications = [newNotification, ...notifications]
    setNotifications(updatedNotifications)
    localStorage.setItem("ecochain_notifications", JSON.stringify(updatedNotifications))
  }

  const withdraw = async (amount: number, method: string, account: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (user && user.balance >= amount) {
      const updatedUser = {
        ...user,
        balance: user.balance - amount,
        balanceMGA: user.balanceMGA - amount * 450,
      }
      setUser(updatedUser)
      localStorage.setItem("ecochain_user", JSON.stringify(updatedUser))

      const newNotification: Notification = {
        id: Date.now().toString(),
        title: "Withdrawal Initiated",
        message: `Your withdrawal of ${amount} GLT to ${method} (${account}) is being processed.`,
        date: "Just now",
        read: false,
        type: "info",
      }
      const updatedNotifications = [newNotification, ...notifications]
      setNotifications(updatedNotifications)
      localStorage.setItem("ecochain_notifications", JSON.stringify(updatedNotifications))
    }
  }

  const markNotificationRead = (id: string) => {
    const updatedNotifications = notifications.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    setNotifications(updatedNotifications)
    localStorage.setItem("ecochain_notifications", JSON.stringify(updatedNotifications))
  }

  const updateProfile = async (data: { name: string; email: string; phone: string; location: string }) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (user) {
      const updatedUser = {
        ...user,
        name: data.name,
        email: data.email,
        phone: data.phone,
        location: data.location,
      }
      setUser(updatedUser)
      localStorage.setItem("ecochain_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        wasteData,
        activities,
        notifications,
        login,
        register,
        logout,
        addDeposit,
        withdraw,
        markNotificationRead,
        updateProfile,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
